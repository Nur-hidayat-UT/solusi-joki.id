/* ==========================================================================
   Panel Admin — SolusiJoki.id
   --------------------------------------------------------------------------
   Tahap awal: kerangka halaman (sidebar, topbar, login) + mode pratinjau.
   Integrasi data Supabase (CRUD) akan ditambahkan pada tahap berikutnya.

   Halaman admin memanggil:
     Panel.boot('dashboard', fungsiInisialisasi)
     Panel.kelola('pesanan')
   ========================================================================== */
(function () {
  "use strict";

  var BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  /* ======================================================================
     Helper dasar
     ====================================================================== */
  function $(id) {
    return document.getElementById(id);
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function formatTanggal(value) {
    if (!value) return "—";
    var d = new Date(String(value).length === 10 ? value + "T00:00:00" : value);
    if (isNaN(d.getTime())) return String(value);
    return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear();
  }

  function toast(message, type) {
    var root = $("toastRoot");
    if (!root) return;
    var el = document.createElement("div");
    el.className = "toast" + (type === "error" ? " is-error" : type === "info" ? " is-info" : "");
    el.innerHTML =
      '<i class="ph ' +
      (type === "error" ? "ph-warning-circle" : "ph-check-circle") +
      '" aria-hidden="true"></i><span>' +
      esc(message) +
      "</span>";
    root.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 3200);
  }

  /* ======================================================================
     Supabase (placeholder — belum dikonfigurasi pada tahap ini)
     ====================================================================== */
  function getLib() {
    return window.solusiSupabase || window.SolusiSupabase || null;
  }

  function isConfigured() {
    var lib = getLib();
    return !!(lib && typeof lib.isConfigured === "function" && lib.isConfigured());
  }

  function getSupabase() {
    var lib = getLib();
    if (!lib || typeof lib.getClient !== "function") {
      return Promise.reject(new Error("Klien Supabase belum tersedia."));
    }
    return lib.getClient();
  }

  function getSession() {
    if (!isConfigured()) return Promise.resolve(null);
    return getSupabase()
      .then(function (sb) {
        return sb.auth.getSession();
      })
      .then(function (res) {
        if (res.error) throw res.error;
        return res.data.session;
      });
  }

  function requireAuth() {
    if (!isConfigured()) {
      return Promise.resolve({ preview: true, email: "Mode pratinjau" });
    }
    return getSession().then(function (session) {
      if (!session) {
        location.replace("login.html");
        return new Promise(function () {});
      }
      return session;
    });
  }

  function redirectIfLoggedIn() {
    if (!isConfigured()) return Promise.resolve();
    return getSession()
      .then(function (session) {
        if (session) location.replace("dashboard.html");
      })
      .catch(function () {
        /* abaikan */
      });
  }

  function login(email, password) {
    if (!isConfigured()) {
      return Promise.reject(
        new Error(
          "Panel admin belum terhubung ke Supabase. Isi SUPABASE_URL dan SUPABASE_ANON_KEY di assets/js/supabase-client.js."
        )
      );
    }
    return getSupabase()
      .then(function (sb) {
        return sb.auth.signInWithPassword({ email: email, password: password });
      })
      .then(function (res) {
        if (res.error) throw res.error;
        return res.data.session;
      });
  }

  function logout() {
    if (!isConfigured()) {
      location.replace("login.html");
      return Promise.resolve();
    }
    return getSupabase()
      .then(function (sb) {
        return sb.auth.signOut();
      })
      .finally(function () {
        location.replace("login.html");
      });
  }

  /* ======================================================================
     Navigasi & kerangka halaman
     ====================================================================== */
  var NAV = [
    { key: "dashboard", href: "dashboard.html", icon: "ph-squares-four", label: "Dashboard" },
    { group: "Transaksi" },
    { key: "pesanan", href: "kelola-pesanan.html", icon: "ph-clipboard-text", label: "Pesanan" },
    { key: "pembayaran", href: "kelola-pembayaran.html", icon: "ph-credit-card", label: "Pembayaran" },
    { group: "Konten" },
    { key: "layanan", href: "kelola-layanan.html", icon: "ph-briefcase", label: "Layanan" },
    { key: "tim", href: "kelola-tim.html", icon: "ph-users-three", label: "Tim Joki" },
    { key: "portofolio", href: "kelola-portofolio.html", icon: "ph-briefcase-metal", label: "Portofolio" },
    { key: "testimoni", href: "kelola-testimoni.html", icon: "ph-star", label: "Testimoni" },
    { group: "Sistem" },
    { key: "pengaturan", href: "pengaturan.html", icon: "ph-gear-six", label: "Pengaturan" },
  ];

  var PAGE_INFO = {
    dashboard: {
      title: "Dashboard",
      desc: "Ringkasan aktivitas SolusiJoki.id.",
    },
    pesanan: {
      title: "Kelola Pesanan",
      desc: "Pantau dan kelola pesanan yang masuk dari formulir pemesanan situs publik.",
      addLabel: "Tambah Pesanan",
    },
    pembayaran: {
      title: "Kelola Pembayaran",
      desc: "Atur metode pembayaran (DANA, Bank BRI, dan lainnya) yang tampil di halaman pembayaran.",
      addLabel: "Tambah Metode",
    },
    layanan: {
      title: "Kelola Layanan",
      desc: "Atur daftar layanan akademik yang tampil di halaman utama.",
      addLabel: "Tambah Layanan",
    },
    tim: {
      title: "Kelola Tim Joki",
      desc: "Atur profil penulis/tim ahli yang tampil di halaman Tim Joki.",
      addLabel: "Tambah Tim",
    },
    portofolio: {
      title: "Kelola Portofolio",
      desc: "Kelola riwayat pekerjaan dan proyek yang ditampilkan pada modal portofolio tim.",
      addLabel: "Tambah Proyek",
    },
    testimoni: {
      title: "Kelola Testimoni",
      desc: "Atur testimoni pelanggan yang tampil di bagian Bukti Kualitas & Kepercayaan.",
      addLabel: "Tambah Testimoni",
    },
    pengaturan: {
      title: "Pengaturan Website",
      desc: "Atur informasi umum situs, versi website, dan kontak admin.",
    },
  };

  function renderShell(pageKey, session) {
    var configured = isConfigured();
    var sidebar = $("sidebar");
    if (sidebar) {
      sidebar.innerHTML =
        '<div class="sidebar-brand">' +
        '<img src="../assets/img/Only-logo-removebg-preview.png" alt="" width="36" height="36" style="object-fit:contain">' +
        "<div><strong>SolusiJoki.id</strong><small>Panel Admin</small></div>" +
        "</div>" +
        '<nav class="sidebar-nav" aria-label="Menu admin">' +
        NAV.map(function (item) {
          if (item.group) {
            return (
              '<p style="margin:10px 12px 4px;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#94A3B8">' +
              esc(item.group) +
              "</p>"
            );
          }
          var active = item.key === pageKey;
          return (
            '<a href="' +
            item.href +
            '" class="nav-item' +
            (active ? " is-active" : "") +
            '"' +
            (active ? ' aria-current="page"' : "") +
            ">" +
            '<i class="ph ' +
            item.icon +
            '" aria-hidden="true"></i> ' +
            esc(item.label) +
            "</a>"
          );
        }).join("") +
        "</nav>" +
        '<div class="sidebar-foot">' +
        '<a href="../index.html" class="nav-item nav-item-muted" target="_blank" rel="noopener">' +
        '<i class="ph ph-arrow-square-out" aria-hidden="true"></i> Lihat situs</a>' +
        "</div>";
    }

    var topbar = $("topbar");
    if (topbar) {
      var info = PAGE_INFO[pageKey] || { title: "Panel Admin" };
      topbar.innerHTML =
        '<button class="icon-btn menu-btn" id="menuBtn" aria-label="Buka menu" aria-expanded="false">' +
        '<i class="ph ph-list" aria-hidden="true"></i>' +
        "</button>" +
        '<div class="topbar-title">' +
        "<h2>" +
        esc(info.title) +
        "</h2>" +
        '<span class="mode-badge' +
        (configured ? " is-live" : "") +
        '" id="modeBadge">' +
        (configured ? "Supabase aktif" : "Belum terhubung") +
        "</span>" +
        "</div>" +
        '<div class="topbar-user">' +
        '<span class="user-email" id="userEmail">' +
        esc((session && (session.email || session.user?.email)) || "") +
        "</span>" +
        '<button class="btn btn-ghost btn-sm" id="logoutBtn">' +
        '<i class="ph ph-sign-out" aria-hidden="true"></i> Keluar</button>' +
        "</div>";
    }

    var view = document.querySelector(".view");
    if (view && !configured) {
      var notice = document.createElement("div");
      notice.className = "login-warning";
      notice.style.margin = "0 0 18px";
      notice.innerHTML =
        "<strong>Mode pratinjau.</strong> Supabase belum dihubungkan — halaman ini baru kerangka HTML. " +
        "Data akan aktif setelah <code>supabase/schema.sql</code> dan kredensial diisi.";
      view.insertBefore(notice, view.firstChild);
    }

    var app = $("appRoot");
    if (app) app.hidden = false;
    var boot = $("bootScreen");
    if (boot) boot.hidden = true;

    var menuBtn = $("menuBtn");
    var scrim = $("scrim");
    if (menuBtn && sidebar) {
      menuBtn.addEventListener("click", function () {
        var open = sidebar.classList.toggle("is-open");
        if (scrim) scrim.hidden = !open;
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }
    if (scrim && sidebar) {
      scrim.addEventListener("click", function () {
        sidebar.classList.remove("is-open");
        scrim.hidden = true;
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      });
    }

    var logoutBtn = $("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        logout();
      });
    }
  }

  function boot(pageKey, ready) {
    requireAuth()
      .then(function (session) {
        renderShell(pageKey, session);
        if (typeof ready === "function") ready(session);
      })
      .catch(function () {
        location.replace("login.html?error=session");
      });
  }

  /* ======================================================================
     Koleksi data (placeholder — CRUD menyusul bersama Supabase)
     ====================================================================== */
  function kelola(key) {
    var info = PAGE_INFO[key];
    var title = $("pageTitle");
    var desc = $("pageDesc");
    if (title && info) title.textContent = info.title;
    if (desc && info) desc.textContent = info.desc;

    if (!isConfigured()) {
      var host = $("tableHost");
      if (host && !host.innerHTML.trim()) {
        host.innerHTML =
          '<div class="empty" style="padding:44px 20px">' +
          '<i class="ph ph-database" aria-hidden="true"></i>' +
          '<p style="margin:10px 0 4px;font-weight:600;color:#334155">Belum ada data</p>' +
          '<p style="margin:0;font-size:13px">Tabel <code>' +
          esc(key) +
          "</code> akan tampil di sini setelah Supabase dihubungkan.</p>" +
          "</div>";
      }
    }
  }

  window.Panel = {
    isConfigured: isConfigured,
    getSupabase: getSupabase,
    getSession: getSession,
    requireAuth: requireAuth,
    redirectIfLoggedIn: redirectIfLoggedIn,
    login: login,
    logout: logout,
    boot: boot,
    kelola: kelola,
    esc: esc,
    formatTanggal: formatTanggal,
    toast: toast,
  };
})();
