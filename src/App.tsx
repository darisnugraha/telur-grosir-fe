import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth/AuthContext';
import { AppShell } from './components/AppShell';
import { ProtectedRoute } from './components/ProtectedRoute';
import { CustomersPage } from './pages/CustomersPage';
import { DashboardPage } from './pages/DashboardPage';
import { InventoryInboundPage } from './pages/InventoryInboundPage';
import { InventoryOpnamePage } from './pages/InventoryOpnamePage';
import { InventoryOutboundPage } from './pages/InventoryOutboundPage';
import { InvoicesPage } from './pages/InvoicesPage';
import { LoginPage } from './pages/LoginPage';
import { PriceTiersPage } from './pages/PriceTiersPage';
import { ProductsPage } from './pages/ProductsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SalesPage } from './pages/SalesPage';
import { SuppliersPage } from './pages/SuppliersPage';

const PrivateLayout = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <AppShell>{children}</AppShell>;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <PrivateLayout>
              <DashboardPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/products"
        element={
          <ProtectedRoute>
            <PrivateLayout>
              <ProductsPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/suppliers"
        element={
          <ProtectedRoute>
            <PrivateLayout>
              <SuppliersPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customers"
        element={
          <ProtectedRoute>
            <PrivateLayout>
              <CustomersPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/price-tiers"
        element={
          <ProtectedRoute roles={['ADMIN', 'KASIR_SALES']}>
            <PrivateLayout>
              <PriceTiersPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/inventory/inbound"
        element={
          <ProtectedRoute roles={['ADMIN', 'GUDANG']}>
            <PrivateLayout>
              <InventoryInboundPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/inventory/outbound"
        element={
          <ProtectedRoute roles={['ADMIN', 'GUDANG', 'KASIR_SALES']}>
            <PrivateLayout>
              <InventoryOutboundPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/inventory/opname"
        element={
          <ProtectedRoute roles={['ADMIN', 'GUDANG']}>
            <PrivateLayout>
              <InventoryOpnamePage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/sales"
        element={
          <ProtectedRoute roles={['ADMIN', 'KASIR_SALES']}>
            <PrivateLayout>
              <SalesPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/invoices"
        element={
          <ProtectedRoute roles={['ADMIN', 'KASIR_SALES']}>
            <PrivateLayout>
              <InvoicesPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <PrivateLayout>
              <ReportsPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
