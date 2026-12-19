# SolusiJoki.id

Situs resmi **SolusiJoki.id** — layanan pengerjaan tugas akademik (makalah,
resume/ringkasan buku, esai & artikel akademik) yang cepat, rapi, dan bebas
plagiasi.

Tahap saat ini: **struktur folder + HTML** (situs publik & kerangka panel
admin). Integrasi data **Supabase** dan fitur dinamis lainnya menyusul.

---

## 1. Arsitektur (mengikuti pola proyek TPA Al-Hidayah)

```
Repositori GitHub
├─ Situs publik  → Cloudflare Pages proyek 1 (build: scripts/build-public.sh → dist/)
└─ Panel admin   → Cloudflare Pages proyek 2 (build: scripts/build-admin.sh → dist-admin/)
Database          → Supabase (menyusul; sementara data lokal di assets/js/data.js)
```

## 2. Struktur berkas

```
solusi-joki.id/
├─ index.html                      ← halaman utama (semua section)
├─ talents.html                    ← halaman Tim Ahli & Portofolio
├─ payment.html                    ← halaman metode pembayaran
├─ 404.html                        ← halaman tidak ditemukan
├─ robots.txt
├─ src/input.css                   ← sumber Tailwind + CSS khusus situs publik
├─ tailwind.config.js
├─ assets/
│  ├─ css/style.css                ← hasil build Tailwind (npm run build:css)
│  ├─ img/                         ← logo & gambar
│  └─ js/
│     ├─ site.config.js            ← identitas, kontak, pembayaran, mode data
│     ├─ supabase-client.js        ← placeholder URL + anon key Supabase
│     ├─ data.js                   ← data cadangan lokal (layanan, tim, testimoni)
│     ├─ app.js                    ← logika situs publik (tema, kalkulator, form, FAQ)
│     └─ payment.js                ← logika halaman pembayaran
├─ admin/                          ← panel admin (tidak ikut deploy publik)
│  ├─ index.html                   ← redirect ke login.html
│  ├─ login.html
│  ├─ dashboard.html
│  ├─ kelola-pesanan.html
│  ├─ kelola-pembayaran.html
│  ├─ kelola-layanan.html
│  ├─ kelola-tim.html
│  ├─ kelola-portofolio.html
│  ├─ kelola-testimoni.html
│  ├─ pengaturan.html
│  ├─ css/admin.css, css/pages.css
│  └─ js/panel.js
├─ supabase/                       ← placeholder schema.sql & seed.sql (menyusul)
├─ scripts/
│  ├─ build-public.sh              ← build situs publik ke dist/
│  ├─ build-admin.sh               ← build panel admin ke dist-admin/
│  ├─ _headers, _headers-admin, _redirects
├─ tools/dev-server.mjs            ← server lokal + live reload
├─ package.json
└─ .gitignore
```

## 3. Menjalankan di lokal

```bash
npm install
npm run build:css      # bangun assets/css/style.css
npm run live           # http://localhost:8080 (live reload)
```

Atau cukup `npm run serve` lalu buka `http://localhost:8080`.

Panel admin: buka `http://localhost:8080/admin/login.html`
(saat ini masih **mode pratinjau** karena Supabase belum dihubungkan).

## 4. Build Cloudflare Pages

**Proyek 1 — situs publik**
- Build command: `bash scripts/build-public.sh`
- Output directory: `dist`

**Proyek 2 — panel admin**
- Build command: `bash scripts/build-admin.sh`
- Output directory: `dist-admin`
- Env opsional: `PUBLIC_URL=https://solusijoki.id`

## 5. Tahap berikutnya (belum dikerjakan)

1. Buat project Supabase baru khusus SolusiJoki.id.
2. Isi `supabase/schema.sql` + `supabase/seed.sql` (pesanan, layanan, tim,
   portofolio, testimoni, pembayaran, pengaturan, RLS, storage).
3. Isi `SUPABASE_URL` & `SUPABASE_ANON_KEY` di `assets/js/supabase-client.js`.
4. Aktifkan CRUD di `admin/js/panel.js` dan ganti sumber data situs publik
   dari `assets/js/data.js` ke Supabase (`site.config.js` → `sumber.mode`).
5. Tambahkan workflow ping Supabase agar project tidak di-pause.
