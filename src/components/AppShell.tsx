import {
  Archive,
  ChartColumn,
  CircleDollarSign,
  Egg,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingCart,
  Store,
  Truck,
  Users,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'Produk', icon: Egg },
  { to: '/price-tiers', label: 'Tier Harga', icon: CircleDollarSign },
  { to: '/suppliers', label: 'Supplier', icon: Truck },
  { to: '/customers', label: 'Pelanggan', icon: Users },
  { to: '/inventory/inbound', label: 'Stok Masuk', icon: Package },
  { to: '/inventory/outbound', label: 'Stok Keluar', icon: Archive },
  { to: '/inventory/opname', label: 'Stock Opname', icon: Store },
  { to: '/sales', label: 'Penjualan', icon: ShoppingCart },
  { to: '/invoices', label: 'Invoice/Piutang', icon: CircleDollarSign },
  { to: '/reports', label: 'Laporan', icon: ChartColumn },
];

export const AppShell = ({ children }: { children: React.ReactNode }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-dvh px-4 py-4 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[250px_1fr]">
        <aside className="rounded-3xl border border-brand-100 bg-gradient-to-b from-brand-50 to-white p-4 shadow-sm">
          <div className="mb-4 rounded-2xl bg-brand-600 p-4 text-white">
            <p className="text-xs uppercase tracking-wide text-brand-100">Telur Grosir</p>
            <p className="text-xl font-bold">Stock Manager</p>
            <p className="mt-2 text-sm text-brand-100">{user?.name}</p>
            <p className="text-xs font-semibold text-brand-200">Role: {user?.role}</p>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                      isActive ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-brand-100'
                    }`
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <button
            onClick={() => void logout()}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <LogOut size={14} /> Keluar
          </button>
        </aside>

        <main className="space-y-4">{children}</main>
      </div>
    </div>
  );
};
