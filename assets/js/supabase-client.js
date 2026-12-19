/* ==========================================================================
   Klien Supabase — Website SolusiJoki.id
   --------------------------------------------------------------------------
   STATUS: BELUM DIHUBUNGKAN (placeholder).
   Nanti setelah project Supabase dibuat:
     1. Jalankan SQL di folder supabase/ melalui SQL Editor.
     2. Isi SUPABASE_URL dan SUPABASE_ANON_KEY di bawah.
     3. Simpan. Situs publik & panel admin otomatis memakai Supabase.

   Catatan keamanan:
     anon/publishable key aman dipakai di frontend karena akses tulis dibatasi
     Row Level Security (RLS) + Supabase Auth. JANGAN pernah menaruh
     service_role key di file ini.
   ========================================================================== */
(function () {
  "use strict";

  var SUPABASE_URL = "ISI_SUPABASE_URL";
  var SUPABASE_ANON_KEY = "ISI_SUPABASE_ANON_KEY";

  var CDN_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  var client = null;
  var clientPromise = null;

  function isPlaceholder(value) {
    var text = String(value || "").trim();
    return (
      !text ||
      /^ISI_/i.test(text) ||
      /^ANDA$/i.test(text) ||
      /your[-_ ]?project/i.test(text) ||
      text === "undefined" ||
      text === "null"
    );
  }

  /**
   * True hanya jika URL & key sudah diisi (bukan placeholder).
   * @returns {boolean}
   */
  function isSupabaseConfigured() {
    return (
      !isPlaceholder(SUPABASE_URL) &&
      !isPlaceholder(SUPABASE_ANON_KEY) &&
      /^https?:\/\//i.test(String(SUPABASE_URL).trim())
    );
  }

  function loadLibrary() {
    if (window.supabase && typeof window.supabase.createClient === "function") {
      return Promise.resolve();
    }
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector("script[data-solusi-supabase]");
      if (existing) {
        existing.addEventListener("load", function () {
          resolve();
        });
        existing.addEventListener("error", function () {
          reject(new Error("Gagal memuat pustaka Supabase."));
        });
        return;
      }
      var script = document.createElement("script");
      script.src = CDN_URL;
      script.async = true;
      script.setAttribute("data-solusi-supabase", "1");
      script.onload = function () {
        resolve();
      };
      script.onerror = function () {
        reject(new Error("Gagal memuat pustaka Supabase. Periksa koneksi internet."));
      };
      document.head.appendChild(script);
    });
  }

  /**
   * Mengembalikan Promise<SupabaseClient>. Library dimuat dari CDN hanya
   * ketika benar-benar dipakai.
   * @returns {Promise<object>}
   */
  function getClient() {
    if (!isSupabaseConfigured()) {
      return Promise.reject(
        new Error(
          "Supabase belum dikonfigurasi. Isi SUPABASE_URL dan SUPABASE_ANON_KEY di assets/js/supabase-client.js."
        )
      );
    }
    if (client) return Promise.resolve(client);
    if (clientPromise) return clientPromise;

    clientPromise = loadLibrary()
      .then(function () {
        if (!window.supabase || typeof window.supabase.createClient !== "function") {
          throw new Error("Pustaka Supabase tidak tersedia.");
        }
        client = window.supabase.createClient(
          String(SUPABASE_URL).trim().replace(/\/+$/, ""),
          String(SUPABASE_ANON_KEY).trim(),
          {
            auth: {
              persistSession: true,
              autoRefreshToken: true,
              detectSessionInUrl: true,
            },
          }
        );
        return client;
      })
      .catch(function (error) {
        clientPromise = null;
        throw error;
      });

    return clientPromise;
  }

  function status() {
    return {
      configured: isSupabaseConfigured(),
      url: SUPABASE_URL,
      reason: isSupabaseConfigured()
        ? ""
        : "SUPABASE_URL / SUPABASE_ANON_KEY masih placeholder.",
    };
  }

  var api = {
    SUPABASE_URL: SUPABASE_URL,
    SUPABASE_ANON_KEY: SUPABASE_ANON_KEY,
    isConfigured: isSupabaseConfigured,
    isSupabaseConfigured: isSupabaseConfigured,
    getClient: getClient,
    getClientSync: function () {
      return client;
    },
    status: status,
  };

  window.solusiSupabase = api;
  window.SolusiSupabase = api;
  window.solusiGetSupabase = getClient;
  window.isSupabaseConfigured = isSupabaseConfigured;
})();
