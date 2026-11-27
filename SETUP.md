# Panduan Setup & Instalasi SirahMap PGSD

## Prasyarat

Pastikan sudah terinstall:
- **Node.js** (v18 atau lebih baru) - [Download](https://nodejs.org/)
- **npm** atau **yarn** (biasanya include dengan Node.js)
- **Git** (opsional, untuk version control)

## Langkah Instalasi

### 1. Install Dependencies
```bash
cd "c:\Users\RIJAL\Documents\project kiro\IDAGAMA"
npm install
```

Proses ini akan mengunduh dan menginstal semua package yang diperlukan (Next.js, React, React Leaflet, Tailwind CSS, dll).

### 2. Jalankan Development Server
```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### 3. Akses Aplikasi
Buka browser dan navigasi ke:
- **Halaman Utama:** `http://localhost:3000`
- **Halaman Kuis:** `http://localhost:3000/kuis`

## Build untuk Production

```bash
# Build aplikasi
npm run build

# Jalankan production server
npm start
```

## Troubleshooting

### Node.js tidak terinstall
1. Download dari https://nodejs.org/
2. Pilih versi LTS (Long Term Support)
3. Jalankan installer dan ikuti petunjuk default
4. Restart PowerShell/CMD setelah instalasi

### Error: "Module not found"
```bash
# Hapus node_modules dan reinstall
rm -r node_modules
npm install
```

### Port 3000 sudah digunakan
```bash
# Jalankan dev server di port berbeda
npm run dev -- -p 3001
```

## Struktur Folder Proyek

```
IDAGAMA/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── page.tsx           # Halaman utama (/) - Peta & Linimasa
│   │   ├── kuis/
│   │   │   └── page.tsx       # Halaman evaluasi (/kuis)
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles & animations
│   ├── components/
│   │   └── MapComponent.tsx   # Komponen peta interaktif dengan Leaflet
│   ├── types/
│   │   └── sirah.ts           # TypeScript interfaces & types
│   └── data/
│       └── sirahData.json     # Data peristiwa sirah
├── public/                     # Static assets (akan dibuat otomatis)
├── package.json               # Dependencies & scripts
├── tsconfig.json              # TypeScript configuration
├── next.config.js             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
├── .gitignore                 # Git ignore rules
├── README.md                  # Project documentation
└── spec.md                    # Spesifikasi teknis & fungsional
```

## Fitur yang Sudah Diimplementasikan

### ✅ Task 1-3: Setup Proyek
- [x] Inisialisasi Next.js dengan TypeScript
- [x] Konfigurasi Tailwind CSS & PostCSS
- [x] Struktur folder sesuai spesifikasi
- [x] Type definitions (sirah.ts)
- [x] Data awal (sirahData.json)

### ✅ Halaman Utama (/)
- [x] Peta interaktif dengan React Leaflet
- [x] Custom markers dengan warna per periode
- [x] Rute perjalanan Hijrah
- [x] Filter berdasarkan periode
- [x] Search bar untuk peristiwa & lokasi
- [x] Linimasa horizontal di bawah
- [x] Side panel detail dengan info pedagogis PGSD
- [x] Legenda fase sejarah

### ✅ Halaman Evaluasi (/kuis)
- [x] Menu seleksi mode evaluasi
- [x] Mode 1: Urutkan Peristiwa (Timeline Sorting)
  - Random 5 peristiwa
  - Move up/down buttons
  - Score calculation
  - Result display
- [x] Mode 2: Tebak Lokasi & Nilai Karakter
  - 5 soal pilihan ganda
  - Kategori: Lokasi geografis & Nilai karakter
  - Score & detailed results

## Pengembangan Lanjutan (Future)

- [ ] Autentikasi pengguna (Supabase/NextAuth)
- [ ] Database PostgreSQL untuk data dinamis
- [ ] Admin dashboard untuk dosen
- [ ] Progress tracking untuk mahasiswa
- [ ] Export laporan evaluasi (PDF)
- [ ] API endpoints untuk integrasi LMS
- [ ] Dukungan multi-bahasa
- [ ] Mobile responsive optimization
- [ ] Dark mode support

## Kontak & Support

Untuk pertanyaan teknis atau kontribusi, silakan hubungi tim pengembang.
