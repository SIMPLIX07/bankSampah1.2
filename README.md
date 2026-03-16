# HijauKu — Ubah Sampah Menjadi Berkah

Platform manajemen bank sampah berbasis web yang memungkinkan pengguna menyetor sampah, menukar poin, menarik dana, serta berinteraksi dengan komunitas peduli lingkungan.

---

## Fitur Utama

- **Dashboard** — Ringkasan saldo, poin, transaksi terbaru, dan grafik kontribusi sampah.
- **Setor Sampah** — Form pengajuan setoran sampah berdasarkan jenis dan berat.
- **Tukar Poin** — Katalog reward untuk menukarkan poin hasil setoran sampah.
- **Tarik Dana** — Penarikan saldo ke rekening bank atau dompet digital.
- **Komunitas** — Forum sosial bagi anggota untuk berbagi dan berdiskusi seputar lingkungan.
- **Berita Lingkungan** — Artikel dan berita terkait pengelolaan sampah dan lingkungan.
- **Pengaturan** — Manajemen profil, akun, dan keamanan pengguna.

---

## Struktur Halaman

| File | Halaman |
|---|---|
| `index.html` | Landing page publik |
| `dashboard.html` | Dashboard pengguna |
| `deposit.html` | Setor sampah |
| `withdraw.html` | Tarik dana |
| `exchange.html` | Tukar poin |
| `komunitas.html` | Komunitas |
| `berita.html` | Berita lingkungan |
| `settings.html` | Pengaturan — Tampilan |
| `settings-profile.html` | Pengaturan — Profil |
| `settings-account.html` | Pengaturan — Akun |
| `settings-security.html` | Pengaturan — Keamanan |
| `about.html` | Tentang kami |
| `contact.html` | Kontak kami |

---

## Struktur Proyek

```
bankSampah/
├── index.html
├── dashboard.html
├── deposit.html
├── withdraw.html
├── exchange.html
├── komunitas.html
├── berita.html
├── settings.html
├── settings-profile.html
├── settings-account.html
├── settings-security.html
├── about.html
├── contact.html
├── css/
│   └── layout.css
└── js/
    └── layout.js
```

---

## Tech Stack

| Teknologi | Versi | Keterangan |
|---|---|---|
| HTML5 / CSS3 | — | Markup dan styling per halaman |
| Bootstrap | 5.3.2 | Grid, komponen, dan utilitas UI |
| Bootstrap Icons | 1.11.3 | Set ikon |
| Vanilla JavaScript | — | Interaksi halaman dan layout shared |

Proyek ini adalah **static multi-page application** — tidak memerlukan framework, build tool, atau backend. Semua aset dimuat via CDN.

---

## Cara Menjalankan

Cukup buka file HTML di browser:

```
index.html   ← halaman utama
```

Atau gunakan ekstensi **Live Server** di VS Code untuk development dengan auto-reload.

---

## Pengembang

Dikembangkan sebagai prototipe front-end platform bank sampah digital.
