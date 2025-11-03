# SellerCloud Inventory/Products Module Research

## Product Details Page Structure

Based on SellerCloud documentation, the Product Details Page (also known as Product Properties page) contains the following sections:

### Main Sections (from Table of Contents):
1. **Overview** - General product information
2. **Product Details** - Core product data
3. **Image Manager** - Product images and media
4. **General Panel** - Basic product information
5. **Identifiers Panel** - SKU, UPC, ASIN, etc.
6. **Metrics Panel** - Dimensions, weight, measurements
7. **Details Panel** - Descriptions, specifications
8. **Purchasing Panel** - Vendor, cost, supplier information
9. **Prices** - Pricing structure
10. **Custom Columns** - User-defined fields
11. **Product Toolbox** - Additional tools and settings
12. **Product Actions** - Bulk actions
13. **Product Notes** - Internal notes

### Key Product Fields:

**Identifiers:**
- SKU (Stock Keeping Unit)
- Master SKU
- UPC (Universal Product Code)
- EAN (European Article Number)
- ISBN
- ASIN (Amazon Standard Identification Number)
- FNSKU (Fulfillment Network SKU)
- Manufacturer Part Number
- Model Number

**General Information:**
- Product Name
- Brand
- Manufacturer
- Product Type
- Product Group
- Category
- Condition (New, Used, Refurbished)
- Status (Active, Inactive, Discontinued)

**Metrics:**
- Length
- Width
- Height
- Weight
- Package Dimensions
- Package Weight
- Shipping Dimensions

**Inventory:**
- Quantity Available
- Quantity Reserved
- Quantity On Hand
- Quantity Allocated
- Reorder Point
- Reorder Quantity
- Safety Stock
- Warehouse Location
- Bin Location
- Lot Number
- Serial Number

**Pricing:**
- Cost
- Site Price (retail price)
- Amazon Price
- eBay Price
- Walmart Price
- MSRP (Manufacturer Suggested Retail Price)
- MAP (Minimum Advertised Price)
- Sale Price
- Wholesale Price

**Purchasing:**
- Default Vendor
- Vendor SKU
- Vendor Cost
- Lead Time
- Minimum Order Quantity
- Case Pack Quantity

**Descriptions:**
- Short Description
- Long Description
- Meta Description
- Keywords
- Search Terms
- Bullet Points

**Images:**
- Main Image
- Additional Images (up to 9)
- Image URLs
- Alt Text

**Shipping:**
- Ships Separately
- Free Shipping
- Shipping Template
- Hazmat
- Oversized

**Variants:**
- Parent SKU
- Child SKUs
- Variation Type (Size, Color, etc.)
- Variation Value

**Additional:**
- Tax Code
- HS Code (Harmonized System Code)
- Country of Origin
- Warranty Information
- Kit Components
- Bundle Items

## Manage Inventory Page

### Search Filters:
- SKU / ASIN / UPC
- Product Name
- Brand / Manufacturer
- Product Type / Product Group
- Warehouse / Location
- Inventory Status (In Stock, Low Stock, Out of Stock)
- Quantity Range
- Cost Range
- Price Range
- Last Updated Date
- Created Date

### List View Columns:
- SKU
- Product Name
- Brand
- Quantity Available
- Quantity Reserved
- Quantity On Hand
- Reorder Point
- Cost
- Price
- Warehouse
- Location
- Status
- Last Updated

### Bulk Actions:
- Update Inventory Quantity
- Adjust Inventory
- Update Cost
- Update Price
- Update Reorder Point
- Change Warehouse
- Update Status
- Export to CSV
- Generate Labels
- Create Purchase Order

## Inventory Management Features:

1. **Multi-Warehouse Support**
   - Track inventory across multiple locations
   - Transfer between warehouses
   - Location-specific availability

2. **Inventory Adjustments**
   - Manual adjustments
   - Cycle counts
   - Physical inventory
   - Adjustment reasons
   - Audit trail

3. **Reorder Management**
   - Automatic reorder alerts
   - Reorder point calculation
   - Lead time tracking
   - Purchase order generation

4. **Lot & Serial Number Tracking**
   - Lot number assignment
   - Serial number tracking
   - Expiration date management
   - FIFO/LIFO support

5. **Kits & Bundles**
   - Kit components
   - Bundle pricing
   - Inventory reservation for kits
   - Component tracking

6. **Inventory Reports**
   - Stock levels
   - Inventory valuation
   - Movement history
   - Reorder recommendations
   - Dead stock analysis
