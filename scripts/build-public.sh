#!/usr/bin/env bash
# ============================================================================
# Build folder publik untuk Cloudflare Pages
# ----------------------------------------------------------------------------
# Hasil: ./dist — hanya file yang boleh diakses publik.
# Dikecualikan: admin/, supabase/, scripts/, tools/, node_modules/, dll.
#
# Pakai lokal:
#   bash scripts/build-public.sh
#   python3 -m http.server 8000 --directory dist
#
# Di Cloudflare Pages (proyek "publik"):
#   Build command   : bash scripts/build-public.sh
#   Output directory: dist
#   Env (opsional)  : SITE_URL=https://domain-anda.com
# ============================================================================
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST="$ROOT/dist"

DEFAULT_SITE_URL="https://solusijoki.id"
SITE_URL="${SITE_URL:-$DEFAULT_SITE_URL}"
SITE_URL="${SITE_URL%/}"

echo "==> Membersihkan $DIST"
rm -rf "$DIST"
mkdir -p "$DIST"

ITEMS=(index.html talents.html payment.html 404.html robots.txt assets)

for item in "${ITEMS[@]}"; do
  if [[ ! -e "$ROOT/$item" ]]; then
    echo "!! Wajib ada tapi tidak ditemukan: $item" >&2
    exit 1
  fi
  echo "==> Menyalin $item"
  cp -R "$ROOT/$item" "$DIST/"
done

# Jangan pernah ikut menyalin panel admin / data internal ke folder publik
rm -rf "$DIST/admin" "$DIST/supabase" "$DIST/scripts" "$DIST/tools" "$DIST/node_modules"

# Bersihkan file sementara
find "$DIST" -type f \( -name '*.bak' -o -name '*.bak-*' -o -name '*.orig' -o -name '*.tmp' -o -name '_preview*' \) -delete
find "$DIST" -type d -name '.git' -prune -exec rm -rf {} + 2>/dev/null || true

# Domain berubah? Sesuaikan URL absolut di dist
if [[ "$SITE_URL" != "$DEFAULT_SITE_URL" ]]; then
  echo "==> Menulis ulang URL absolut ke $SITE_URL"
  grep -rlF --binary-files=without-match "$DEFAULT_SITE_URL" "$DIST" 2>/dev/null | while IFS= read -r berkas; do
    sed -i "s|$DEFAULT_SITE_URL|$SITE_URL|g" "$berkas"
  done
fi

# Header keamanan & cache (didukung Cloudflare Pages via _headers)
if [[ -f "$ROOT/scripts/_headers" ]]; then
  cp "$ROOT/scripts/_headers" "$DIST/_headers"
fi

# Pengalihan URL lama (didukung Cloudflare Pages via _redirects)
if [[ -f "$ROOT/scripts/_redirects" ]]; then
  cp "$ROOT/scripts/_redirects" "$DIST/_redirects"
fi

echo
echo "==> Selesai. Ukuran hasil:"
du -sh "$DIST"
echo "==> Jumlah file: $(find "$DIST" -type f | wc -l)"
