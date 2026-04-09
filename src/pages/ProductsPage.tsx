import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { productsApi } from '../api/endpoints';
import { FormField } from '../components/FormField';
import { formatRupiah } from '../lib/format';
import { PageContainer } from './PageContainer';
import { SectionCard } from '../components/SectionCard';

const schema = z.object({
  name: z.string().min(2),
  sku: z.string().min(2),
  category: z.string().default(''),
  butirPerRak: z.coerce.number().min(1),
  rakPerKarton: z.coerce.number().min(1),
  basePricePerButir: z.coerce.number().min(0),
  active: z.boolean().default(true),
});

type FormValues = z.infer<typeof schema>;

export const ProductsPage = () => {
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ['products'], queryFn: productsApi.list });
  const { register, handleSubmit, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      sku: '',
      category: '',
      butirPerRak: 30,
      rakPerKarton: 10,
      basePricePerButir: 2000,
      active: true,
    },
  });

  const createMutation = useMutation({
    mutationFn: (values: FormValues) => productsApi.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      reset();
    },
  });

  return (
    <PageContainer title="Master Produk" subtitle="Kelola jenis telur, SKU, dan konfigurasi satuan">
      <SectionCard title="Tambah Produk Baru">
        <form
          className="grid gap-3 md:grid-cols-3"
          onSubmit={handleSubmit((values) => createMutation.mutate(values as FormValues))}
        >
          <FormField label="Nama Produk">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: Telur Ayam Negeri" {...register('name')} />
          </FormField>
          <FormField label="SKU">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: TLR-AN-001" {...register('sku')} />
          </FormField>
          <FormField label="Kategori">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: Grade A" {...register('category')} />
          </FormField>
          <FormField label="Butir per Rak">
            <input className="w-full rounded-xl border p-2" type="number" placeholder="Contoh: 30" {...register('butirPerRak')} />
          </FormField>
          <FormField label="Rak per Karton">
            <input className="w-full rounded-xl border p-2" type="number" placeholder="Contoh: 10" {...register('rakPerKarton')} />
          </FormField>
          <FormField label="Harga Dasar per Butir">
            <input className="w-full rounded-xl border p-2" type="number" placeholder="Contoh: 2000" {...register('basePricePerButir')} />
          </FormField>
          <button
            type="submit"
            className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 md:self-end"
          >
            Simpan Produk
          </button>
        </form>
      </SectionCard>

      <SectionCard title="Daftar Produk">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-2">SKU</th>
                <th className="py-2">Nama</th>
                <th className="py-2">Konversi</th>
                <th className="py-2">Harga Dasar</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((item) => (
                <tr key={item._id} className="border-t border-slate-100">
                  <td className="py-2 font-semibold">{item.sku}</td>
                  <td className="py-2">{item.name}</td>
                  <td className="py-2">{item.rakPerKarton} rak/karton, {item.butirPerRak} butir/rak</td>
                  <td className="py-2">{formatRupiah(item.basePricePerButir)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageContainer>
  );
};
