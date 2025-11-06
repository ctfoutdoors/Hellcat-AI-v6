# Hellcat Intelligence Platform - TODO

## Platform Restructuring - Current Session

### Phase 1: Settings → Integrations Hub
- [ ] Create Settings → Integrations page layout
- [ ] Add ShipStation integration card (status, API keys, test connection)
- [ ] Add WooCommerce integration card (store URL, keys, webhook config)
- [ ] Add Klaviyo integration card (API key, list management)
- [ ] Add Re:amaze integration card (brand, API key, ticket sync)
- [ ] Add OpenAI integration card (API key, model selection)
- [ ] Implement API key encryption/decryption
- [ ] Add security options (API rotation, IP whitelisting, webhook signatures)
- [ ] Create test connection functionality for each service
- [ ] Add sync history per integration

### Phase 2: Orders Menu Restructuring
- [ ] Create Orders main menu item
- [ ] Add "Website (CTF)" submenu for WooCommerce orders
- [ ] Add "ShipStation" submenu with dynamic channels:
  - [ ] Amazon orders
  - [ ] eBay orders
  - [ ] Shopify orders
  - [ ] Manual orders
  - [ ] Other channels (dynamic from ShipStation stores)
- [ ] Create channel-specific order list pages
- [ ] Add channel filters and status badges
- [ ] Implement order sync per channel

### Phase 3: CRM Complete Overhaul
- [ ] Rename "Contacts" to "Customers"
- [ ] Create customer types: Individual, Company
- [ ] Add customer categories: Retail, Wholesale, Distributor
- [ ] Build company hierarchy (company → related contacts)
- [ ] Create "Vendors" section (suppliers)
- [ ] Create "Leads" section with types:
  - [ ] Affiliate leads
  - [ ] Partnership leads
  - [ ] Distributor leads
  - [ ] Wholesale/Retail leads
- [ ] Add lead conversion workflow (Lead → Customer)
- [ ] Implement customer/vendor search and filtering

### Phase 4: WooCommerce Order Import & Customer Linking
- [ ] Build WooCommerce orders sync function
- [ ] Create automatic customer creation from WooCommerce orders
- [ ] Link orders to customer profiles
- [ ] Import customer billing/shipping addresses
- [ ] Add customer type detection (retail vs wholesale)
- [ ] Create order history view in customer profile
- [ ] Add order value and lifetime value calculations

### Phase 5: Klaviyo & Re:amaze Integration
- [ ] Build Klaviyo API client
- [ ] Sync customer email campaign data
- [ ] Add Klaviyo activities to customer timeline
- [ ] Build Re:amaze API client
- [ ] Sync support tickets to customer profiles
- [ ] Add ticket/conversation history to customer view
- [ ] Create unified activity timeline (orders, emails, tickets)

### Phase 6: Product Cards with Tabs
- [ ] Create Product Card page layout
- [ ] Tab 1: Overview
  - [ ] Product images gallery
  - [ ] Master product display
  - [ ] Variations hierarchy (visual tree)
  - [ ] Quick stats (stock, sales, margin)
- [ ] Tab 2: Pricing
  - [ ] Customer pricing
  - [ ] Distributor pricing
  - [ ] Wholesale pricing
  - [ ] Price history chart
- [ ] Tab 3: WooCommerce Data
  - [ ] Pull product categories
  - [ ] Pull attributes (color, size, etc.)
  - [ ] Show regular price, sale price
  - [ ] Display WooCommerce product ID
  - [ ] Show SKU and UPC
  - [ ] Add refresh button
- [ ] Tab 4: ShipStation Data
  - [ ] Pull ShipStation product by SKU
  - [ ] Show SKU aliases
  - [ ] Display warehouse locations
  - [ ] Show default carrier/service
  - [ ] Add refresh button
  - [ ] Add manual SKU matching button
- [ ] Tab 5: Inventory Levels
  - [ ] Show inventory per channel
  - [ ] ShipStation as source of truth
  - [ ] Warehouse breakdown
  - [ ] Stock alerts

### Phase 7: SKU Matching Interface
- [ ] Create SKU matching page
- [ ] Build side-by-side comparison view (WooCommerce vs ShipStation)
- [ ] Add confidence score for auto-matches
- [ ] Implement manual search and override
- [ ] Create bulk matching interface
- [ ] Save SKU mappings to database
- [ ] Add unmatched products list

### Phase 8: Customer Enrichment
- [ ] Integrate Google Maps API
- [ ] Add Google Street View of customer address
- [ ] Create interactive map on customer profile
- [ ] Pull shipment history from ShipStation
- [ ] Build carrier breakdown chart (FedEx, UPS, USPS, DHL, etc.)
- [ ] Fetch tracking events from ShipStation
- [ ] Integrate carrier APIs for detailed waypoints:
  - [ ] FedEx tracking API
  - [ ] UPS tracking API
  - [ ] USPS tracking API
- [ ] Build package route visualization on map
- [ ] Show origin → waypoints → destination
- [ ] Add delivery performance metrics per carrier
- [ ] Calculate average delivery time per carrier

### Phase 9: Testing & Deployment
- [ ] Test WooCommerce order import
- [ ] Test customer creation and linking
- [ ] Test Klaviyo data sync
- [ ] Test Re:amaze ticket sync
- [ ] Test Product Card tabs and data loading
- [ ] Test SKU matching (auto and manual)
- [ ] Test customer enrichment features
- [ ] Verify all sync buttons work
- [ ] Check loading states and error handling
- [ ] Save final checkpoint
