export type PlanType = 'FREE' | 'PRO' | 'ENTERPRISE';
export type DistributorTier = 'TIER1' | 'TIER2' | 'TIER3';

export interface GeoPoint {
  lat: number;
  lng: number;
  city: string;
  state: string;
  pincode: string;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Distributor {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  gstin: string;
  address: Address;
  location: GeoPoint;
  tier: DistributorTier;
  rating: number;         // 0.0 – 5.0
  totalTransactions: number;
  planType: PlanType;
  creditLimit: number;    // INR — max outstanding with any single counterparty
  createdAt: string;
  updatedAt: string;
}
