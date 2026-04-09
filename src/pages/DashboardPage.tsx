import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../api/endpoints';
import { formatRupiah } from '../lib/format';
import { PageContainer } from './PageContainer';

export const DashboardPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: reportsApi.summary,
  });

  const cards = [
    { label: 'Produk Aktif', value: data?.totalProdukAktif ?? 0 },
    { label: 'Total Stok (Butir)', value: data?.totalStokButir ?? 0 },
    { label: 'Penjualan Hari Ini', value: formatRupiah(data?.totalPenjualanHariIni ?? 0) },
    { label: 'Piutang Overdue', value: formatRupiah(data?.totalPiutangOverdue ?? 0) },
  ];

  return (
    <PageContainer title="Dashboard" subtitle="Ringkasan operasional harian telur grosir">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{isLoading ? '...' : card.value}</p>
          </article>
        ))}
      </div>
    </PageContainer>
  );
};
