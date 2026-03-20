export type ShipmentStatus =
  | 'PENDING'
  | 'BOOKED'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'FAILED';

export type LogisticsProvider = 'DELHIVERY' | 'PORTER' | 'SHADOWFAX' | 'MOCK';
export type DocumentType = 'CHALLAN' | 'INVOICE' | 'EWAY_BILL' | 'POD';

export interface ShipmentDocument {
  type: DocumentType;
  url: string;
  generatedAt: string;
}

export interface Shipment {
  id: string;
  matchId: string;
  sellerId: string;
  buyerId: string;
  status: ShipmentStatus;
  provider: LogisticsProvider;
  trackingId?: string;
  estimatedCost: number;    // INR
  actualCost?: number;
  estimatedDelivery: string;
  actualDelivery?: string;
  documents: ShipmentDocument[];
  createdAt: string;
  updatedAt: string;
}

export interface ConsolidationSuggestion {
  id: string;
  sellerId: string;
  shipmentIds: string[];
  destinationCity: string;
  individualCost: number;    // sum of individual shipping costs
  consolidatedCost: number;  // batch rate from 3PL
  savings: number;           // individualCost - consolidatedCost
  savingsPercent: number;
  deadline: string;          // accept-by timestamp
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  createdAt: string;
}
