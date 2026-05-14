# KAIA B2B Next.js + Supabase CMS

## Install
```bash
npm install
npm run dev
```

## Supabase setup
1. Buat project di Supabase.
2. Copy `.env.example` menjadi `.env.local`.
3. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dari Project Settings → API.
4. Buka Supabase → SQL Editor → jalankan isi file `supabase/schema.sql`.
5. Buka Authentication → Users → Add user, buat email dan password admin.
6. Buka CMS di `http://localhost:3000/cms`.

CMS akan login ke Supabase Auth dan menyimpan konten di tabel `site_content`.
