import { describe, expect, it } from 'vitest';
import { salesFormSchema } from './sales-form.schema';

describe('salesFormSchema', () => {
  it('gagal jika quantity <= 0', () => {
    const parsed = salesFormSchema.safeParse({
      customerId: '1',
      productId: '2',
      quantity: 0,
      unit: 'RAK',
      discount: 0,
    });

    expect(parsed.success).toBe(false);
  });

  it('valid untuk payload transaksi yang benar', () => {
    const parsed = salesFormSchema.safeParse({
      customerId: '1',
      productId: '2',
      quantity: 2,
      unit: 'KARTON',
      discount: 10000,
    });

    expect(parsed.success).toBe(true);
  });
});
