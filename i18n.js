/* i18n.js — kamus dua bahasa + pengalih bahasa (ID / ENG) */
(function () {
  "use strict";

  window.PORTO_I18N = {
    "meta.title": {
      id: "Muhammad Yusuf — Portofolio",
      en: "Muhammad Yusuf — Portfolio"
    },

    "a11y.skip": { id: "Lewati ke konten", en: "Skip to content" },

    /* navigasi */
    "nav.about":      { id: "Tentang",     en: "About" },
    "nav.skills":     { id: "Skill",       en: "Skills" },
    "nav.projects":   { id: "Proyek",      en: "Projects" },
    "nav.certs":      { id: "Sertifikasi", en: "Certifications" },
    "nav.contact":    { id: "Kontak",      en: "Contact" },

    /* hero */
    "hero.eyebrow":    { id: "Halo, saya", en: "Hello, I am" },
    "hero.role":       { id: "IT Administrator & Infrastructure Operations",
                         en: "IT Administrator & Infrastructure Operations" },
    "hero.lead": {
      id: "Mengelola dan menjaga keandalan infrastruktur IT multi-site — server, jaringan, perangkat akses, hingga CCTV. Fokus pada monitoring, penanganan gangguan, dan otomasi pekerjaan berulang agar operasional tidak bergantung pada proses manual.",
      en: "Managing and maintaining the reliability of multi-site IT infrastructure — servers, networks, access devices, and CCTV. Focused on monitoring, incident handling, and automating repetitive work so operations do not depend on manual processes."
    },
    "hero.cta.projects": { id: "Lihat Proyek",  en: "View Projects" },
    "hero.cta.contact":  { id: "Hubungi Saya",  en: "Contact Me" },
    "hero.link.ai":      { id: "Proyek AI Agent", en: "AI Agent Project" },

    /* label keahlian (marquee & tag) */
    "tag.serverMonitoring": { id: "Monitoring Server", en: "Server Monitoring" },
    "tag.automation":       { id: "Otomasi",           en: "Automation" },
    "tag.logAnalysis":      { id: "Analisis Log",      en: "Log Analysis" },

    /* tentang */
    "about.eyebrow": { id: "01 — Tentang", en: "01 — About" },
    "about.h2":      { id: "Sedikit cerita", en: "A short story" },
    "about.p1": {
      id: "Saya IT Administrator dengan pengalaman menangani infrastruktur multi-site: server, jaringan, perangkat akses (reader & RFID), CCTV, hingga perangkat pengguna. Terbiasa menangani gangguan layanan sejak pendeteksian sampai pulih.",
      en: "I am an IT Administrator experienced in handling multi-site infrastructure: servers, networks, access devices (readers & RFID), CCTV, and end-user devices. Accustomed to handling service disruptions from detection through recovery."
    },
    "about.p2": {
      id: "Keseharian bekerja di lingkungan Linux: menganalisis log dan menyusun skrip untuk menghemat waktu tim, mulai dari backup otomatis hingga rekapitulasi data. Terbiasa menyusun dokumentasi agar penanganan insiden tetap konsisten.",
      en: "Day-to-day work happens in a Linux environment: analysing logs and writing scripts that save the team time, from automated backups to data recaps. Accustomed to writing documentation so incident handling stays consistent."
    },
    "stats.experience":      { id: "Pengalaman",         en: "Experience" },
    "stats.experienceValue": { id: "3+ tahun",           en: "3+ years" },
    "stats.users":           { id: "Pengguna didukung",  en: "Users supported" },
    "stats.pc":              { id: "PC dirakit",         en: "PCs assembled" },

    /* keahlian */
    "skills.eyebrow": { id: "02 — Skill", en: "02 — Skills" },
    "skills.h2":      { id: "Keahlian",   en: "Skills" },
    "skills.c1":      { id: "Server & Infrastruktur", en: "Server & Infrastructure" },
    "skills.c2":      { id: "Jaringan & Keamanan",    en: "Networking & Security" },
    "skills.c3":      { id: "Otomasi & Tooling",      en: "Automation & Tooling" },

    /* proyek */
    "projects.eyebrow": { id: "03 — Proyek", en: "03 — Projects" },
    "projects.h2":      { id: "Karya pilihan", en: "Selected work" },
    "proj1.desc": {
      id: "Asisten AI yang jalan 24/7 di mesin sendiri: analisis log, monitoring server, backup terenkripsi otomatis, dan otomasi pelaporan. Dioperasikan lewat chat.",
      en: "An AI assistant running 24/7 on its own machine: log analysis, server monitoring, automated encrypted backups, and reporting automation. Operated through chat."
    },
    "proj2.title": { id: "Hardening Aplikasi Web Internal", en: "Internal Web App Hardening" },
    "proj2.desc": {
      id: "Audit & perbaikan keamanan aplikasi toko internal (Flask + SQLite): proteksi CSRF, captcha, throttle login, alur reset password berbasis token, dan hardening header/CSP.",
      en: "Security audit and remediation of an internal store app (Flask + SQLite): CSRF protection, captcha, login throttling, token-based password reset, and header/CSP hardening."
    },
    "proj3.title": { id: "Toolkit Operasional", en: "Operations Toolkit" },
    "proj3.desc": {
      id: "Kumpulan tool buatan sendiri: port & host scanner, pengunduh media untuk situs SPA, orkestrator backup terenkripsi, dan helper migrasi server.",
      en: "A set of self-built tools: a port and host scanner, a media downloader for SPA sites, an encrypted backup orchestrator, and a server migration helper."
    },
    "proj4.title": { id: "OSINT Toolkit", en: "OSINT Toolkit" },
    "proj4.desc": {
      id: "Toolkit OSINT modular (25 modul: DNS, TLS, subdomain, geolokasi, kebocoran kredensial) dengan CLI dan Web UI, plus laporan Markdown/HTML/JSON. Modul yang butuh API key diganti sumber gratis.",
      en: "Modular OSINT toolkit (25 modules: DNS, TLS, subdomains, geolocation, credential-leak checks) with both CLI and Web UI, plus Markdown/HTML/JSON reports. Keyed modules replaced with free sources."
    },
    "proj5.title": { id: "Backupkit — Backup Terverifikasi", en: "Backupkit — Verified Backups" },
    "proj5.desc": {
      id: "Alat backup berlapis: snapshot SQLite konsisten, manifest sha256 per berkas, enkripsi GPG, target lokal/rclone dengan rotasi, dan uji-restore yang membuktikan arsip benar-benar bisa dipulihkan.",
      en: "Layered backup tool: consistent SQLite snapshots, per-file sha256 manifest, GPG encryption, local/rclone targets with rotation, and restore tests proving the archive can actually be recovered."
    },
    "proj6.title": { id: "Hardening Audit — Baseline Keamanan", en: "Hardening Audit — Security Baseline" },
    "proj6.desc": {
      id: "Audit keamanan server Linux secara read-only: 23 pemeriksaan (SSH, akun & sudo, port/firewall, izin berkas, sysctl, pembaruan) dengan skor, temuan berprioritas, dan langkah perbaikan. Siap dipakai di CI.",
      en: "Read-only Linux server security audit: 23 checks (SSH, accounts & sudo, ports/firewall, file permissions, sysctl, updates) with a score, prioritized findings, and remediation steps. CI-ready."
    },
    "proj7.title": { id: "Confcheck — Audit Konfigurasi Perangkat", en: "Confcheck — Device Config Audit" },
    "proj7.desc": {
      id: "Audit konfigurasi Cisco IOS & MikroTik RouterOS lewat 19 aturan (telnet, SNMP default, firewall, password terenkripsi). Parser mengubah sintaks vendor jadi fakta ternormalisasi, lengkap dengan perintah perbaikannya.",
      en: "Config auditing for Cisco IOS & MikroTik RouterOS via 19 rules (telnet, default SNMP, firewall, password encryption). The parser normalizes vendor syntax into facts, with remediation commands for each finding."
    },
    "proj8.title": { id: "Netdiag — Diagnosa Konektivitas", en: "Netdiag — Connectivity Diagnostics" },
    "proj8.desc": {
      id: "Satu perintah untuk 7 pemeriksaan: DNS & konsistensi antar resolver, packet loss/jitter, jalur per-hop dengan ASN, MTU path, TLS, dan waterfall HTTP (DNS→TCP→TLS→TTFB). Menunjuk lapisan mana yang bermasalah.",
      en: "One command, seven probes: DNS plus cross-resolver consistency, packet loss/jitter, per-hop path with ASN, path MTU, TLS, and an HTTP waterfall (DNS→TCP→TLS→TTFB). It points at which layer is at fault."
    },
    "proj9.title": { id: "Netscout — Inventaris & Topologi", en: "Netscout — Inventory & Topology" },
    "proj9.desc": {
      id: "Inventaris jaringan: ping sweep, identitas perangkat lewat SNMP, MAC serta vendor dari tabel ARP, lalu diagram topologi SVG otomatis. Codec SNMPv2c ditulis dari nol tanpa dependensi.",
      en: "Network inventory: ping sweep, device identity over SNMP, MAC and vendor from the ARP table, then an auto-generated SVG topology diagram. The SNMPv2c codec is written from scratch with no dependencies."
    },
    "proj10.title": { id: "Certwatch — Pemantau Sertifikat", en: "Certwatch — Certificate Monitor" },
    "proj10.desc": {
      id: "Memantau masa berlaku sertifikat TLS banyak host sekaligus, dengan peringatan berjenjang dan deteksi perubahan sertifikat lewat sidik jari. Laporan CSV/JSON, siap dijalankan lewat cron.",
      en: "Monitors TLS certificate expiry across many hosts, with tiered warnings and change detection via fingerprint. CSV/JSON reports, ready to run from cron."
    },
    "proj11.title": { id: "Homelab Stack — Infrastruktur Satu Perintah", en: "Homelab Stack — One-Command Infrastructure" },
    "proj11.desc": {
      id: "Seluruh infrastruktur dalam satu perintah: reverse proxy dengan TLS otomatis, aplikasi, PostgreSQL, dan monitoring Prometheus + Grafana. Ada skrip verifikasi 20 pemeriksaan end-to-end yang juga dijalankan otomatis di CI.",
      en: "A whole infrastructure in one command: reverse proxy with automatic TLS, an app, PostgreSQL, and Prometheus + Grafana monitoring. Ships a 20-check end-to-end verification script that also runs in CI."
    },
    "proj12.title": { id: "Tokoku Android — Klien Native Compose", en: "Tokoku Android — Native Compose Client" },
    "proj12.desc": {
      id: "Klien Android native (Kotlin + Jetpack Compose) untuk backend Tokoku: katalog, keranjang, checkout, riwayat pesanan, dan akun. Bicara ke REST API dengan Bearer token, bukan WebView — sesi 401 otomatis dibersihkan dan aplikasi kembali ke layar masuk.",
      en: "Native Android client (Kotlin + Jetpack Compose) for the Tokoku backend: catalog, cart, checkout, order history, and account. Talks to the REST API with a Bearer token — no WebView; a 401 clears the session and returns the app to the sign-in screen."
    },
    "proj13.title": { id: "Command Code Shared — Dashboard & Proxy API", en: "Command Code Shared — Dashboard & API Proxy" },
    "proj13.desc": {
      id: "Dashboard usage ala Command Code Studio plus proxy API OpenAI/Anthropic-compatible untuk dipakai bareng: API key per pengguna, pencatatan token dan biaya, rekonsiliasi usage ke akun asli, semuanya di server Node.js + SQLite.",
      en: "A Command Code Studio-style usage dashboard plus an OpenAI/Anthropic-compatible API proxy for shared use: per-user API keys, token and cost tracking, and usage reconciliation against the primary account — all on a Node.js + SQLite server."
    },
    "proj14.title": { id: "wa-cmd-bot — Bot WhatsApp & Telegram untuk Command Code", en: "wa-cmd-bot — WhatsApp & Telegram Bot for Command Code" },
    "proj14.desc": {
      id: "Jembatan WhatsApp & Telegram ke Command Code CLI: sesi obrolan persisten, antrean serial, lampiran, perintah superadmin (seperti !model, !usage, !status), reconnect otomatis, plus CLI kirim pesan untuk notifikasi.",
      en: "WhatsApp & Telegram bridge to the Command Code CLI: persistent chat sessions, a serial queue, attachments, superadmin commands (such as !model, !usage, !status), automatic reconnect, and a send CLI for notifications."
    },
    "proj15.title": { id: "wa-9router-bot — Bot WhatsApp untuk 9router", en: "wa-9router-bot — WhatsApp Bot for 9router" },
    "proj15.desc": {
      id: "Bot WhatsApp & Telegram dengan otak endpoint lokal 9router (OpenAI-compatible): riwayat percakapan per channel, ganti model lewat chat, lampiran teks, dan restart aman lewat control socket.",
      en: "WhatsApp & Telegram bot backed by a local 9router endpoint (OpenAI-compatible): per-channel conversation history, model switching from chat, text attachments, and safe restarts over a control socket."
    },
    "proj16.title": { id: "freellmapi — Deploy Lokal via Docker Compose", en: "freellmapi — Local Deployment via Docker Compose" },
    "proj16.desc": {
      id: "Docker Compose stack untuk menjalankan FreeLLMAPI di lokal: konfigurasi API terenkripsi, port yang bind hanya ke localhost, healthcheck, dan volume data persisten.",
      en: "Docker Compose stack to run FreeLLMAPI locally: encrypted API configuration, localhost-only port binding, a healthcheck, and a persistent data volume."
    },
    "proj17.title": { id: "OS Migration — Backup & Restore", en: "OS Migration — Backup & Restore" },
    "proj17.desc": {
      id: "Skrip backup dan restore Ubuntu: arsip rootfs zstd, inventaris paket dan service, restore selektif lintas distro, serta ISO LordOS auto-restore yang memulihkan data home otomatis.",
      en: "Ubuntu backup and restore scripts: zstd rootfs archives, package and service inventory, selective cross-distro restore, and a LordOS auto-restore ISO that brings home data back automatically."
    },
    "link.demo":   { id: "Demo",   en: "Demo" },
    "link.source": { id: "Source", en: "Source" },

    /* sertifikasi */
    "certs.eyebrow": { id: "04 — Sertifikasi", en: "04 — Certifications" },
    "certs.h2":      { id: "Sertifikasi",      en: "Certifications" },
    "cert3.title":   { id: "Pemrograman Dasar", en: "Programming Fundamentals" },

    /* kontak */
    "contact.eyebrow":  { id: "05 — Kontak", en: "05 — Contact" },
    "contact.h2":       { id: "Mari Berdiskusi", en: "Let's Talk" },
    "contact.lead": {
      id: "Terbuka untuk peluang kerja sama, proyek freelance, maupun diskusi seputar infrastruktur, monitoring, dan otomasi.",
      en: "Open to collaboration, freelance projects, and discussions about infrastructure, monitoring, and automation."
    },
    "contact.location": { id: "Lokasi", en: "Location" },

    /* formulir */
    "form.name":       { id: "Nama",  en: "Name" },
    "form.namePh":     { id: "Nama Anda", en: "Your name" },
    "form.message":    { id: "Pesan", en: "Message" },
    "form.messagePh":  { id: "Ceritakan kebutuhan Anda...", en: "Tell me about your needs..." },
    "form.send":       { id: "Kirim Pesan", en: "Send Message" },
    "form.fillAll":    { id: "Mohon lengkapi seluruh kolom.", en: "Please complete all fields." },
    "form.thanks":     { id: "Terima kasih, ", en: "Thank you, " },
    "form.saved":      { id: ". Pesan sudah terkirim — saya akan membalas secepatnya.", en: ". Your message has been sent — I'll get back to you soon." },
    "form.demo":       { id: ". Form belum tersambung ke email (mode demo).", en: ". The form is not wired to email yet (demo mode)." },
    "form.sending":    { id: "Mengirim pesan...", en: "Sending your message..." },
    "form.error":      { id: "Maaf, pesan gagal terkirim. Coba lagi sebentar lagi.", en: "Sorry, the message could not be sent. Please try again shortly." },

    /* footer */
    "footer.repos": { id: "Semua repositori ↑", en: "All repositories ↑" }
  };

  var STORAGE_KEY = "porto-lang";
  var DEFAULT_LANG = "id";

  function currentLang() {
    return document.documentElement.getAttribute("data-lang") || DEFAULT_LANG;
  }

  /* dipakai juga oleh script.js untuk pesan formulir */
  window.portoText = function (key) {
    var entry = window.PORTO_I18N[key];
    if (!entry) return key;
    return entry[currentLang()] || entry[DEFAULT_LANG] || key;
  };

  function applyLang(lang) {
    if (lang !== "id" && lang !== "en") lang = DEFAULT_LANG;

    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var text = window.portoText(el.getAttribute("data-i18n"));
      if (text && text !== el.getAttribute("data-i18n")) el.textContent = text;
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var text = window.portoText(el.getAttribute("data-i18n-ph"));
      if (text) el.setAttribute("placeholder", text);
    });

    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute("content", lang === "en"
        ? "Personal portfolio — projects, skills, and contact."
        : "Portofolio pribadi — proyek, skill, dan kontak.");
    }

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-lang") === lang);
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* diabaikan */ }
  }

  function init() {
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-set-lang"));
      });
    });

    var saved = DEFAULT_LANG;
    try { saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG; } catch (e) { /* diabaikan */ }
    applyLang(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
