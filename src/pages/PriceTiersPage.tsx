import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { priceTiersApi, productsApi } from '../api/endpoints';
import { FormField } from '../components/FormField';
import { formatRupiah } from '../lib/format';
import { SectionCard } from '../components/SectionCard';
import { SearchableSelect } from '../components/SearchableSelect';
import { PageContainer } from './PageContainer';

const schema = z.object({
  productId: z.string().min(1),
  minQtyButir: z.coerce.number().min(1),
  pricePerButir: z.coerce.number().min(0),
  label: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export const PriceTiersPage = () => {
  const queryClient = useQueryClient();
  const { data: products } = useQuery({ queryKey: ['products'], queryFn: productsApi.list });
  const { data: tiers } = useQuery({ queryKey: ['price-tiers'], queryFn: priceTiersApi.list });

  const { register, control, handleSubmit, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { productId: '', minQtyButir: 100, pricePerButir: 1900, label: '' },
  });

  const createMutation = useMutation({
    mutationFn: (values: FormValues) => priceTiersApi.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['price-tiers'] });
      reset();
    },
  });

  return (
    <PageContainer title="Tier Harga" subtitle="Atur harga grosir berdasarkan kuantitas minimum pembelian">
      <SectionCard title="Tambah Tier Harga">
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
          <FormField label="Minimum Qty (Butir)">
            <input className="w-full rounded-xl border p-2" type="number" placeholder="Contoh: 100" {...register('minQtyButir')} />
          </FormField>
          <FormField label="Harga per Butir">
            <input className="w-full rounded-xl border p-2" type="number" placeholder="Contoh: 1900" {...register('pricePerButir')} />
          </FormField>
          <FormField label="Label Tier">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: Grosir A" {...register('label')} />
          </FormField>
          <button className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 md:self-end" type="submit">
            Simpan Tier
          </button>
        </form>
      </SectionCard>

      <SectionCard title="Daftar Tier Harga">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500">
            <tr>
              <th className="py-2">Produk</th>
              <th className="py-2">Min Qty</th>
              <th className="py-2">Harga/Butir</th>
            </tr>
          </thead>
          <tbody>
            {tiers?.map((tier) => (
              <tr key={tier._id} className="border-t border-slate-100">
                <td className="py-2">{typeof tier.productId === 'string' ? tier.productId : tier.productId.name}</td>
                <td className="py-2">{tier.minQtyButir}</td>
                <td className="py-2">{formatRupiah(tier.pricePerButir)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </PageContainer>
  );
};
