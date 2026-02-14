
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  weight: string; // e.g., "100g", "1kg"
  barcode?: string; // Barcode for scanning
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Sale {
  id: string;
  timestamp: number;
  items: CartItem[];
  total: number;
  paymentMethod: 'cash' | 'card' | 'upi';
}

export enum View {
  POS = 'POS',
  INVENTORY = 'INVENTORY',
  REPORTS = 'REPORTS',
  DASHBOARD = 'DASHBOARD'
}
