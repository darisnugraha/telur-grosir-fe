import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Navigate, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useAuth } from '../auth/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Minimal 6 karakter'),
});

type LoginForm = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@telur.local',
      password: 'admin12345',
    },
  });

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-brand-100 bg-white p-8 shadow-lg">
        <p className="text-xs uppercase tracking-wide text-brand-600">Telur Grosir</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Masuk Sistem</h1>
        <p className="mt-1 text-sm text-slate-500">Manajemen stok, penjualan, dan piutang.</p>

        <form
          className="mt-6 space-y-4"
          onSubmit={handleSubmit(async (values) => {
            setError(null);
            try {
              await login(values.email, values.password);
              navigate('/');
            } catch {
              setError('Login gagal. Cek email/password.');
            }
          })}
        >
          <label className="block text-sm font-semibold text-slate-700">
            Email
            <input
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none ring-brand-200 focus:ring"
              {...register('email')}
            />
            {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Password
            <input
              type="password"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none ring-brand-200 focus:ring"
              {...register('password')}
            />
            {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>}
          </label>

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <button
            disabled={isSubmitting}
            className="w-full rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
            type="submit"
          >
            {isSubmitting ? 'Memproses...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};
