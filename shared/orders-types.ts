/**
 * Comprehensive Orders Type Definitions
 * Based on SellerCloud Order Management System
 */

export type OrderStatus = 
  | "pending"
  | "confirmed"
  | "processing"
  | "picking"
  | "packing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "on_hold"
  | "backordered"
  | "returned"
  | "refunded";

export type PaymentStatus =
  | "unpaid"
  | "partially_paid"
  | "paid"
  | "refunded"
  | "failed"
  | "pending";

export type ShippingStatus =
  | "not_shipped"
  | "partially_shipped"
  | "shipped"
  | "in_transit"
  | "out_for_delivery"
  | "delivered"
  | "failed_delivery"
  | "returned_to_sender";

export type FulfillmentStatus =
  | "unfulfilled"
  | "partially_fulfilled"
  | "fulfilled"
  | "on_hold";

export type CustomerServiceStatus =
  | "none"
  | "pending_review"
  | "in_progress"
  | "resolved"
  | "escalated";

export type OrderType =
  | "standard"
  | "wholesale"
  | "dropship"
  | "replacement"
  | "gift"
  | "quote"
  | "backorder";

export interface OrderAddress {
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
  email?: string;
}

export interface OrderItem {
  id: number;
  orderItemId: string;
  sku: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  cost?: number;
  weight?: number;
  taxAmount?: number;
  discountAmount?: number;
  itemStatus: OrderStatus;
  trackingNumber?: string;
  warehouseLocation?: string;
  binLocation?: string;
  lotNumber?: string;
  serialNumber?: string;
  picklistId?: string;
  pickedDate?: Date;
  packedDate?: Date;
  shippedDate?: Date;
}

export interface Order {
  // Core Identifiers
  id: number;
  orderNumber: string;
  channelOrderNumber?: string;
  referenceNumber?: string;
  
  // Dates
  orderDate: Date;
  createdAt: Date;
  updatedAt: Date;
  confirmedDate?: Date;
  shippedDate?: Date;
  deliveredDate?: Date;
  cancelledDate?: Date;
  
  // Customer Information
  customerId?: number;
  customerEmail: string;
  customerName: string;
  customerPhone?: string;
  userId?: string;
  customerGroup?: string;
  businessName?: string;
  
  // Company & Channel
  companyId?: number;
  companyName?: string;
  companyGroup?: string;
  channelId?: number;
  channelName: string;
  siteCode?: string;
  
  // Addresses
  billingAddress: OrderAddress;
  shippingAddress: OrderAddress;
  
  // Order Items
  items: OrderItem[];
  
  // Financial
  subtotal: number;
  shippingCost: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  currency: string;
  profitAmount?: number;
  profitMargin?: number;
  
  // Payment
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  paymentDate?: Date;
  transactionId?: string;
  
  // Shipping
  shippingStatus: ShippingStatus;
  shippingMethod: string;
  shippingService?: string;
  trackingNumber?: string;
  carrierName?: string;
  warehouseId?: number;
  warehouseName?: string;
  shipByDate?: Date;
  estimatedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  
  // Status & Workflow
  orderStatus: OrderStatus;
  fulfillmentStatus: FulfillmentStatus;
  customerServiceStatus: CustomerServiceStatus;
  orderType: OrderType;
  orderSubType?: string;
  
  // Flags & Attributes
  isConfirmed: boolean;
  isRushOrder: boolean;
  isGiftOrder: boolean;
  hasGiftWrap: boolean;
  isBlacklisted: boolean;
  hasFraudAlert: boolean;
  hasCustomerInstructions: boolean;
  hasNotes: boolean;
  hasDocuments: boolean;
  hasRMA: boolean;
  hasParentOrder: boolean;
  isReplacementOrder: boolean;
  isSplitOrder: boolean;
  
  // Additional Details
  customerInstructions?: string;
  internalNotes?: string;
  giftMessage?: string;
  giftWrapType?: string;
  marketingSource?: string;
  salesRepId?: number;
  salesRepName?: string;
  confirmedBy?: string;
  orderGroupId?: string;
  parentOrderId?: number;
  
  // Inventory & Fulfillment
  picklistId?: string;
  inventoryReserved: boolean;
  backorderStatus?: string;
  
  // Purchase Order Link (for dropship)
  linkedPOIds?: number[];
  vendorOrderId?: string;
  
  // Feedback & Returns
  feedbackReceived: boolean;
  feedbackRating?: number;
  rmaNumber?: string;
  returnReason?: string;
  
  // Custom Fields (extensible)
  customField1?: string;
  customField2?: string;
  customField3?: string;
  customField4?: string;
  customField5?: string;
}

export interface OrderFilters {
  // General
  keyword?: string;
  orderNumber?: string;
  channelOrderNumber?: string;
  companyId?: number[];
  companyGroup?: string[];
  channelId?: number[];
  orderStatus?: OrderStatus[];
  orderType?: OrderType[];
  
  // Customer
  customerId?: number;
  customerEmail?: string;
  customerName?: string;
  customerPhone?: string;
  customerGroup?: string[];
  businessName?: string;
  
  // Dates
  createdFrom?: Date;
  createdTo?: Date;
  orderDateFrom?: Date;
  orderDateTo?: Date;
  shippedDateFrom?: Date;
  shippedDateTo?: Date;
  
  // Financial
  totalAmountMin?: number;
  totalAmountMax?: number;
  profitMin?: number;
  profitMax?: number;
  currency?: string[];
  
  // Payment
  paymentStatus?: PaymentStatus[];
  paymentMethod?: string[];
  
  // Shipping
  shippingStatus?: ShippingStatus[];
  shippingMethod?: string[];
  warehouseId?: number[];
  trackingNumber?: string;
  carrierName?: string[];
  
  // Product
  sku?: string[];
  productName?: string;
  brand?: string[];
  manufacturer?: string[];
  
  // Flags
  isConfirmed?: boolean;
  isRushOrder?: boolean;
  isGiftOrder?: boolean;
  hasGiftWrap?: boolean;
  isBlacklisted?: boolean;
  hasFraudAlert?: boolean;
  hasCustomerInstructions?: boolean;
  hasNotes?: boolean;
  hasDocuments?: boolean;
  hasRMA?: boolean;
  feedbackReceived?: boolean;
  
  // Fulfillment
  fulfillmentStatus?: FulfillmentStatus[];
  customerServiceStatus?: CustomerServiceStatus[];
  picklistId?: string;
  inventoryAvailable?: boolean;
  backorderStatus?: string;
  
  // Sorting
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  
  // Pagination
  page?: number;
  limit?: number;
}

export interface OrderColumn {
  id: string;
  label: string;
  visible: boolean;
  sortable: boolean;
  width?: number;
  level: 1 | 2; // Level 1 = always visible, Level 2 = expandable
}

export interface SavedView {
  id: number;
  name: string;
  filters: OrderFilters;
  columns: OrderColumn[];
  createdAt: Date;
  isDefault: boolean;
}
