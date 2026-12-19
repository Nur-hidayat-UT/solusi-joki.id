/* ==========================================================================
   KONFIGURASI WEBSITE — ubah data di file ini saja.
   Setelah mengubah, tidak perlu build ulang. Cukup simpan & refresh.
   ========================================================================== */

window.SITE = {
  /* --- Identitas ------------------------------------------------------- */
  nama: "SolusiJoki.id",
  namaPendek: "SolusiJoki",
  versi: "1.0.0",
  url: "https://solusijoki.id/",
  jenis: "Jasa Pengerjaan Tugas Akademik",
  tagline:
    "Solusi tugas kuliah cepat, tepat waktu, dan bebas plagiasi dengan standar kualitas tinggi serta kerahasiaan terjamin.",

  /* --- Kontak ---------------------------------------------------------- */
  wa: {
    tampil: "0831-5314-5931",
    internasional: "6283153145931",
  },
  email: "support@solusijoki.id",
  emailOrder: "nurhidayatbswdayataka23.2@gmail.com",
  jamLayanan: "24/7 (respon cepat via WhatsApp)",

  /* --- Pembayaran (cadangan lokal, nanti bisa dikelola dari admin) ------ */
  pembayaran: {
    dana: {
      label: "Dana",
      keterangan: "E-Wallet Terpercaya",
      nomor: "083153145931",
    },
    bri: {
      label: "Bank BRI",
      keterangan: "Transfer Bank Terpercaya",
      nomor: "4782456127945",
      atasNama: "PT SolusiJoki Indonesia",
    },
  },

  /* --- Sumber data -----------------------------------------------------
     "lokal"    = memakai data cadangan di assets/js/data.js (tahap awal).
     "supabase" = membaca dari Supabase setelah project & kredensial diisi.
  ---------------------------------------------------------------------- */
  sumber: {
    mode: "lokal",
  },
};
