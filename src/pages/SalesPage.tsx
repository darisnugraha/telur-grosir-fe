import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { customersApi, productsApi, salesApi } from '../api/endpoints';
import { FormField } from '../components/FormField';
import { formatRupiah } from '../lib/format';
import { SearchableSelect } from '../components/SearchableSelect';
import { SectionCard } from '../components/SectionCard';
import { PageContainer } from './PageContainer';
import { salesFormSchema, type SalesFormValues } from './sales-form.schema';

const unitOptions = [
  { value: 'KARTON', label: 'Karton' },
  { value: 'RAK', label: 'Rak' },
  { value: 'BUTIR', label: 'Butir' },
];

export const SalesPage = () => {
  const queryClient = useQueryClient();
  const { data: customers } = useQuery({ queryKey: ['customers'], queryFn: customersApi.list });
  const { data: products } = useQuery({ queryKey: ['products'], queryFn: productsApi.list });
  const { data: orders } = useQuery({ queryKey: ['sales-orders'], queryFn: salesApi.listOrders });

  const { register, control, handleSubmit, reset, formState } = useForm({
    resolver: zodResolver(salesFormSchema),
    defaultValues: {
      customerId: '',
      productId: '',
      quantity: 1,
      unit: 'RAK',
      discount: 0,
      note: '',
      dueDate: '',
      customPricePerButir: undefined,
    },
  });

  const createMutation = useMutation({
    mutationFn: (values: SalesFormValues) =>
      salesApi.createOrder({
        customerId: values.customerId,
        discount: values.discount,
        dueDate: values.dueDate || undefined,
        note: values.note,
        items: [
          {
            productId: values.productId,
            quantity: values.quantity,
            unit: values.unit,
            customPricePerButir: values.customPricePerButir,
          },
        ],
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales-orders'] });
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
      queryClient.invalidateQueries({ queryKey: ['current-stock'] });
      reset();
    },
  });

  return (
    <PageContainer title="Penjualan Grosir" subtitle="Buat order penjualan dan invoice draft otomatis">
      <SectionCard title="Form Penjualan">
        <form className="grid gap-3 md:grid-cols-4" onSubmit={handleSubmit((values) => createMutation.mutate(values as SalesFormValues))}>
          <FormField label="Pelanggan">
            <Controller
              control={control}
              name="customerId"
              render={({ field }) => (
                <SearchableSelect
                  ariaLabel="Pilih pelanggan"
                  onChange={field.onChange}
                  options={(customers ?? []).map((customer) => ({
                    value: customer._id,
                    label: customer.name,
                    hint: customer.phone || customer.address || undefined,
                  }))}
                  placeholder="Pilih pelanggan"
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

          <FormField label="Qty">
            <input className="w-full rounded-xl border p-2" type="number" step="0.01" placeholder="Contoh: 10" {...register('quantity')} />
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

          <FormField label="Harga Custom per Butir">
            <input className="w-full rounded-xl border p-2" type="number" placeholder="Opsional" {...register('customPricePerButir')} />
          </FormField>
          <FormField label="Diskon">
            <input className="w-full rounded-xl border p-2" type="number" placeholder="Contoh: 0" {...register('discount')} />
          </FormField>
          <FormField label="Jatuh Tempo">
            <input className="w-full rounded-xl border p-2" type="date" {...register('dueDate')} />
          </FormField>
          <FormField label="Catatan">
            <input className="w-full rounded-xl border p-2" placeholder="Opsional" {...register('note')} />
          </FormField>

          <button className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 md:self-end" type="submit">
            Buat Order
          </button>
          {formState.errors.quantity && (
            <p className="text-xs text-rose-600">{formState.errors.quantity.message}</p>
          )}
        </form>
      </SectionCard>

      <SectionCard title="Riwayat Penjualan">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-2">Order ID</th>
                <th className="py-2">Pelanggan</th>
                <th className="py-2">Subtotal</th>
                <th className="py-2">Diskon</th>
                <th className="py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders?.map((order: { _id: string; customerId?: { name?: string }; subtotal: number; discount: number; total: number }) => (
                <tr key={order._id} className="border-t border-slate-100">
                  <td className="py-2 font-semibold">{order._id}</td>
                  <td className="py-2">{order.customerId?.name ?? '-'}</td>
                  <td className="py-2">{formatRupiah(order.subtotal)}</td>
                  <td className="py-2">{formatRupiah(order.discount)}</td>
                  <td className="py-2">{formatRupiah(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageContainer>
  );
};
