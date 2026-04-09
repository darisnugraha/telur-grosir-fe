import { z } from 'zod';

export const salesFormSchema = z.object({
  customerId: z.string().min(1, 'Pilih pelanggan'),
  productId: z.string().min(1, 'Pilih produk'),
  quantity: z.coerce.number().min(0.01, 'Qty harus lebih dari 0'),
  unit: z.enum(['KARTON', 'RAK', 'BUTIR']),
  customPricePerButir: z.coerce.number().min(0).optional(),
  discount: z.coerce.number().min(0).default(0),
  dueDate: z.string().optional(),
  note: z.string().optional(),
});

export type SalesFormValues = z.infer<typeof salesFormSchema>;
