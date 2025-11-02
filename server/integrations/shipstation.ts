/**
 * ShipStation API Integration
 * Syncs orders and automatically creates cases from delivery exceptions
 */

interface ShipStationConfig {
  apiKey: string;
  apiSecret: string;
  baseUrl: string;
}

interface ShipStationOrder {
  orderId: number;
  orderNumber: string;
  orderKey: string;
  orderDate: string;
  orderStatus: string;
  customerEmail: string;
  shipTo: {
    name: string;
    company: string;
    street1: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  items: Array<{
    orderItemId: number;
    lineItemKey: string;
    sku: string;
    name: string;
    quantity: number;
    unitPrice: number;
  }>;
  carrierCode: string;
  serviceCode: string;
  trackingNumber: string;
  shipDate: string;
  deliveryDate?: string;
}

interface ShipStationShipment {
  shipmentId: number;
  orderId: number;
  trackingNumber: string;
  carrierCode: string;
  serviceCode: string;
  shipDate: string;
  deliveryDate?: string;
  voided: boolean;
  voidDate?: string;
}

export class ShipStationClient {
  private config: ShipStationConfig;
  private authHeader: string;

  constructor(apiKey: string, apiSecret: string) {
    this.config = {
      apiKey,
      apiSecret,
      baseUrl: 'https://ssapi.shipstation.com',
    };
    
    // ShipStation uses Basic Auth with API Key:API Secret
    const credentials = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');
    this.authHeader = `Basic ${credentials}`;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.config.baseUrl}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': this.authHeader,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`ShipStation API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get orders with optional filters
   */
  async getOrders(params: {
    orderStatus?: string;
    orderDateStart?: string;
    orderDateEnd?: string;
    page?: number;
    pageSize?: number;
  } = {}): Promise<{ orders: ShipStationOrder[]; total: number; pages: number }> {
    const queryParams = new URLSearchParams();
    
    if (params.orderStatus) queryParams.append('orderStatus', params.orderStatus);
    if (params.orderDateStart) queryParams.append('orderDateStart', params.orderDateStart);
    if (params.orderDateEnd) queryParams.append('orderDateEnd', params.orderDateEnd);
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.pageSize) queryParams.append('pageSize', params.pageSize.toString());

    return this.request(`/orders?${queryParams.toString()}`);
  }

  /**
   * Get shipments for tracking
   */
  async getShipments(params: {
    shipDateStart?: string;
    shipDateEnd?: string;
    page?: number;
    pageSize?: number;
  } = {}): Promise<{ shipments: ShipStationShipment[]; total: number; pages: number }> {
    const queryParams = new URLSearchParams();
    
    if (params.shipDateStart) queryParams.append('shipDateStart', params.shipDateStart);
    if (params.shipDateEnd) queryParams.append('shipDateEnd', params.shipDateEnd);
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.pageSize) queryParams.append('pageSize', params.pageSize.toString());

    return this.request(`/shipments?${queryParams.toString()}`);
  }

  /**
   * Get tracking information for a shipment
   */
  async getTracking(carrierCode: string, trackingNumber: string): Promise<any> {
    return this.request(`/shipments/getrates`, {
      method: 'POST',
      body: JSON.stringify({
        carrierCode,
        trackingNumber,
      }),
    });
  }

  /**
   * Detect delivery exceptions from orders
   * Returns orders that may need dispute cases
   */
  async detectExceptions(daysBack: number = 30): Promise<Array<{
    order: ShipStationOrder;
    exceptionType: 'late_delivery' | 'no_tracking' | 'missing_delivery_date';
    severity: 'high' | 'medium' | 'low';
  }>> {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysBack);

    const { orders } = await this.getOrders({
      orderStatus: 'shipped',
      orderDateStart: startDate.toISOString(),
      orderDateEnd: endDate.toISOString(),
      pageSize: 500,
    });

    const exceptions: Array<{
      order: ShipStationOrder;
      exceptionType: 'late_delivery' | 'no_tracking' | 'missing_delivery_date';
      severity: 'high' | 'medium' | 'low';
    }> = [];

    for (const order of orders) {
      // Check for missing tracking
      if (!order.trackingNumber) {
        exceptions.push({
          order,
          exceptionType: 'no_tracking',
          severity: 'medium',
        });
        continue;
      }

      // Check for late delivery (shipped > 7 days ago, no delivery date)
      const shipDate = new Date(order.shipDate);
      const daysSinceShip = Math.floor((Date.now() - shipDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysSinceShip > 7 && !order.deliveryDate) {
        exceptions.push({
          order,
          exceptionType: 'late_delivery',
          severity: daysSinceShip > 14 ? 'high' : 'medium',
        });
      }
    }

    return exceptions;
  }
}

/**
 * Initialize ShipStation client from environment variables
 */
export function createShipStationClient(): ShipStationClient | null {
  const apiKey = process.env.SHIPSTATION_API_KEY;
  const apiSecret = process.env.SHIPSTATION_API_SECRET;

  if (!apiKey || !apiSecret) {
    console.warn('[ShipStation] API credentials not configured');
    return null;
  }

  return new ShipStationClient(apiKey, apiSecret);
}
