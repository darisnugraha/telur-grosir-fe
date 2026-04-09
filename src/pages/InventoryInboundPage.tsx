import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { inventoryApi, productsApi, suppliersApi } from '../api/endpoints';
import { FormField } from '../components/FormField';
import { formatDateTime } from '../lib/format';
import { PageContainer } from './PageContainer';
import { SectionCard } from '../components/SectionCard';
import { SearchableSelect } from '../components/SearchableSelect';
import type { SupplierReceipt } from '../types/domain';

const schema = z.object({
  supplierId: z.string().min(1),
  productId: z.string().min(1),
  quantity: z.coerce.number().min(0.01),
  unit: z.enum(['KARTON', 'RAK', 'BUTIR']),
  note: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;
const unitOptions = [
  { value: 'KARTON', label: 'Karton' },
  { value: 'RAK', label: 'Rak' },
  { value: 'BUTIR', label: 'Butir' },
];

export const InventoryInboundPage = () => {
  const queryClient = useQueryClient();
  const { data: suppliers } = useQuery({ queryKey: ['suppliers'], queryFn: suppliersApi.list });
  const { data: products } = useQuery({ queryKey: ['products'], queryFn: productsApi.list });
  const { data: stock } = useQuery({ queryKey: ['current-stock'], queryFn: inventoryApi.stock });
  const { data: supplierReceipts } = useQuery({
    queryKey: ['supplier-receipts'],
    queryFn: () => inventoryApi.supplierReceipts(),
  });

  const { register, control, watch, handleSubmit, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      supplierId: '',
      productId: '',
      quantity: 1,
      unit: 'KARTON',
      note: '',
    },
  });
  const selectedSupplierId = watch('supplierId');
  const hasSelectedSupplier = Boolean(selectedSupplierId);

  const createMutation = useMutation({
    mutationFn: (values: FormValues) => inventoryApi.inbound(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-stock'] });
      queryClient.invalidateQueries({ queryKey: ['ledger'] });
      queryClient.invalidateQueries({ queryKey: ['supplier-receipts'] });
      reset();
    },
  });

  return (
    <PageContainer title="Stok Masuk" subtitle="Catat penerimaan telur dari supplier">
      <SectionCard title="Form Stok Masuk">
        <form className="grid gap-3 md:grid-cols-4" onSubmit={handleSubmit((values) => createMutation.mutate(values as FormValues))}>
          <FormField label="Supplier">
            <Controller
              control={control}
              name="supplierId"
              render={({ field }) => (
                <SearchableSelect
                  ariaLabel="Pilih supplier"
                  onChange={field.onChange}
                  options={(suppliers ?? []).map((supplier) => ({
                    value: supplier._id,
                    label: supplier.name,
                    hint: supplier.phone || supplier.address || undefined,
                  }))}
                  placeholder="Pilih supplier terlebih dahulu"
                  value={field.value ?? ''}
                />
              )}
            />
          </FormField>
          <FormField label="Produk">
            <Controller
              control={control}
              name="productId"
              render={({ field }) => (
                <SearchableSelect
                  ariaLabel="Pilih produk"
                  disabled={!hasSelectedSupplier}
                  onChange={field.onChange}
                  options={(products ?? []).map((product) => ({
                    value: product._id,
                    label: product.name,
                    hint: product.sku,
                  }))}
                  placeholder="Pilih produk"
                  value={field.value ?? ''}
                />
              )}
            />
          </FormField>
          <FormField label="Jumlah">
            <input
              className="w-full rounded-xl border p-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
              disabled={!hasSelectedSupplier}
              type="number"
              step="0.01"
              placeholder="Contoh: 1"
              {...register('quantity')}
            />
          </FormField>
          <FormField label="Satuan">
            <Controller
              control={control}
              name="unit"
              render={({ field }) => (
                <SearchableSelect
                  ariaLabel="Pilih satuan"
                  disabled={!hasSelectedSupplier}
                  onChange={field.onChange}
                  options={unitOptions}
                  placeholder="Pilih satuan"
                  value={field.value}
                />
              )}
            />
          </FormField>
          <FormField label="Catatan">
            <input
              className="w-full rounded-xl border p-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
              disabled={!hasSelectedSupplier}
              placeholder="Contoh: Barang dari supplier A"
              {...register('note')}
            />
          </FormField>
          <button
            className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 md:self-end"
            disabled={!hasSelectedSupplier}
            type="submit"
          >
            Simpan Inbound
          </button>
        </form>
      </SectionCard>

      <SectionCard title="Stok Saat Ini">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500">
            <tr>
              <th className="py-2">Produk</th>
              <th className="py-2">Stok (Butir)</th>
            </tr>
          </thead>
          <tbody>
            {stock?.map((item: { _id: string; qtyButir: number; productId: { name?: string } }) => (
              <tr key={item._id} className="border-t border-slate-100">
                <td className="py-2">{item.productId?.name ?? '-'}</td>
                <td className="py-2">{item.qtyButir}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>

      <SectionCard title="Riwayat Terima Supplier">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-2">No Transaksi</th>
                <th className="py-2">Supplier</th>
                <th className="py-2">Produk</th>
                <th className="py-2">Qty Input</th>
                <th className="py-2">Qty Butir</th>
                <th className="py-2">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {supplierReceipts?.map((item: SupplierReceipt) => (
                <tr key={item._id} className="border-t border-slate-100">
                  <td className="py-2 font-semibold">{item.transactionNo}</td>
                  <td className="py-2">{typeof item.supplierId === 'string' ? item.supplierId : item.supplierId.name}</td>
                  <td className="py-2">{typeof item.productId === 'string' ? item.productId : item.productId.name}</td>
                  <td className="py-2">{item.quantity} {item.unit}</td>
                  <td className="py-2">{item.qtyButir}</td>
                  <td className="py-2">{formatDateTime(item.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageContainer>
  );
};
