import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { suppliersApi } from '../api/endpoints';
import { FormField } from '../components/FormField';
import { SectionCard } from '../components/SectionCard';
import { PageContainer } from './PageContainer';

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().optional(),
  address: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export const SuppliersPage = () => {
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ['suppliers'], queryFn: suppliersApi.list });
  const { register, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', address: '' },
  });

  const createMutation = useMutation({
    mutationFn: (values: FormValues) => suppliersApi.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
      reset();
    },
  });

  return (
    <PageContainer title="Master Supplier" subtitle="Daftar pemasok utama untuk inbound stok">
      <SectionCard title="Tambah Supplier">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={handleSubmit((values) => createMutation.mutate(values))}>
          <FormField label="Nama Supplier">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: PT Sumber Telur" {...register('name')} />
          </FormField>
          <FormField label="Telepon">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: 0812xxxxxxx" {...register('phone')} />
          </FormField>
          <FormField label="Alamat">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: Jl. Raya Grosir No.1" {...register('address')} />
          </FormField>
          <button className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 md:self-end" type="submit">
            Simpan Supplier
          </button>
        </form>
      </SectionCard>

      <SectionCard title="Daftar Supplier">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-2">Nama</th>
                <th className="py-2">Telepon</th>
                <th className="py-2">Alamat</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((item) => (
                <tr key={item._id} className="border-t border-slate-100">
                  <td className="py-2">{item.name}</td>
                  <td className="py-2">{item.phone || '-'}</td>
                  <td className="py-2">{item.address || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageContainer>
  );
};
