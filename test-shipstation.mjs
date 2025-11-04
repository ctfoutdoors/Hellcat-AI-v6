/**
 * Test ShipStation API Connection
 * Run with: node test-shipstation.mjs
 */

import { testShipStationConnection } from './server/integrations/shipstation.ts';

console.log('🚀 Testing ShipStation API connection...\n');

try {
  const result = await testShipStationConnection();
  
  if (result.success) {
    console.log('✅ SUCCESS: Connected to ShipStation!');
    console.log('\n📊 Account Info:');
    console.log(JSON.stringify(result.accountInfo, null, 2));
  } else {
    console.log('❌ FAILED: Could not connect to ShipStation');
    console.log('\n⚠️  Error:', result.message);
  }
} catch (error) {
  console.log('❌ ERROR:', error.message);
  console.error(error);
}
