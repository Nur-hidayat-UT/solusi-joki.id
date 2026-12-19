// Konfigurasi Harga disamakan 100% dengan objek CONFIG di app.js
    const CONFIG_PRICE = {
      basePricePerPage: { 'makalah': 6000, 'resume': 5000, 'esai': 7000, 'lainnya': 9000 },
      levelMultiplier: { 'sma': 0.85, 's1': 1.0, 's2': 1.25 },
      deadlineMultiplier: { 'standard': 1.0, 'express': 1.15, 'kilat': 1.35 }
    };

    // Mendapatkan data pesanan dari sessionStorage yang dikirim oleh app.js
    function loadOrderData() {
      const orderDataStr = sessionStorage.getItem('orderData');
      if (!orderDataStr) {
        alert('Data pemesanan tidak ditemukan. Kembali ke form pemesanan.');
        window.location.href = 'index.html';
        return null;
      }

      try {
        return JSON.parse(orderDataStr);
      } catch (e) {
        console.error('Error parsing order data:', e);
        window.location.href = 'index.html';
        return null;
      }
    }

    let orderData = loadOrderData();
    let selectedTiming = 'now';
    let selectedMethod = null;

    // Pemilihan Timing Pembayaran (Bayar Sekarang / Nanti)
    function selectPaymentTiming(timing) {
      selectedTiming = timing;
      const buttons = document.querySelectorAll('.payment-timing-btn');
      const infoTitle = document.getElementById('info-title');
      const infoDesc = document.getElementById('info-desc');

      buttons.forEach(btn => {
        if (btn.dataset.timing === timing) {
          btn.classList.remove('border-slate-300', 'dark:border-slate-600', 'text-trust-navy', 'dark:text-paper-white', 'hover:border-success-emerald');
          btn.classList.add('border-success-emerald', 'bg-success-emerald', 'text-white', 'shadow-lg');
        } else {
          btn.classList.remove('border-success-emerald', 'bg-success-emerald', 'text-white', 'shadow-lg');
          btn.classList.add('border-slate-300', 'dark:border-slate-600', 'text-trust-navy', 'dark:text-paper-white', 'hover:border-success-emerald');
        }
      });

      if (timing === 'now') {
        infoTitle.textContent = '⚡ Pembayaran Langsung';
        infoDesc.textContent = 'Lakukan pembayaran segera untuk mempercepat proses pengerjaan tugas Anda. Kami akan langsung memulai setelah konfirmasi pembayaran.';
      } else {
        infoTitle.textContent = '📅 Pembayaran Nanti';
        infoDesc.textContent = 'Anda dapat menunda pembayaran hingga tugas selesai. Hubungi admin untuk mengatur jadwal pembayaran yang sesuai.';
      }

      updateSummary();
      localStorage.setItem('paymentTiming', timing);
    }

    // Pemilihan Metode Pembayaran (Dana / BRI)
    function selectPaymentMethod(method) {
      selectedMethod = method;
      const cards = document.querySelectorAll('.payment-method-card');

      cards.forEach(card => {
        if (card.dataset.method === method) {
          card.querySelector('div').classList.add('border-success-emerald', 'bg-success-emerald/5');
          card.querySelector('div').classList.remove('border-slate-200', 'dark:border-slate-700/60');
        } else {
          card.querySelector('div').classList.remove('border-success-emerald', 'bg-success-emerald/5');
          card.querySelector('div').classList.add('border-slate-200', 'dark:border-slate-700/60');
        }
      });

      updateSummary();
      localStorage.setItem('paymentMethod', method);
    }

    // Fungsi Hitung Estimasi Harga Berdasarkan Sinkronisasi Data index.html
    function calculateEstimatedPrice() {
      if (!orderData) return 0;

      const pages = parseInt(orderData.pages, 10) || 1;

      // Normalisasi teks Layanan dari Form index.html (Contoh: "Resume Buku" -> "resume")
      const rawService = (orderData.service || '').toLowerCase();
      let serviceKey = 'lainnya';
      if (rawService.includes('makalah')) serviceKey = 'makalah';
      if (rawService.includes('resume')) serviceKey = 'resume';
      if (rawService.includes('esai')) serviceKey = 'esai';

      // Normalisasi teks Jenjang Pendidikan dari Form index.html (Contoh: "SMA / Sederajat" -> "sma")
      const rawLevel = (orderData.level || '').toLowerCase();
      let levelKey = 's1';
      if (rawLevel.includes('sma')) levelKey = 'sma';
      if (rawLevel.includes('s2')) levelKey = 's2';

      // Penentuan Kategori Deadline
      let deadlineKey = 'standard';
      if (orderData.rawDeadline) {
         const today = new Date();
         today.setHours(0, 0, 0, 0); 
         const deadlineDate = new Date(orderData.rawDeadline);
         const diffTime = deadlineDate - today;
         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
         
         if (diffDays <= 1) deadlineKey = 'kilat';
         else if (diffDays <= 4) deadlineKey = 'express';
         else deadlineKey = 'standard';
      }

      // Ambil konstanta harga dasar dan pengali sesuai konfigurasi
      const basePrice = CONFIG_PRICE.basePricePerPage[serviceKey] || 9000;
      const levelMultiplier = CONFIG_PRICE.levelMultiplier[levelKey] || 1.0;
      const deadlineMultiplier = CONFIG_PRICE.deadlineMultiplier[deadlineKey] || 1.0;

      // Rumus Kalkulasi: Harga Dasar * Pengali Jenjang * Pengali Deadline * Jumlah Halaman
      return Math.round(basePrice * levelMultiplier * deadlineMultiplier * pages);
    }

    // Memperbarui Komponen Tampilan Ringkasan di Samping Layar
    function updateSummary() {
      if (!orderData) return;

      document.getElementById('summary-name').textContent = orderData.name;
      document.getElementById('summary-service').textContent = orderData.service;
      document.getElementById('summary-pages').textContent = orderData.pages + ' Hal';
      document.getElementById('summary-deadline').textContent = orderData.formattedDeadline;

      // Update teks status timing
      const timingText = selectedTiming === 'now' ? '✓ Bayar Sekarang' : '✓ Bayar Nanti';
      document.getElementById('timing-text').textContent = timingText;
      document.getElementById('timing-check').style.opacity = '1';

      // Update teks status metode pembayaran
      if (selectedMethod) {
        const methodText = selectedMethod === 'dana' ? '✓ Dana' : '✓ Bank BRI';
        document.getElementById('method-text').textContent = methodText;
        document.getElementById('method-check').style.opacity = '1';
      } else {
        document.getElementById('method-text').textContent = 'Metode: Pilih terlebih dahulu';
        document.getElementById('method-check').style.opacity = '0';
      }

      // Menampilkan hasil kalkulasi harga yang sudah sinkron
      const finalPrice = calculateEstimatedPrice();
      document.getElementById('summary-price').textContent = 'Rp ' + finalPrice.toLocaleString('id-ID');

      // Mengaktifkan tombol konfirmasi jika metode bayar sudah dipilih
      const confirmBtn = document.getElementById('confirm-btn');
      confirmBtn.disabled = !selectedMethod;
    }

    // Fungsi Mengirim Rekap Nota via WhatsApp Link API
    function confirmOrder() {
      if (!selectedMethod) {
        alert('Silakan pilih metode pembayaran terlebih dahulu!');
        return;
      }

      const estimatedPrice = calculateEstimatedPrice();
      const estimatedPriceFormatted = 'Rp ' + estimatedPrice.toLocaleString('id-ID');

      const orderSummary = `Halo SolusiJoki.id, saya ingin melanjutkan pembayaran pesanan berikut:

═══════════════════════════════════════
📋 *RINGKASAN PESANAN*
═══════════════════════════════════════

👤 *Nama:* ${orderData.name}
📚 *Layanan:* ${orderData.service}
📄 *Jumlah Halaman:* ${orderData.pages} halaman
🎓 *Level Pendidikan:* ${orderData.level}
📅 *Deadline:* ${orderData.formattedDeadline}
⏰ *Timing Pembayaran:* ${selectedTiming === 'now' ? 'Bayar Sekarang' : 'Bayar Nanti'}

═══════════════════════════════════════
💳 *METODE PEMBAYARAN*
═══════════════════════════════════════

${selectedMethod === 'dana' ? '💰 *Dana (E-Wallet)*\n📱 Nomor: 083153145931' : '🏦 *Bank BRI*\n🔢 Rekening: 4782456127945\n👤 Atas Nama: PT SolusiJoki Indonesia'}

═══════════════════════════════════════
💰 *TOTAL BIAYA*
═══════════════════════════════════════

💵 Total Estimasi: ${estimatedPriceFormatted}
📝 *Catatan: Harga final disesuaikan dengan detail kompleksitas tugas.

═══════════════════════════════════════
📝 *DETAIL TUGAS*
═══════════════════════════════════════

${orderData.details || '(Akan dijelaskan lebih mendalam pada chat)'}

═══════════════════════════════════════

Mohon konfirmasi pesanan dan instruksi kelanjutan pembayaran saya. Terima kasih!`;

      const whatsappLink = `https://wa.me/6283153145931?text=${encodeURIComponent(orderSummary)}`;
      window.open(whatsappLink, '_blank');
    }

    // Fungsi Salin Clipboard Nomor Rekening/E-wallet
    function copyToClipboard(evt, elementId) {
      const element = document.getElementById(elementId);
      if (!element) return;

      const text = element.value;
      const button = evt.currentTarget;

      navigator.clipboard.writeText(text).then(() => {
        const originalHTML = button.innerHTML;
        button.innerHTML = '<span class="material-symbols-outlined text-[18px]">check</span>';
        button.classList.add('bg-green-600');

        setTimeout(() => {
          button.innerHTML = originalHTML;
          button.classList.remove('bg-green-600');
        }, 2000);
      }).catch(err => {
        alert('Gagal menyalin: ' + err);
      });
    }

    // Kontrol Dark Mode Switcher sudah ditangani oleh app.js setelah navbar di-load

    // Jalankan inisialisasi default saat halaman termuat penuh
    window.addEventListener('DOMContentLoaded', () => {
      selectPaymentTiming('now');
    });
