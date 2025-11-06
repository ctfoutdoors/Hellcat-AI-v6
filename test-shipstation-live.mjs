/**
 * Test ShipStation API with actual credentials
 */

const SHIPSTATION_API_KEY = process.env.Shipstation_API_PK;
const SHIPSTATION_API_SECRET = process.env.Shipstation_API_Secret;

console.log('\n=== ShipStation API Live Test ===\n');

// Check credentials
if (!SHIPSTATION_API_KEY || !SHIPSTATION_API_SECRET) {
  console.error('❌ Credentials not found in environment');
  console.log('Looking for: Shipstation_API_PK and Shipstation_API_Secret');
  console.log('Available env vars with "Ship":', Object.keys(process.env).filter(k => k.includes('Ship')));
  process.exit(1);
}

console.log('✅ API Key:', SHIPSTATION_API_KEY.substring(0, 15) + '...');
console.log('✅ API Secret:', SHIPSTATION_API_SECRET.substring(0, 15) + '...');

// Create auth header
const auth = Buffer.from(`${SHIPSTATION_API_KEY}:${SHIPSTATION_API_SECRET}`).toString('base64');

// Test API call
async function testAPI() {
  try {
    console.log('\n📡 Testing ShipStation API connection...\n');
    
    // Test 1: Get stores
    console.log('Test 1: Fetching stores...');
    const storesResponse = await fetch('https://ssapi.shipstation.com/stores', {
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!storesResponse.ok) {
      const errorText = await storesResponse.text();
      console.log(`❌ Stores API failed: ${storesResponse.status} ${storesResponse.statusText}`);
      console.log('Error:', errorText);
      return;
    }
    
    const stores = await storesResponse.json();
    console.log(`✅ Stores API success! Found ${stores.length} stores:`);
    stores.forEach(store => {
      console.log(`   - ${store.storeName} (ID: ${store.storeId}, Active: ${store.active})`);
    });
    
    // Test 2: Get recent orders
    console.log('\nTest 2: Fetching recent orders (last 30 days)...');
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const ordersResponse = await fetch(
      `https://ssapi.shipstation.com/orders?orderDateStart=${thirtyDaysAgo.toISOString()}&pageSize=10`,
      {
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    if (!ordersResponse.ok) {
      const errorText = await ordersResponse.text();
      console.log(`❌ Orders API failed: ${ordersResponse.status} ${ordersResponse.statusText}`);
      console.log('Error:', errorText);
      return;
    }
    
    const ordersData = await ordersResponse.json();
    console.log(`✅ Orders API success! Found ${ordersData.total} total orders`);
    console.log(`   Showing first ${ordersData.orders.length} orders:`);
    
    ordersData.orders.slice(0, 5).forEach(order => {
      console.log(`   - Order #${order.orderNumber}`);
      console.log(`     Date: ${order.orderDate}`);
      console.log(`     Customer: ${order.shipTo?.name || 'N/A'}`);
      console.log(`     Status: ${order.orderStatus}`);
      console.log(`     Total: $${order.orderTotal}`);
      console.log('');
    });
    
    // Test 3: Get products
    console.log('Test 3: Fetching products...');
    const productsResponse = await fetch(
      'https://ssapi.shipstation.com/products?pageSize=10',
      {
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    if (!productsResponse.ok) {
      const errorText = await productsResponse.text();
      console.log(`❌ Products API failed: ${productsResponse.status} ${productsResponse.statusText}`);
      console.log('Error:', errorText);
      return;
    }
    
    const productsData = await productsResponse.json();
    console.log(`✅ Products API success! Found ${productsData.total} total products`);
    console.log(`   Showing first ${productsData.products.length} products:`);
    
    productsData.products.slice(0, 5).forEach(product => {
      console.log(`   - SKU: ${product.sku}`);
      console.log(`     Name: ${product.name}`);
      console.log(`     Price: $${product.price}`);
      console.log(`     Active: ${product.active}`);
      console.log('');
    });
    
    console.log('\n✅ All tests passed! ShipStation API is working correctly.\n');
    
  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
    console.error(error);
  }
}

testAPI();
