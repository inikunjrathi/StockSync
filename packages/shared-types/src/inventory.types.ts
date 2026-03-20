export type ProductCategory =
  | 'FMCG_FOOD'
  | 'FMCG_BEVERAGE'
  | 'FMCG_PERSONAL_CARE'
  | 'PHARMA'
  | 'ELECTRONICS'
  | 'AUTO'
  | 'FASHION';

export type InventoryStatus = 'NORMAL' | 'EXCESS' | 'SHORTAGE' | 'CRITICAL';

export type ExpiryBandColor = 'GREEN' | 'YELLOW' | 'ORANGE' | 'RED';

export interface SKU {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  barcode?: string;
  mrp: number;            // INR
  unit: string;           // e.g. "500g", "1L", "pack of 12"
  imageUrl?: string;
}

export interface InventoryItem {
  id: string;
  distributorId: string;
  sku: SKU;
  quantity: number;
  transferPrice: number;  // INR — price seller offers for redistribution
  expiryDate: string;     // ISO date string
  manufactureDate: string;
  batchNumber: string;
  status: InventoryStatus;
  urgencyScore: number;   // 0–1, computed: 1 − (daysToExpiry / threshold)
  expiryBand: ExpiryBandColor;
  salesVelocity: number;  // units/week at this distributor
  createdAt: string;
  updatedAt: string;
}

export interface InventoryUploadRow {
  skuName: string;
  brand: string;
  category: string;
  barcode?: string;
  mrp: number;
  unit: string;
  quantity: number;
  transferPrice: number;
  expiryDate: string;
  batchNumber: string;
}
