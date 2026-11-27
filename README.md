# SirahMap PGSD

Aplikasi web edukatif berbasis peta interaktif dan linimasa kronologis untuk memperkuat penguasaan kompetensi sejarah Islam (Sirah Nabawiyah & Khulafaur Rasyidin) bagi mahasiswa Pendidikan Guru Sekolah Dasar (PGSD).

## Fitur Utama

### 1. Modul Eksplorasi Peta & Linimasa (Halaman `/`)
- **Peta Interaktif:** Menampilkan penanda dengan warna berbeda berdasarkan fase sejarah (Mekah, Hijrah, Madinah, Khulafaur Rasyidin)
- **Rute Hijrah:** Visualisasi garis jalur perjalanan Hijrah dari Mekah ke Madinah
- **Filter & Pencarian:** Filter berdasarkan periode dan search peristiwa/lokasi
- **Linimasa Horizontal:** Kartu peristiwa yang dapat diklik untuk navigasi peta
- **Panel Detail:** Informasi lengkap dengan jembatan pedagogis untuk pembelajaran PGSD

### 2. Modul Evaluasi (Halaman `/kuis`)
- **Mode 1 - Urutkan Peristiwa:** Susun 5 peristiwa secara kronologis
- **Mode 2 - Tebak Lokasi & Karakter:** 5 soal pilihan ganda tentang lokasi dan nilai karakter

## Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Peta:** React Leaflet + Leaflet (OpenStreetMap/CartoDB)
- **Ikon:** Lucide React
- **Data:** JSON statis (siap migrasi ke Supabase/PostgreSQL)

## Instalasi & Menjalankan

```bash
# Install dependencies
npm install

# Jalankan dev server
npm run dev

# Build production
npm build

# Start production server
npm start
```

Aplikasi akan berjalan di `http://localhost:3000`

## Struktur Folder

```
IDAGAMA/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Halaman utama dengan peta & linimasa
│   │   ├── kuis/
│   │   │   └── page.tsx       # Halaman evaluasi
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   └── MapComponent.tsx   # Komponen peta interaktif
│   ├── types/
│   │   └── sirah.ts           # Type definitions
│   └── data/
│       └── sirahData.json     # Data peristiwa sirah
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── postcss.config.js
```

## Skema Data

Setiap peristiwa memiliki struktur:
```typescript
{
  id: string;
  order: number;
  title: string;
  locationName: string;
  period: "Mekah" | "Hijrah" | "Madinah" | "Khulafaur Rasyidin";
  yearHijri: string;
  yearGregorian: string;
  coordinates: [number, number];
  keyFigures: string[];
  summary: string;
  pgsdPedagogy: {
    characterValue: string;
    sdAnalogy: string;
    discussionPrompt: string;
  };
}
```

## Pengembangan Lanjutan

- [ ] Migrasi data ke Supabase/PostgreSQL
- [ ] Sistem autentikasi untuk mahasiswa & dosen
- [ ] Dashboard dosen untuk tracking progress
- [ ] Export laporan evaluasi
- [ ] Integrasi dengan Learning Management System (LMS)
- [ ] Multi-bahasa support

## License

MIT
