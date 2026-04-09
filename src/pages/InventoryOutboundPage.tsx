import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { inventoryApi, productsApi } from '../api/endpoints';
import { FormField } from '../components/FormField';
import { PageContainer } from './PageContainer';
import { SectionCard } from '../components/SectionCard';
import { SearchableSelect } from '../components/SearchableSelect';

const schema = z.object({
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

export const InventoryOutboundPage = () => {
  const queryClient = useQueryClient();
  const { data: products } = useQuery({ queryKey: ['products'], queryFn: productsApi.list });
  const { data: stock } = useQuery({ queryKey: ['current-stock'], queryFn: inventoryApi.stock });

  const { register, control, handleSubmit, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      productId: '',
      quantity: 1,
      unit: 'RAK',
      note: '',
    },
  });

  const createMutation = useMutation({
    mutationFn: (values: FormValues) => inventoryApi.outbound(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-stock'] });
      queryClient.invalidateQueries({ queryKey: ['ledger'] });
      reset();
    },
  });

  return (
    <PageContainer title="Stok Keluar" subtitle="Catat pengeluaran stok non-penjualan atau distribusi manual">
      <SectionCard title="Form Stok Keluar">
        <form className="grid gap-3 md:grid-cols-4" onSubmit={handleSubmit((values) => createMutation.mutate(values as FormValues))}>
          <FormField label="Produk">
            <Controller
              control={control}
              name="productId"
              render={({ field }) => (
                <SearchableSelect
                  ariaLabel="Pilih produk"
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
            <input className="w-full rounded-xl border p-2" type="number" step="0.01" placeholder="Contoh: 1" {...register('quantity')} />
          </FormField>
          <FormField label="Satuan">
            <Controller
              control={control}
              name="unit"
              render={({ field }) => (
                <SearchableSelect
                  ariaLabel="Pilih satuan"
                  onChange={field.onChange}
                  options={unitOptions}
                  placeholder="Pilih satuan"
                  value={field.value}
                />
              )}
            />
          </FormField>
          <FormField label="Catatan">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: Distribusi ke cabang" {...register('note')} />
          </FormField>
          <button className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 md:self-end" type="submit">
            Simpan Outbound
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
    </PageContainer>
  );
};
