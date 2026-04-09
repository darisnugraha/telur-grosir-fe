import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ReportsPage } from './ReportsPage';

vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual<typeof import('@tanstack/react-query')>('@tanstack/react-query');
  return {
    ...actual,
    useQuery: () => ({
      data: {
        totalProdukAktif: 12,
        totalStokButir: 3600,
        totalPenjualanHariIni: 2500000,
        totalPiutangOverdue: 500000,
      },
    }),
  };
});

describe('ReportsPage', () => {
  it('menampilkan summary dan tombol export csv', () => {
    render(<ReportsPage />);

    expect(screen.getByText('Produk Aktif')).toBeInTheDocument();
    expect(screen.getByText('Download Sales CSV')).toBeInTheDocument();
    expect(screen.getByText('Download Inventory CSV')).toBeInTheDocument();
    expect(screen.getByText('Download Receivables CSV')).toBeInTheDocument();
  });
});
