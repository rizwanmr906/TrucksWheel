import 'dotenv/config';
import pool from './db.js';

async function checkDatabase() {
  try {
    console.log('🔍 Checking database...\n');
    
    // Check light vehicle pending
    const [lightPending] = await pool.execute('SELECT COUNT(*) as count FROM lightvahical_pending');
    console.log(`📊 Light Vehicle Pending: ${lightPending[0].count} listings`);
    
    // Check heavy vehicle pending
    const [heavyPending] = await pool.execute('SELECT COUNT(*) as count FROM heavyvahical_pending');
    console.log(`📊 Heavy Vehicle Pending: ${heavyPending[0].count} listings`);
    
    // Show recent light vehicle listings
    const [recentLight] = await pool.execute('SELECT id, title, seller_name, created_at FROM lightvahical_pending ORDER BY created_at DESC LIMIT 5');
    if (recentLight.length > 0) {
      console.log('\n📋 Recent Light Vehicle Listings:');
      recentLight.forEach(listing => {
        console.log(`  - ID: ${listing.id}, Title: ${listing.title}, Seller: ${listing.seller_name}, Created: ${listing.created_at}`);
      });
    }
    
    // Show recent heavy vehicle listings
    const [recentHeavy] = await pool.execute('SELECT id, title, seller_name, created_at FROM heavyvahical_pending ORDER BY created_at DESC LIMIT 5');
    if (recentHeavy.length > 0) {
      console.log('\n📋 Recent Heavy Vehicle Listings:');
      recentHeavy.forEach(listing => {
        console.log(`  - ID: ${listing.id}, Title: ${listing.title}, Seller: ${listing.seller_name}, Created: ${listing.created_at}`);
      });
    }
    
    await pool.end();
    console.log('\n✅ Database check complete');
  } catch (error) {
    console.error('❌ Database error:', error.message);
    process.exit(1);
  }
}

checkDatabase();
