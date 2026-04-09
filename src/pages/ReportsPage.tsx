import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../api/endpoints';
import { SectionCard } from '../components/SectionCard';
import { downloadBlob, formatRupiah } from '../lib/format';
import { PageContainer } from './PageContainer';

export const ReportsPage = () => {
  const { data } = useQuery({ queryKey: ['dashboard-summary'], queryFn: reportsApi.summary });

  return (
    <PageContainer title="Laporan" subtitle="Dashboard ringkas dan ekspor CSV untuk kebutuhan operasional">
      <SectionCard title="Ringkasan">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Produk Aktif</p>
            <p className="text-xl font-bold text-slate-900">{data?.totalProdukAktif ?? 0}</p>
          </article>
          <article className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Stok Butir</p>
            <p className="text-xl font-bold text-slate-900">{data?.totalStokButir ?? 0}</p>
          </article>
          <article className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Penjualan Hari Ini</p>
            <p className="text-xl font-bold text-slate-900">{formatRupiah(data?.totalPenjualanHariIni ?? 0)}</p>
          </article>
          <article className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Piutang Overdue</p>
            <p className="text-xl font-bold text-slate-900">{formatRupiah(data?.totalPiutangOverdue ?? 0)}</p>
          </article>
        </div>
      </SectionCard>

      <SectionCard title="Export CSV">
        <div className="grid gap-3 md:grid-cols-3">
          <button
            className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700"
            onClick={async () => downloadBlob(await reportsApi.salesCsv(), 'sales.csv')}
          >
            Download Sales CSV
          </button>
          <button
            className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700"
            onClick={async () => downloadBlob(await reportsApi.inventoryCsv(), 'inventory.csv')}
          >
            Download Inventory CSV
          </button>
          <button
            className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700"
            onClick={async () => downloadBlob(await reportsApi.receivablesCsv(), 'receivables.csv')}
          >
            Download Receivables CSV
          </button>
        </div>
      </SectionCard>
    </PageContainer>
  );
};
