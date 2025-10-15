import express from 'express';
import cors from 'cors';
import pool from './db.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { register, login, verifyToken, getProfile, authenticateToken } from './auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('📁 Created uploads directory');
}

// Multer setup for photo uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log('📁 Multer destination called for file:', file.originalname);
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const filename = uniqueSuffix + '-' + file.originalname;
    console.log('📝 Generated filename:', filename);
    cb(null, filename);
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit per file
    files: 10 // Maximum 10 files
  },
  fileFilter: function (req, file, cb) {
    console.log('🔍 File filter check:', file.mimetype);
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Authentication Routes
app.post('/auth/register', register);
app.post('/auth/login', login);
app.get('/auth/verify', authenticateToken, verifyToken);
app.get('/auth/profile', authenticateToken, getProfile);

// Upload endpoint for profile pictures and other single images
app.post('/upload', upload.single('photo'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    // Return full URL with server address
    const photoUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    
    res.json({ 
      success: true,
      photoUrl: photoUrl,
      filename: req.file.filename
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// API Routes for Listings

// POST /listings - Add new listing to pending
app.post('/listings', (req, res, next) => {
  console.log('📥 Received listing submission request');
  
  // Handle multer upload with error handling
  upload.array('photos', 10)(req, res, (err) => {
    if (err) {
      console.error('❌ Multer error:', err);
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ error: 'File too large. Maximum size is 10MB per file.' });
        }
        if (err.code === 'LIMIT_FILE_COUNT') {
          return res.status(400).json({ error: 'Too many files. Maximum is 10 files.' });
        }
        return res.status(400).json({ error: `Upload error: ${err.message}` });
      }
      return res.status(400).json({ error: err.message });
    }
    
    // Continue with the actual handler
    handleListingSubmission(req, res);
  });
});

async function handleListingSubmission(req, res) {
  console.log('📋 Request body:', req.body);
  console.log('📸 Files received:', req.files?.length || 0);
  
  if (req.files && req.files.length > 0) {
    req.files.forEach((file, index) => {
      console.log(`  File ${index + 1}: ${file.originalname} (${file.size} bytes) -> ${file.filename}`);
    });
  }
  
  const { title, description, seller, year, city, kilometers, transmission, brand, fuel_type, car_type, price } = req.body;
  const photos = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];
  
  console.log('🔍 Extracted data:', {
    title, description, seller, year, city, kilometers, 
    transmission, brand, fuel_type, car_type, price,
    photoCount: photos.length
  });
  
  // Validation
  const missingFields = [];
  if (!title) missingFields.push('title');
  if (!seller) missingFields.push('seller');
  if (!year) missingFields.push('year');
  if (!city) missingFields.push('city');
  if (!kilometers) missingFields.push('kilometers');
  if (!transmission) missingFields.push('transmission');
  if (!brand) missingFields.push('brand');
  if (!fuel_type) missingFields.push('fuel_type');
  if (!car_type) missingFields.push('car_type');
  if (!price) missingFields.push('price');
  
  if (missingFields.length > 0) {
    console.log('❌ Validation failed - missing fields:', missingFields);
    return res.status(400).json({ 
      error: `Missing required fields: ${missingFields.join(', ')}`,
      missingFields 
    });
  }

  try {
    console.log('💾 Attempting to insert into database...');
    const [result] = await pool.execute(
      'INSERT INTO lightvahical_pending (title, description, seller_id, seller_name, year, city, kilometers, transmission, brand, fuel_type, car_type, photos, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, req.body.seller_id || 1, seller, year, city, kilometers, transmission, brand, fuel_type, car_type, JSON.stringify(photos), price]
    );
    console.log('✅ Database insert successful, ID:', result.insertId);
    res.status(201).json({ id: result.insertId, message: 'Listing added to pending' });
  } catch (error) {
    console.error('❌ Database error:', error);
    res.status(500).json({ error: 'Failed to add listing', details: error.message });
  }
}

// GET /listings/pending - Get all pending listings
app.get('/listings/pending', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id, title, seller_name as seller, year, city, price, created_at FROM lightvahical_pending ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch pending listings' });
  }
});

// GET /heavyvehicle/listings/pending - Get all pending heavy vehicle listings (title and seller only)
app.get('/heavyvehicle/listings/pending', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id, title, seller_name as seller FROM heavyvahical_pending ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch heavy vehicle pending listings' });
  }
});

// POST /heavyvehicle/listings/:id/approve - Approve a heavy vehicle listing
app.post('/heavyvehicle/listings/:id/approve', async (req, res) => {
  const { id } = req.params;
  try {
    // Get the listing from heavyvahical_pending
    const [rows] = await pool.execute('SELECT * FROM heavyvahical_pending WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Heavy vehicle listing not found' });
    }
    const listing = rows[0];

    // Insert into heavyvahical_approved
    await pool.execute(
      `INSERT INTO heavyvahical_approved 
      (title, year, city, kilometers, description, transmission, brand, fuel_type, vehicle_type, photos, price, seller_id, seller_name) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [listing.title, listing.year, listing.city, listing.kilometers, listing.description, listing.transmission, listing.brand, listing.fuel_type, listing.vehicle_type, listing.photos, listing.price, listing.seller_id || 1, listing.seller_name || listing.seller]
    );

    // Delete from heavyvahical_pending
    await pool.execute('DELETE FROM heavyvahical_pending WHERE id = ?', [id]);

    res.json({ message: 'Heavy vehicle listing approved' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to approve heavy vehicle listing' });
  }
});

// POST /heavyvehicle/listings/:id/reject - Reject a heavy vehicle listing
app.post('/heavyvehicle/listings/:id/reject', async (req, res) => {
  const { id } = req.params;
  try {
    // Get the listing from heavyvahical_pending
    const [rows] = await pool.execute('SELECT * FROM heavyvahical_pending WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Heavy vehicle listing not found' });
    }
    const listing = rows[0];

    // Insert into heavyvahical_rejected
    await pool.execute(
      `INSERT INTO heavyvahical_rejected 
      (title, year, city, kilometers, description, transmission, brand, fuel_type, vehicle_type, photos, price, seller_id, seller_name) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [listing.title, listing.year, listing.city, listing.kilometers, listing.description, listing.transmission, listing.brand, listing.fuel_type, listing.vehicle_type, listing.photos, listing.price, listing.seller_id || 1, listing.seller_name || listing.seller]
    );

    // Delete from heavyvahical_pending
    await pool.execute('DELETE FROM heavyvahical_pending WHERE id = ?', [id]);

    res.json({ message: 'Heavy vehicle listing rejected' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to reject heavy vehicle listing' });
  }
});

// POST /listings/:id/approve - Approve a listing
app.post('/listings/:id/approve', async (req, res) => {
  const { id } = req.params;
  try {
  // Get the listing from pending
  const [rows] = await pool.execute('SELECT * FROM lightvahical_pending WHERE id = ?', [id]);
  if (rows.length === 0) {
    return res.status(404).json({ error: 'Listing not found' });
  }
  const listing = rows[0];

  // Insert into approved_listings
  await pool.execute(
    'INSERT INTO lightvahical_approved (title, description, seller_id, seller_name, year, city, kilometers, transmission, brand, fuel_type, car_type, photos, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [listing.title, listing.description, listing.seller_id || 1, listing.seller_name || listing.seller, listing.year, listing.city, listing.kilometers, listing.transmission, listing.brand, listing.fuel_type, listing.car_type, listing.photos, listing.price]
  );

  // Delete from pending
  await pool.execute('DELETE FROM lightvahical_pending WHERE id = ?', [id]);

  res.json({ message: 'Listing approved' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to approve listing' });
  }
});

// POST /listings/:id/reject - Reject a listing
app.post('/listings/:id/reject', async (req, res) => {
  const { id } = req.params;
  try {
  // Get the listing from pending
  const [rows] = await pool.execute('SELECT * FROM lightvahical_pending WHERE id = ?', [id]);
  if (rows.length === 0) {
    return res.status(404).json({ error: 'Listing not found' });
  }
  const listing = rows[0];

  // Insert into rejected_listings
  await pool.execute(
    'INSERT INTO lightvahical_rejected (title, description, seller_id, seller_name, year, city, kilometers, transmission, brand, fuel_type, car_type, photos, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [listing.title, listing.description, listing.seller_id || 1, listing.seller_name || listing.seller, listing.year, listing.city, listing.kilometers, listing.transmission, listing.brand, listing.fuel_type, listing.car_type, listing.photos, listing.price]
  );

  // Delete from pending
  await pool.execute('DELETE FROM lightvahical_pending WHERE id = ?', [id]);

  res.json({ message: 'Listing rejected' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to reject listing' });
  }
});

// POST /heavyvehicle/listings - Add new heavy vehicle listing to heavyvahical_pending
app.post('/heavyvehicle/listings', upload.array('photos', 10), async (req, res) => {
  try {
    const { title, year, city, kilometers, description, price, seller, transmission, brand, fuel_type, vehicle_type } = req.body;
    const photos = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    // Validation
    if (!title || !year || !city || !kilometers || !price || !seller || !vehicle_type) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const [result] = await pool.execute(
      `INSERT INTO heavyvahical_pending 
      (title, year, city, kilometers, description, transmission, brand, fuel_type, vehicle_type, photos, price, seller_id, seller_name) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, year, city, kilometers, description, transmission || 'manual', brand, fuel_type || 'diesel', vehicle_type, JSON.stringify(photos), price, req.body.seller_id || 1, seller]
    );

    res.status(201).json({ id: result.insertId, message: 'Heavy vehicle listing added to pending' });
  } catch (error) {
    console.error('Error adding heavy vehicle listing:', error);
    res.status(500).json({ error: 'Failed to add heavy vehicle listing', details: error.message });
  }
});

// GET /listings/approved - Get all approved listings from both light and heavy tables
app.get('/listings/approved', async (req, res) => {
  try {
    const [lightRows] = await pool.execute('SELECT id, title, price, city, photos, \'light\' as weightClass FROM lightvahical_approved');
    const [heavyRows] = await pool.execute('SELECT id, title, price, city, photos, \'heavy\' as weightClass FROM heavyvahical_approved');
    const combined = [...lightRows, ...heavyRows];
    res.json(combined);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch approved listings' });
  }
});

// Run migrations and start server
async function startServer() {
  try {
    // Run migrations first
    const migrationPath = path.join(__dirname, 'migrations', 'create_listings_tables.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8');
    // Split SQL into individual statements
    const statements = migrationSQL.split(';').map(stmt => stmt.trim()).filter(stmt => stmt.length > 0);
    for (const statement of statements) {
      if (statement) {
        await pool.execute(statement);
      }
    }
    console.log('Migrations executed successfully');
    
    // Start server after migrations complete
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
    
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
}

startServer();
