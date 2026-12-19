#!/usr/bin/env bash
# ============================================================================
# Build panel admin untuk proyek Cloudflare Pages TERPISAH
# ----------------------------------------------------------------------------
# Hasil: ./dist-admin — hanya panel admin + berkas pendukungnya.
# Situs publik dibangun oleh scripts/build-public.sh (tanpa folder admin/).
#
# Pakai lokal:
#   bash scripts/build-admin.sh
#   python3 -m http.server 8090 --directory dist-admin
#   → http://localhost:8090/admin/login.html
#
# Di Cloudflare Pages (proyek kedua, "admin"):
#   Build command   : bash scripts/build-admin.sh
#   Output directory: dist-admin
#   Env (opsional)  : PUBLIC_URL=https://solusijoki.id
# ============================================================================
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST="$ROOT/dist-admin"

PUBLIC_URL="${PUBLIC_URL:-https://solusijoki.id}"
PUBLIC_URL="${PUBLIC_URL%/}"

echo "==> Membersihkan $DIST"
rm -rf "$DIST"
mkdir -p "$DIST"

echo "==> Menyalin panel admin"
cp -R "$ROOT/admin" "$DIST/admin"

echo "==> Menyalin berkas pendukung (js & gambar)"
mkdir -p "$DIST/assets/js"
cp "$ROOT/assets/js/supabase-client.js" "$ROOT/assets/js/site.config.js" "$ROOT/assets/js/data.js" "$DIST/assets/js/"
cp -R "$ROOT/assets/img" "$DIST/assets/img"

echo "==> Mengarahkan tautan ke situs publik: $PUBLIC_URL"
grep -rlF --binary-files=without-match '../index.html' "$DIST/admin" 2>/dev/null | while IFS= read -r berkas; do
  sed -i "s|\.\./index\.html|$PUBLIC_URL/|g" "$berkas"
done

echo "==> Membuat halaman depan admin"
cat > "$DIST/index.html" <<HTML
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <meta http-equiv="refresh" content="0; url=admin/login.html">
  <title>Panel Admin SolusiJoki.id</title>
</head>
<body>
  <p>Mengalihkan ke <a href="admin/login.html">halaman masuk panel admin</a>…</p>
</body>
</html>
HTML

echo "==> Membuat halaman 404 admin"
cat > "$DIST/404.html" <<'HTML'
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Halaman tidak ditemukan — Panel Admin SolusiJoki.id</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center;
           font-family: system-ui, sans-serif; background: #F8FAFC; color: #0A192F; }
    main { text-align: center; padding: 32px; }
    h1 { font-size: 22px; margin: 0 0 8px; }
    p { color: #64748B; margin: 0 0 20px; }
    a { display: inline-block; padding: 10px 18px; border-radius: 10px;
        background: #10B981; color: #fff; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <h1>Halaman tidak ditemukan</h1>
    <p>Alamat ini bukan bagian dari panel admin.</p>
    <a href="/admin/login.html">Masuk panel admin</a>
  </main>
</body>
</html>
HTML

echo "==> Menulis _headers & robots.txt"
cp "$ROOT/scripts/_headers-admin" "$DIST/_headers"
cat > "$DIST/robots.txt" <<'TXT'
# Panel admin: jangan diindeks mesin pencari.
User-agent: *
Disallow: /
TXT

# Bersihkan berkas yang tidak boleh ikut (backup / pratinjau sementara)
find "$DIST" -type f \( -name '*.bak' -o -name '*.bak-*' -o -name '*.orig' \
  -o -name '*.tmp' -o -name '_preview*' \) -delete

echo "==> Selesai: $DIST"
du -sh "$DIST"
