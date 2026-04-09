import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { invoicesApi } from '../api/endpoints';
import { FormField } from '../components/FormField';
import { SearchableSelect } from '../components/SearchableSelect';
import { SectionCard } from '../components/SectionCard';
import { StatusBadge } from '../components/StatusBadge';
import { formatDateTime, formatRupiah } from '../lib/format';
import { PageContainer } from './PageContainer';

const statusOptions = [
  { value: '', label: 'Semua status' },
  { value: 'DRAFT', label: 'Draft' },
  { value: 'ISSUED', label: 'Issued' },
  { value: 'PARTIAL', label: 'Partial' },
  { value: 'PAID', label: 'Paid' },
  { value: 'OVERDUE', label: 'Overdue' },
];

export const InvoicesPage = () => {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState('');
  const { data } = useQuery({
    queryKey: ['invoices', status],
    queryFn: () => invoicesApi.list(status || undefined),
  });

  const issueMutation = useMutation({
    mutationFn: ({ id }: { id: string }) => invoicesApi.issue(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['invoices'] }),
  });

  const payMutation = useMutation({
    mutationFn: ({ id }: { id: string }) =>
      invoicesApi.pay(id, {
        amount: 100000,
        note: 'Pembayaran manual default',
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['invoices'] }),
  });

  return (
    <PageContainer title="Invoice & Piutang" subtitle="Pantau status invoice tempo dan pencatatan pembayaran">
      <SectionCard title="Filter Status">
        <FormField className="max-w-xs" label="Status Invoice">
          <SearchableSelect
            ariaLabel="Filter status invoice"
            onChange={setStatus}
            options={statusOptions}
            placeholder="Pilih status"
            value={status}
          />
        </FormField>
      </SectionCard>

      <SectionCard title="Daftar Invoice">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-2">Kode</th>
                <th className="py-2">Pelanggan</th>
                <th className="py-2">Total</th>
                <th className="py-2">Sisa</th>
                <th className="py-2">Jatuh Tempo</th>
                <th className="py-2">Status</th>
                <th className="py-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((invoice) => (
                <tr key={invoice._id} className="border-t border-slate-100">
                  <td className="py-2 font-semibold">{invoice.code}</td>
                  <td className="py-2">{typeof invoice.customerId === 'string' ? invoice.customerId : invoice.customerId.name}</td>
                  <td className="py-2">{formatRupiah(invoice.totalAmount)}</td>
                  <td className="py-2">{formatRupiah(invoice.balanceAmount)}</td>
                  <td className="py-2">{formatDateTime(invoice.dueDate)}</td>
                  <td className="py-2"><StatusBadge status={invoice.status} /></td>
                  <td className="py-2">
                    <div className="flex gap-2">
                      <button
                        className="rounded-lg bg-blue-600 px-2 py-1 text-xs font-semibold text-white"
                        onClick={() => issueMutation.mutate({ id: invoice._id })}
                      >
                        Issue
                      </button>
                      <button
                        className="rounded-lg bg-emerald-600 px-2 py-1 text-xs font-semibold text-white"
                        onClick={() => payMutation.mutate({ id: invoice._id })}
                      >
                        Bayar 100rb
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageContainer>
  );
};
