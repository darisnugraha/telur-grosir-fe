import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ProtectedRoute } from './ProtectedRoute';

let mockedUser: { role: 'ADMIN' | 'GUDANG' | 'KASIR_SALES' } | null = null;

vi.mock('../auth/AuthContext', () => ({
  useAuth: () => ({
    user: mockedUser,
  }),
}));

describe('ProtectedRoute', () => {
  it('redirect ke login jika belum auth', () => {
    mockedUser = null;

    render(
      <MemoryRouter initialEntries={['/private']}>
        <Routes>
          <Route
            path="/private"
            element={
              <ProtectedRoute>
                <div>Private Page</div>
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });

  it('block role yang tidak diizinkan', () => {
    mockedUser = { role: 'GUDANG' };

    render(
      <MemoryRouter initialEntries={['/private']}>
        <Routes>
          <Route
            path="/private"
            element={
              <ProtectedRoute roles={['ADMIN']}>
                <div>Admin Page</div>
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<div>Dashboard</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });
});
