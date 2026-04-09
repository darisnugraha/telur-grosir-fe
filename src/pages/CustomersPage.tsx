import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { customersApi } from '../api/endpoints';
import { FormField } from '../components/FormField';
import { SectionCard } from '../components/SectionCard';
import { PageContainer } from './PageContainer';

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().optional(),
  address: z.string().optional(),
  note: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export const CustomersPage = () => {
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ['customers'], queryFn: customersApi.list });
  const { register, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', address: '', note: '' },
  });

  const createMutation = useMutation({
    mutationFn: (values: FormValues) => customersApi.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      reset();
    },
  });

  return (
    <PageContainer title="Master Pelanggan" subtitle="Kelola pelanggan grosir dan catatan relasi harga">
      <SectionCard title="Tambah Pelanggan">
        <form className="grid gap-3 md:grid-cols-2" onSubmit={handleSubmit((values) => createMutation.mutate(values))}>
          <FormField label="Nama Pelanggan">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: Toko Maju Jaya" {...register('name')} />
          </FormField>
          <FormField label="Telepon">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: 0813xxxxxxx" {...register('phone')} />
          </FormField>
          <FormField label="Alamat">
            <input className="w-full rounded-xl border p-2" placeholder="Contoh: Pasar Induk Blok A" {...register('address')} />
          </FormField>
          <FormField label="Catatan">
            <input className="w-full rounded-xl border p-2" placeholder="Opsional" {...register('note')} />
          </FormField>
          <button className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 md:self-end" type="submit">
            Simpan Pelanggan
          </button>
        </form>
      </SectionCard>

      <SectionCard title="Daftar Pelanggan">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-2">Nama</th>
                <th className="py-2">Telepon</th>
                <th className="py-2">Alamat</th>
                <th className="py-2">Catatan</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((item) => (
                <tr key={item._id} className="border-t border-slate-100">
                  <td className="py-2">{item.name}</td>
                  <td className="py-2">{item.phone || '-'}</td>
                  <td className="py-2">{item.address || '-'}</td>
                  <td className="py-2">{item.note || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageContainer>
  );
};
