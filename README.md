# Telur Grosir Frontend (React + Vite + Tailwind)

Frontend aplikasi manajemen stok telur grosir berbasis `React + Vite + Tailwind CSS`.

## Fitur MVP
- Login dan route guard berbasis role
- Request signature otomatis (`timestamp` + `signature`) untuk semua API call
- Halaman:
  - Dashboard
  - Produk
  - Supplier
  - Pelanggan
  - Stok Masuk
  - Stok Keluar
  - Stock Opname
  - Penjualan
  - Invoice/Piutang
  - Laporan (export CSV)
- Integrasi API NestJS
- Form dengan `React Hook Form + Zod`

## Menjalankan Project

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Aplikasi berjalan di `http://localhost:5173`.

Variable signature:
- `VITE_APP_KEY`
- `VITE_APP_SECRETKEY`

## Build & Test

```bash
pnpm build
pnpm test
```
