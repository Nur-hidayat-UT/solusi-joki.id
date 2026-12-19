/* ==========================================================================
   DATA CADANGAN LOKAL — SolusiJoki.id
   --------------------------------------------------------------------------
   Dipakai sementara sebelum Supabase dihubungkan (lihat assets/js/supabase-client.js).
   Struktur di sini mengikuti rencana tabel Supabase agar mudah dipindahkan.
   ========================================================================== */

window.DATA_LOKAL = {
  layanan: [
    {
      slug: "makalah",
      nama: "Pembuatan Makalah",
      ikon: "description",
      deskripsi:
        "Makalah lengkap dengan cover, bab pembahasan mendalam, format sistematika rapi, serta daftar pustaka relevan.",
    },
    {
      slug: "resume",
      nama: "Resume & Ringkasan Buku",
      ikon: "book",
      deskripsi:
        "Penyusunan resume, review, atau ringkasan buku secara komprehensif, menangkap inti gagasan utama per bab.",
    },
    {
      slug: "esai",
      nama: "Esai & Artikel Akademik",
      ikon: "edit_note",
      deskripsi:
        "Penulisan esai argumen, opini terstruktur, opini ilmiah, hingga artikel populer dengan analisis kritis yang tajam.",
    },
  ],

  talent: {
    "talent-1": {
      name: "Nur Hidayat",
      badge: "IT & Desain Grafis",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      projects: [
        "💻 Pengembangan Website Profil Perusahaan menggunakan Vibe Coding dengan AI (Tailwind CSS + JavaScript)",
        "📊 Pembuatan Laporan Keuangan dan Presentasi Interaktif dengan Microsoft Excel & PowerPoint",
        "🎨 Desain Brosur Promosi dan Konten Media Sosial menggunakan Canva dan GIMP (Mendapat Respons Positif)",
        "📝 Penyusunan Dokumentasi Teknis dan Modul Pelatihan Office untuk Karyawan Baru",
      ],
    },
    "talent-2": {
      name: "Fatimah",
      badge: "Administrasi & Desain",
      avatar:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
      projects: [
        "📄 Penyusunan Laporan Tahunan Perusahaan Lengkap dengan Grafik dan Tabel menggunakan Microsoft Word & Excel",
        "🎨 Desain Slide Presentasi dan Infografis Visual untuk Seminar Pendidikan Nasional",
        "📊 Pembuatan Database Sederhana dan Analisis Data Menggunakan Microsoft Excel (VLOOKUP, Pivot Table)",
        "📑 Penulisan Proposal dan Notulen Rapat Profesional dengan Format Standar Perusahaan",
      ],
    },
    "talent-3": {
      name: "Yani",
      badge: "Desain Canva",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
      projects: [
        "🎨 Desain Konten Instagram Feed & Story untuk Brand Fashion Lokal menggunakan Canva (Meningkatkan Engagement 40%)",
        "📊 Pembuatan Infografis Laporan Data Penjualan dan Presentasi Visual yang Menarik",
        "🖼️ Desain Brosur, Flyer, dan Poster Event Kampus dengan Canva (Mendapat Juara 1 Lomba Desain)",
        "📁 Pembuatan Template Presentasi dan Dokumen Branding Perusahaan menggunakan Canva",
      ],
    },
  },

  testimoni: [
    {
      nama: "Rina S.",
      asal: "Mahasiswa UNPAD",
      inisial: "RS",
      rating: 5,
      isi: "Pengerjaannya sangat rapi, daftar pustaka valid dan akurat. Dosen memberi nilai A untuk tugas akhir semester saya. Terima kasih SolusiJoki!",
    },
    {
      nama: "Andi W.",
      asal: "Mahasiswa UI",
      inisial: "AW",
      rating: 5,
      isi: "Keren banget, pengerjaan resume bukunya rapi dan selesai sebelum deadline. Buku tebal diringkas dengan bahasa baku formal yang terstruktur.",
    },
    {
      nama: "Maya P.",
      asal: "Mahasiswa UGM",
      inisial: "MP",
      rating: 5,
      isi: "Sudah langganan di sini untuk pembuatan esai ilmiah. Hasil analisisnya tajam, format kutipan APA-nya rapi. Sangat profesional!",
    },
  ],
};

window.TALENT_DATA = window.DATA_LOKAL.talent;
