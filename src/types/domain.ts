export type Role = 'ADMIN' | 'GUDANG' | 'KASIR_SALES';
export type StockUnit = 'KARTON' | 'RAK' | 'BUTIR';
export type InvoiceStatus = 'DRAFT' | 'ISSUED' | 'PARTIAL' | 'PAID' | 'OVERDUE';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Product {
  _id: string;
  name: string;
  sku: string;
  category: string;
  butirPerRak: number;
  rakPerKarton: number;
  basePricePerButir: number;
  active: boolean;
}

export interface Supplier {
  _id: string;
  name: string;
  phone: string;
  address: string;
}

export interface Customer {
  _id: string;
  name: string;
  phone: string;
  address: string;
  note: string;
}

export interface PriceTier {
  _id: string;
  productId: Product | string;
  minQtyButir: number;
  pricePerButir: number;
  label: string;
}

export interface SupplierReceipt {
  _id: string;
  transactionNo: string;
  supplierId: Supplier | string;
  productId: Product | string;
  quantity: number;
  unit: StockUnit;
  qtyButir: number;
  note: string;
  createdAt?: string;
}

export interface Invoice {
  _id: string;
  code: string;
  orderId: string;
  customerId: Customer | string;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  status: InvoiceStatus;
  dueDate?: string;
  issuedAt?: string;
}
