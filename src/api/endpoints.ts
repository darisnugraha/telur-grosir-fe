import { api } from './client';
import type { Customer, Invoice, PriceTier, Product, Supplier, SupplierReceipt } from '../types/domain';

export const authApi = {
  login: async (payload: { email: string; password: string }) => {
    const { data } = await api.post('/auth/login', payload);
    return data as {
      user: { id: string; name: string; email: string; role: 'ADMIN' | 'GUDANG' | 'KASIR_SALES' };
      accessToken: string;
      refreshToken: string;
    };
  },
  logout: async () => {
    const { data } = await api.post('/auth/logout');
    return data;
  },
};

export const productsApi = {
  list: async () => (await api.get('/products')).data as Product[],
  create: async (payload: Omit<Product, '_id'>) => (await api.post('/products', payload)).data as Product,
};

export const suppliersApi = {
  list: async () => (await api.get('/suppliers')).data as Supplier[],
  create: async (payload: { name: string; phone?: string; address?: string }) =>
    (await api.post('/suppliers', payload)).data as Supplier,
};

export const customersApi = {
  list: async () => (await api.get('/customers')).data as Customer[],
  create: async (payload: { name: string; phone?: string; address?: string; note?: string }) =>
    (await api.post('/customers', payload)).data as Customer,
};

export const priceTiersApi = {
  list: async () => (await api.get('/price-tiers')).data as PriceTier[],
  create: async (payload: {
    productId: string;
    minQtyButir: number;
    pricePerButir: number;
    label?: string;
  }) => (await api.post('/price-tiers', payload)).data as PriceTier,
};

export const inventoryApi = {
  inbound: async (payload: { supplierId: string; productId: string; quantity: number; unit: string; note?: string }) =>
    (await api.post('/inventory/inbound', payload)).data,
  outbound: async (payload: { productId: string; quantity: number; unit: string; note?: string }) =>
    (await api.post('/inventory/outbound', payload)).data,
  opname: async (payload: { productId: string; actualQuantity: number; unit: string; reason: string }) =>
    (await api.post('/inventory/opname', payload)).data,
  stock: async () => (await api.get('/inventory/current-stock')).data,
  ledger: async () => (await api.get('/inventory/ledger')).data,
  supplierReceipts: async (supplierId?: string) =>
    (await api.get('/inventory/supplier-receipts', { params: { supplierId } })).data as SupplierReceipt[],
};

export const salesApi = {
  createOrder: async (payload: {
    customerId: string;
    items: Array<{ productId: string; quantity: number; unit: string; customPricePerButir?: number }>;
    discount?: number;
    dueDate?: string;
    note?: string;
  }) => (await api.post('/sales/orders', payload)).data,
  listOrders: async () => (await api.get('/sales/orders')).data,
};

export const invoicesApi = {
  list: async (status?: string) => (await api.get('/invoices', { params: { status } })).data as Invoice[],
  issue: async (id: string, dueDate?: string) => (await api.post(`/invoices/${id}/issue`, { dueDate })).data,
  pay: async (id: string, payload: { amount: number; note?: string; paidAt?: string }) =>
    (await api.post(`/invoices/${id}/payments`, payload)).data,
};

export const reportsApi = {
  summary: async () => (await api.get('/reports/dashboard-summary')).data,
  salesCsv: async () => (await api.get('/reports/sales.csv', { responseType: 'blob' })).data,
  inventoryCsv: async () => (await api.get('/reports/inventory.csv', { responseType: 'blob' })).data,
  receivablesCsv: async () => (await api.get('/reports/receivables.csv', { responseType: 'blob' })).data,
};
