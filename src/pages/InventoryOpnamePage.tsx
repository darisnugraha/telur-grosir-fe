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
  actualQuantity: z.coerce.number().min(0),
  unit: z.enum(['KARTON', 'RAK', 'BUTIR']),
  reason: z.string().min(3),
});

type FormValues = z.infer<typeof schema>;
const unitOptions = [
  { value: 'KARTON', label: 'Karton' },
  { value: 'RAK', label: 'Rak' },
  { value: 'BUTIR', label: 'Butir' },
];

export const InventoryOpnamePage = () => {
  const queryClient = useQueryClient();
  const { data: products } = useQuery({ queryKey: ['products'], queryFn: productsApi.list });

  const { register, control, handleSubmit, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      productId: '',
      actualQuantity: 0,
      unit: 'BUTIR',
      reason: 'Penyesuaian opname',
    },
  });

  const createMutation = useMutation({
    mutationFn: (values: FormValues) => inventoryApi.opname(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-stock'] });
      queryClient.invalidateQueries({ queryKey: ['ledger'] });
      reset();
    },
  });

  return (
    <PageContainer title="Stock Opname" subtitle="Lakukan penyesuaian stok fisik dengan alasan audit">
      <SectionCard title="Form Opname Dasar">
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
          <FormField label="Jumlah Aktual">
            <input className="w-full rounded-xl border p-2" type="number" step="0.01" placeholder="Contoh: 120" {...register('actualQuantity')} />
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
          <FormField label="Alasan Opname">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: Selisih audit fisik" {...register('reason')} />
          </FormField>
          <button className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 md:self-end" type="submit">
            Simpan Opname
          </button>
        </form>
      </SectionCard>
    </PageContainer>
  );
};
