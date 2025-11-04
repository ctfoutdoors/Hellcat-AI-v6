/**
 * Comprehensive Inventory/Products Type Definitions
 * Based on SellerCloud Inventory Management System
 */

export type ProductStatus =
  | "active"
  | "inactive"
  | "discontinued"
  | "out_of_stock"
  | "low_stock";

export type ProductCondition =
  | "new"
  | "used"
  | "refurbished"
  | "open_box"
  | "damaged";

export type ProductType =
  | "simple"
  | "variant"
  | "kit"
  | "bundle"
  | "digital"
  | "service";

export type InventoryStatus =
  | "in_stock"
  | "low_stock"
  | "out_of_stock"
  | "backordered"
  | "discontinued";

export interface ProductIdentifiers {
  sku: string;
  masterSKU?: string;
  upc?: string;
  ean?: string;
  isbn?: string;
  asin?: string;
  fnsku?: string;
  manufacturerPartNumber?: string;
  modelNumber?: string;
  customSKU?: string;
}

export interface ProductMetrics {
  length?: number;
  width?: number;
  height?: number;
  weight?: number;
  packageLength?: number;
  packageWidth?: number;
  packageHeight?: number;
  packageWeight?: number;
  dimensionUnit: "in" | "cm";
  weightUnit: "lb" | "kg" | "oz" | "g";
}

export interface ProductPricing {
  cost: number;
  sitePrice: number; // Retail price
  msrp?: number; // Manufacturer Suggested Retail Price
  map?: number; // Minimum Advertised Price
  salePrice?: number;
  wholesalePrice?: number;
  amazonPrice?: number;
  ebayPrice?: number;
  walmartPrice?: number;
  currency: string;
}

export interface InventoryLevel {
  warehouseId: number;
  warehouseName: string;
  quantityOnHand: number;
  quantityAvailable: number;
  quantityReserved: number;
  quantityAllocated: number;
  quantityInTransit?: number;
  binLocation?: string;
  zoneLocation?: string;
  reorderPoint: number;
  reorderQuantity: number;
  safetyStock: number;
  maxStock?: number;
  lastCountDate?: Date;
  lastReceivedDate?: Date;
}

export interface ProductVendor {
  vendorId: number;
  vendorName: string;
  vendorSKU?: string;
  vendorCost: number;
  leadTimeDays: number;
  minimumOrderQuantity: number;
  casePackQuantity?: number;
  isDefaultVendor: boolean;
  lastPurchaseDate?: Date;
  lastPurchasePrice?: number;
}

export interface ProductVariant {
  variantSKU: string;
  parentSKU: string;
  variationType: string; // e.g., "Size", "Color"
  variationValue: string; // e.g., "Large", "Red"
  additionalCost?: number;
}

export interface KitComponent {
  componentSKU: string;
  componentName: string;
  quantity: number;
  cost: number;
}

export interface Product extends ProductIdentifiers {
  // Core Identifiers
  id: number;
  
  // Basic Information
  productName: string;
  shortDescription?: string;
  longDescription?: string;
  metaDescription?: string;
  keywords?: string[];
  searchTerms?: string[];
  bulletPoints?: string[];
  
  // Classification
  brandId?: number;
  brandName?: string;
  manufacturerId?: number;
  manufacturerName?: string;
  categoryId?: number;
  categoryName?: string;
  productType: ProductType;
  productGroup?: string;
  condition: ProductCondition;
  status: ProductStatus;
  
  // Metrics & Dimensions
  metrics: ProductMetrics;
  
  // Pricing
  pricing: ProductPricing;
  
  // Inventory
  inventoryLevels: InventoryLevel[];
  totalQuantityOnHand: number;
  totalQuantityAvailable: number;
  totalQuantityReserved: number;
  inventoryStatus: InventoryStatus;
  
  // Reorder Management
  reorderEnabled: boolean;
  globalReorderPoint?: number;
  globalReorderQuantity?: number;
  autoReorder: boolean;
  
  // Vendors & Purchasing
  vendors: ProductVendor[];
  defaultVendorId?: number;
  
  // Variants & Kits
  isParent: boolean;
  parentSKU?: string;
  variants?: ProductVariant[];
  isKit: boolean;
  kitComponents?: KitComponent[];
  isBundle: boolean;
  bundleItems?: string[];
  
  // Images & Media
  mainImageUrl?: string;
  additionalImages?: string[];
  imageAltText?: string;
  videoUrl?: string;
  
  // Shipping & Handling
  shipsSeparately: boolean;
  freeShipping: boolean;
  shippingTemplateId?: number;
  isHazmat: boolean;
  isOversized: boolean;
  requiresSignature: boolean;
  
  // Tax & Compliance
  taxCode?: string;
  hsCode?: string; // Harmonized System Code
  countryOfOrigin?: string;
  warrantyInfo?: string;
  
  // Tracking
  lotNumberTracking: boolean;
  serialNumberTracking: boolean;
  expirationDateTracking: boolean;
  
  // Sales & Performance
  unitsSold?: number;
  revenue?: number;
  profitMargin?: number;
  turnoverRate?: number;
  lastSoldDate?: Date;
  
  // Dates
  createdAt: Date;
  updatedAt: Date;
  lastModifiedBy?: string;
  discontinuedDate?: Date;
  
  // Flags
  isActive: boolean;
  isDigital: boolean;
  isShadowProduct: boolean;
  allowBackorder: boolean;
  trackInventory: boolean;
  
  // Channel-Specific
  amazonListed: boolean;
  ebayListed: boolean;
  walmartListed: boolean;
  shopifyListed: boolean;
  
  // Custom Fields
  customField1?: string;
  customField2?: string;
  customField3?: string;
  customField4?: string;
  customField5?: string;
  customField6?: string;
  customField7?: string;
  customField8?: string;
  customField9?: string;
  customField10?: string;
  
  // Notes
  internalNotes?: string;
  publicNotes?: string;
}

export interface InventoryAdjustment {
  id: number;
  sku: string;
  warehouseId: number;
  adjustmentType: "add" | "subtract" | "set" | "transfer" | "cycle_count" | "damage" | "return";
  quantityBefore: number;
  quantityChange: number;
  quantityAfter: number;
  reason: string;
  notes?: string;
  adjustedBy: string;
  adjustedAt: Date;
  referenceNumber?: string;
  lotNumber?: string;
  serialNumber?: string;
}

export interface InventoryTransfer {
  id: number;
  transferNumber: string;
  sku: string;
  fromWarehouseId: number;
  toWarehouseId: number;
  quantity: number;
  status: "pending" | "in_transit" | "completed" | "cancelled";
  initiatedBy: string;
  initiatedAt: Date;
  completedAt?: Date;
  notes?: string;
}

export interface InventoryFilters {
  // Identifiers
  keyword?: string;
  sku?: string[];
  upc?: string;
  asin?: string;
  productName?: string;
  
  // Classification
  brandId?: number[];
  manufacturerId?: number[];
  categoryId?: number[];
  productType?: ProductType[];
  productGroup?: string[];
  condition?: ProductCondition[];
  status?: ProductStatus[];
  
  // Inventory
  warehouseId?: number[];
  inventoryStatus?: InventoryStatus[];
  quantityMin?: number;
  quantityMax?: number;
  lowStockOnly?: boolean;
  outOfStockOnly?: boolean;
  
  // Pricing
  costMin?: number;
  costMax?: number;
  priceMin?: number;
  priceMax?: number;
  
  // Dates
  createdFrom?: Date;
  createdTo?: Date;
  lastSoldFrom?: Date;
  lastSoldTo?: Date;
  lastReceivedFrom?: Date;
  lastReceivedTo?: Date;
  
  // Flags
  isActive?: boolean;
  isKit?: boolean;
  isBundle?: boolean;
  isVariant?: boolean;
  allowBackorder?: boolean;
  trackInventory?: boolean;
  lotNumberTracking?: boolean;
  serialNumberTracking?: boolean;
  
  // Vendors
  vendorId?: number[];
  
  // Channels
  amazonListed?: boolean;
  ebayListed?: boolean;
  walmartListed?: boolean;
  
  // Sorting
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  
  // Pagination
  page?: number;
  limit?: number;
}

export interface InventoryColumn {
  id: string;
  label: string;
  visible: boolean;
  sortable: boolean;
  width?: number;
}

export interface ReorderRecommendation {
  sku: string;
  productName: string;
  currentQuantity: number;
  reorderPoint: number;
  reorderQuantity: number;
  recommendedQuantity: number;
  daysUntilStockout: number;
  averageDailySales: number;
  leadTimeDays: number;
  estimatedCost: number;
  priority: "low" | "medium" | "high" | "urgent";
  vendorId?: number;
  vendorName?: string;
}
