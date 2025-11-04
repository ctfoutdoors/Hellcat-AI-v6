/**
 * Test script to import a single order from today
 */

import { syncOrdersFromShipStation } from './server/db-shipstation-sync.js';

console.log('🔄 Importing single order from today...\n');

try {
  // Import orders from today only (1 day back)
  const result = await syncOrdersFromShipStation(1);
  
  console.log('\n✅ Import Complete!\n');
  console.log('📊 Results:');
  console.log(`   Orders Processed: ${result.ordersProcessed}`);
  console.log(`   Orders Created: ${result.ordersCreated}`);
  console.log(`   Orders Updated: ${result.ordersUpdated}`);
  
  if (result.errors.length > 0) {
    console.log('\n⚠️  Errors:');
    result.errors.forEach(err => console.log(`   - ${err}`));
  }
  
  console.log('\n✨ You can now view the order in the Orders page!');
  process.exit(0);
} catch (error) {
  console.error('\n❌ Error:', error.message);
  process.exit(1);
}
