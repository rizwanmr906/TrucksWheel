-- SQL schema for vehicle listings management

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  profile_picture VARCHAR(500),
  role ENUM('buyer', 'seller') NOT NULL DEFAULT 'buyer',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Buyers table for buyer-specific information
CREATE TABLE IF NOT EXISTS buyers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  preferred_budget_min DECIMAL(10,2),
  preferred_budget_max DECIMAL(10,2),
  preferred_vehicle_types JSON,
  preferred_cities JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Sellers table for seller-specific information
CREATE TABLE IF NOT EXISTS sellers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  business_name VARCHAR(255),
  business_address TEXT,
  verification_status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
  total_listings INT DEFAULT 0,
  successful_sales INT DEFAULT 0,
  rating DECIMAL(3,2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- User sessions table for session management
CREATE TABLE IF NOT EXISTS user_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  session_token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS lightvahical_pending (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  seller_id INT NOT NULL,
  seller_name VARCHAR(255) NOT NULL, -- Keep for backward compatibility
  year INT NOT NULL,
  city VARCHAR(255) NOT NULL,
  kilometers INT NOT NULL,
  transmission ENUM('manual', 'automatic', 'cvt', 'semi-automatic') NOT NULL,
  brand VARCHAR(255) NOT NULL,
  fuel_type ENUM('petrol', 'diesel', 'hybrid', 'electric', 'cng', 'lpg', 'other') NOT NULL,
  car_type ENUM('sedan', 'hatchback', 'suv', 'crossover', 'coupe', 'convertible', 'wagon', 'pickup', 'van', 'other') NOT NULL,
  photos JSON,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS lightvahical_approved (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  seller_id INT NOT NULL,
  seller_name VARCHAR(255) NOT NULL, -- Keep for backward compatibility
  year INT NOT NULL,
  city VARCHAR(255) NOT NULL,
  kilometers INT NOT NULL,
  transmission ENUM('manual', 'automatic', 'cvt', 'semi-automatic') NOT NULL,
  brand VARCHAR(255) NOT NULL,
  fuel_type ENUM('petrol', 'diesel', 'hybrid', 'electric', 'cng', 'lpg', 'other') NOT NULL,
  car_type ENUM('sedan', 'hatchback', 'suv', 'crossover', 'coupe', 'convertible', 'wagon', 'pickup', 'van', 'other') NOT NULL,
  photos JSON,
  price DECIMAL(10,2) NOT NULL,
  approved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS lightvahical_rejected (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  seller_id INT NOT NULL,
  seller_name VARCHAR(255) NOT NULL, -- Keep for backward compatibility
  year INT NOT NULL,
  city VARCHAR(255) NOT NULL,
  kilometers INT NOT NULL,
  transmission ENUM('manual', 'automatic', 'cvt', 'semi-automatic') NOT NULL,
  brand VARCHAR(255) NOT NULL,
  fuel_type ENUM('petrol', 'diesel', 'hybrid', 'electric', 'cng', 'lpg', 'other') NOT NULL,
  car_type ENUM('sedan', 'hatchback', 'suv', 'crossover', 'coupe', 'convertible', 'wagon', 'pickup', 'van', 'other') NOT NULL,
  photos JSON,
  price DECIMAL(10,2) NOT NULL,
  rejected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS heavyvahical_pending (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  year INT NOT NULL,
  city VARCHAR(255) NOT NULL,
  kilometers INT NOT NULL,
  description TEXT,
  transmission ENUM('manual', 'automatic', 'amt') DEFAULT 'manual',
  brand VARCHAR(255),
  fuel_type ENUM('diesel', 'petrol', 'electric', 'hybrid', 'cng') DEFAULT 'diesel',
  vehicle_type ENUM('truck', 'trailer', 'bus', 'crane', 'excavator', 'loader', 'other') NOT NULL,
  photos JSON, -- Array of photo URLs or file paths
  price DECIMAL(10,2) NOT NULL,
  seller_id INT NOT NULL,
  seller_name VARCHAR(255) NOT NULL, -- Keep for backward compatibility
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS heavyvahical_approved (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  year INT NOT NULL,
  city VARCHAR(255) NOT NULL,
  kilometers INT NOT NULL,
  description TEXT,
  transmission ENUM('manual', 'automatic', 'amt') DEFAULT 'manual',
  brand VARCHAR(255),
  fuel_type ENUM('diesel', 'petrol', 'electric', 'hybrid', 'cng') DEFAULT 'diesel',
  vehicle_type ENUM('truck', 'trailer', 'bus', 'crane', 'excavator', 'loader', 'other') NOT NULL,
  photos JSON, -- Array of photo URLs or file paths
  price DECIMAL(10,2) NOT NULL,
  seller_id INT NOT NULL,
  seller_name VARCHAR(255) NOT NULL, -- Keep for backward compatibility
  approved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS heavyvahical_rejected (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  year INT NOT NULL,
  city VARCHAR(255) NOT NULL,
  kilometers INT NOT NULL,
  description TEXT,
  transmission ENUM('manual', 'automatic', 'amt') DEFAULT 'manual',
  brand VARCHAR(255),
  fuel_type ENUM('diesel', 'petrol', 'electric', 'hybrid', 'cng') DEFAULT 'diesel',
  vehicle_type ENUM('truck', 'trailer', 'bus', 'crane', 'excavator', 'loader', 'other') NOT NULL,
  photos JSON, -- Array of photo URLs or file paths
  price DECIMAL(10,2) NOT NULL,
  seller_id INT NOT NULL,
  seller_name VARCHAR(255) NOT NULL, -- Keep for backward compatibility
  rejected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);
