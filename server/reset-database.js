import dotenv from 'dotenv';
import pool from './db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function resetDatabase() {
  try {
    console.log('⚠️  WARNING: This will DELETE ALL DATA in your database tables!');
    console.log('🔄 Resetting database tables...');
    console.log('📋 Database config:', {
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT,
      hasPassword: !!process.env.DB_PASSWORD
    });
    
    // Drop existing tables
    const tablesToDrop = [
      'lightvahical_pending',
      'lightvahical_approved', 
      'lightvahical_rejected',
      'heavyvahical_pending',
      'heavyvahical_approved',
      'heavyvahical_rejected'
    ];
    
    for (const table of tablesToDrop) {
      try {
        await pool.execute(`DROP TABLE IF EXISTS ${table}`);
        console.log(`✅ Dropped table: ${table}`);
      } catch (error) {
        console.log(`⚠️  Could not drop table ${table}:`, error.message);
      }
    }
    
    // Run migrations to create new tables
    const migrationPath = path.join(__dirname, 'migrations', 'create_listings_tables.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8');
    
    // Split SQL into individual statements
    const statements = migrationSQL.split(';').map(stmt => stmt.trim()).filter(stmt => stmt.length > 0);
    
    for (const statement of statements) {
      if (statement) {
        await pool.execute(statement);
        console.log('✅ Executed migration statement');
      }
    }
    
    console.log('🎉 Database reset completed successfully!');
    console.log('📋 New tables created with updated schema');
    
  } catch (error) {
    console.error('❌ Error resetting database:', error);
  } finally {
    process.exit(0);
  }
}

resetDatabase();