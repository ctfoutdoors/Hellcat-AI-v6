import 'dotenv/config';

// Test ShipStation API integration
const SHIPSTATION_API_KEY = process.env.SHIPSTATION_API_KEY;
const SHIPSTATION_API_SECRET = process.env.SHIPSTATION_API_SECRET;

console.log('\n=== ShipStation API Credentials Test ===\n');

if (!SHIPSTATION_API_KEY || !SHIPSTATION_API_SECRET) {
  console.error('❌ ShipStation API credentials not found in environment variables');
  console.log('Expected: SHIPSTATION_API_KEY and SHIPSTATION_API_SECRET');
  console.log('Current env keys:', Object.keys(process.env).filter(k => k.includes('SHIP')));
  process.exit(1);
}

console.log('✅ API Key found:', SHIPSTATION_API_KEY.substring(0, 10) + '...');
console.log('✅ API Secret found:', SHIPSTATION_API_SECRET.substring(0, 10) + '...');

// Test API connection
const auth = Buffer.from(`${SHIPSTATION_API_KEY}:${SHIPSTATION_API_SECRET}`).toString('base64');

console.log('\n=== Testing ShipStation API Connection ===\n');

async function testEndpoint(name, url) {
  try {
    console.log(`Testing ${name}...`);
    const response = await fetch(url, {
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log(`✅ ${name} - Status: ${response.status}`);
      console.log(`   Response keys:`, Object.keys(data).join(', '));
      if (data.orders) console.log(`   Orders count: ${data.orders.length}`);
      if (data.products) console.log(`   Products count: ${data.products.length}`);
      if (data.shipments) console.log(`   Shipments count: ${data.shipments.length}`);
      return true;
    } else {
      const text = await response.text();
      console.log(`❌ ${name} - Status: ${response.status}`);
      console.log(`   Error:`, text.substring(0, 200));
      return false;
    }
  } catch (error) {
    console.log(`❌ ${name} - Error:`, error.message);
    return false;
  }
}

// Test endpoints
const baseUrl = 'https://ssapi.shipstation.com';

await testEndpoint('Orders API', `${baseUrl}/orders?pageSize=10`);
await testEndpoint('Products API', `${baseUrl}/products?pageSize=10`);
await testEndpoint('Shipments API', `${baseUrl}/shipments?pageSize=10`);
await testEndpoint('Stores API', `${baseUrl}/stores`);

console.log('\n=== Test Complete ===\n');
