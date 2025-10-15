import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from './db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

// Middleware to verify JWT token
export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Get user from database
    const [users] = await pool.execute(
      'SELECT id, email, name, phone, profile_picture, role, is_active FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0 || !users[0].is_active) {
      return res.status(401).json({ error: 'Invalid token or user not active' });
    }

    req.user = users[0];
    next();
  } catch (error) {
    console.error('Token verification failed:', error);
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// Register user
export const register = async (req, res) => {
  try {
    const { email, password, name, phone, role = 'buyer', profile_picture } = req.body;

    // Validation
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }

    if (!['buyer', 'seller'].includes(role)) {
      return res.status(400).json({ error: 'Role must be either buyer or seller' });
    }

    // Check if user already exists
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const [userResult] = await pool.execute(
      'INSERT INTO users (email, password, name, phone, profile_picture, role) VALUES (?, ?, ?, ?, ?, ?)',
      [email, hashedPassword, name, phone || null, profile_picture || null, role]
    );

    const userId = userResult.insertId;

    // Create role-specific record
    if (role === 'buyer') {
      await pool.execute(
        'INSERT INTO buyers (user_id) VALUES (?)',
        [userId]
      );
    } else if (role === 'seller') {
      await pool.execute(
        'INSERT INTO sellers (user_id) VALUES (?)',
        [userId]
      );
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId, email, role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    // Get user data to return
    const [users] = await pool.execute(
      'SELECT id, email, name, phone, profile_picture, role FROM users WHERE id = ?',
      [userId]
    );

    res.status(201).json({
      message: 'User registered successfully',
      user: users[0],
      token
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};

// Login user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Get user from database
    const [users] = await pool.execute(
      'SELECT id, email, password, name, phone, profile_picture, role, is_active FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = users[0];

    if (!user.is_active) {
      return res.status(401).json({ error: 'Account is deactivated' });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      message: 'Login successful',
      user: userWithoutPassword,
      token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

// Verify token
export const verifyToken = async (req, res) => {
  // If we reach here, the token is valid (middleware already verified it)
  res.json({
    message: 'Token is valid',
    user: req.user
  });
};

// Get user profile
export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get user with role-specific data
    const [users] = await pool.execute(
      'SELECT id, email, name, phone, profile_picture, role FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = users[0];
    let roleData = {};

    if (user.role === 'buyer') {
      const [buyers] = await pool.execute(
        'SELECT preferred_budget_min, preferred_budget_max, preferred_vehicle_types, preferred_cities FROM buyers WHERE user_id = ?',
        [userId]
      );
      roleData = buyers[0] || {};
    } else if (user.role === 'seller') {
      const [sellers] = await pool.execute(
        'SELECT business_name, business_address, verification_status, total_listings, successful_sales, rating FROM sellers WHERE user_id = ?',
        [userId]
      );
      roleData = sellers[0] || {};
    }

    res.json({
      user: { ...user, ...roleData }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
};