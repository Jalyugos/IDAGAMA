# Spesifikasi Teknis & Fungsional: SirahMap PGSD (Peta Interaktif Sirah Nabawiyah)

## 1. Gambaran Umum Proyek
* **Nama Aplikasi:** SirahMap PGSD
* **Tujuan:** Aplikasi web edukatif berbasis peta interaktif dan linimasa kronologis untuk memperkuat penguasaan kompetensi sejarah Islam (Sirah Nabawiyah & Khulafaur Rasyidin) bagi mahasiswa Pendidikan Guru Sekolah Dasar (PGSD), lengkap dengan jembatan pedagogis untuk pembelajaran anak usia SD (7–12 tahun).
* **Pengguna:** Mahasiswa PGSD (eksplorasi materi dan evaluasi mandiri) & Dosen PAI (kurasi konten dan pemantauan standar kompetensi).

---

## 2. Arsitektur Teknologi (Tech Stack)
* **Framework Utama:** Next.js (App Router) dengan TypeScript.
* **Styling & UI:** Tailwind CSS + Lucide React (untuk ikon).
* **Library Peta:** `react-leaflet` & `leaflet` (menggunakan tile layer OpenStreetMap atau CartoDB Positron yang bersih dan ringan).
* **Manajemen Data:** File statis terstruktur `src/data/sirahData.json` (untuk MVP tahap 1 agar cepat dijalankan tanpa konfigurasi database eksternal, namun siap dimigrasi ke Supabase/PostgreSQL).
* **State Management:** React Hooks (`useState`, `useMemo`) untuk sinkronisasi antara peta, filter periode, dan linimasa.

---

## 3. Fitur Inti & Alur Pengguna (Functional Requirements)

### A. Modul Eksplorasi Peta & Linimasa (Halaman Utama `/`)
1. **Kanvas Peta Interaktif:**
   * Berpusat pada wilayah Jazirah Arab (`lat: 23.8859, lng: 45.0792`, zoom level `5`).
   * Menampilkan penanda (*custom markers*) dengan warna berbeda berdasarkan fase sejarah:
     * **Periode Mekah:** Hijau Zamrud (`#10B981`)
     * **Fase Hijrah:** Kuning Emas (`#F59E0B`)
     * **Periode Madinah:** Biru Safir (`#3B82F6`)
     * **Khulafaur Rasyidin:** Ungu Royal (`#8B5CF6`)
   * Menampilkan garis jalur (*polyline*) putus-putus khusus untuk rute perjalanan Hijrah (Mekah -> Gua Tsur -> Jalur Pesisir -> Quba -> Madinah).
2. **Kontrol Filter & Pencarian:**
   * Tombol filter cepat berdasarkan periode (`Semua`, `Mekah`, `Hijrah`, `Madinah`, `Khulafaur Rasyidin`).
   * Kolom pencarian (*search bar*) berdasarkan nama peristiwa atau nama lokasi.
3. **Linimasa Horizontal Bawah (Bottom Timeline Slider):**
   * Daftar kartu peristiwa yang tersusun secara kronologis dari tahun paling awal hingga akhir di bagian bawah layar.
   * Mengklik kartu pada linimasa akan otomatis menggeser fokus peta (*flyTo*) ke koordinat lokasi tersebut dan membuka panel detail.
4. **Panel Detail & Jembatan Pedagogis PGSD (Side Drawer):**
   * Muncul dari sisi kanan saat pin peta atau kartu linimasa diklik.
   * Konten wajib dalam panel:
     * **Badge Periode & Tahun** (Hijriah dan Masehi).
     * **Judul Peristiwa & Nama Lokasi Modern.**
     * **Ringkasan Sejarah:** Narasi akademis ringkas (2–3 paragraf) mengenai latar belakang, jalannya peristiwa, dan dampak strategisnya.
     * **Tokoh Kunci:** Daftar tokoh yang berperan.
     * **Kotak Pedagogis "Hikmah untuk Siswa SD":**
       * *Nilai Karakter Utama* (misal: Sabar, Kejujuran, Toleransi).
       * *Analogi Sederhana untuk Anak SD* (cara menjelaskan peristiwa ini kepada siswa kelas 1–6 SD).
       * *Pertanyaan Pemantik Diskusi* (1–2 pertanyaan untuk memancing nalar kritis siswa SD).

### B. Modul Tantangan Kronologi & Evaluasi (Halaman `/kuis`)
1. **Mode 1: Urutkan Peristiwa (Timeline Sorting):**
   * Sistem mengambil 5 peristiwa secara acak dari `sirahData.json`.
   * Mahasiswa mengurutkan kelima peristiwa tersebut dari yang paling awal terjadi menggunakan tombol naik/turun (*move up/down*) atau *drag-and-drop*.
   * Setelah menekan tombol "Periksa Jawaban", sistem menampilkan skor, urutan yang benar, dan penjelasan singkat hubungan sebab-akibat antarperistiwa.
2. **Mode 2: Tebak Lokasi & Nilai Karakter:**
   * Studi kasus singkat (5 soal pilihan ganda) yang menguji pemahaman mahasiswa tentang lokasi geografis peristiwa dan pemilihan nilai karakter yang paling tepat diajarkan kepada siswa SD berdasarkan peristiwa tersebut.

---

## 4. Skema & Data Awal (`src/data/sirahData.json`)

```json
[
  {
    "id": "evt-01",
    "order": 1,
    "title": "Turunnya Wahyu Pertama",
    "locationName": "Gua Hira, Jabal Nur (Mekah)",
    "period": "Mekah",
    "yearHijri": "13 SH (Sebelum Hijrah)",
    "yearGregorian": "610 M",
    "coordinates": [21.4575, 39.8592],
    "keyFigures": ["Nabi Muhammad SAW", "Malaikat Jibril", "Khadijah binti Khuwailid"],
    "summary": "Nabi Muhammad SAW menerima wahyu pertama berupa Surah Al-Alaq ayat 1–5 melalui Malaikat Jibril saat berkhalwat di Gua Hira. Peristiwa ini menandai dimulainya masa kenabian dan risalah Islam.",
    "pgsdPedagogy": {
      "characterValue": "Gemar Membaca & Rasa Ingin Tahu (Literasi)",
      "sdAnalogy": "Perintah pertama Allah bukanlah tentang hal yang rumit, melainkan 'Iqra' (Bacalah). Ini menunjukkan bahwa belajar dan membaca adalah kunci pembuka semua kebaikan bagi anak-anak.",
      "discussionPrompt": "Mengapa perintah pertama yang diterima Nabi Muhammad adalah membaca, bukan yang lain?"
    }
  },
  {
    "id": "evt-02",
    "order": 2,
    "title": "Dakwah ke Kota Thaif",
    "locationName": "Thaif, Arab Saudi",
    "period": "Mekah",
    "yearHijri": "3 SH",
    "yearGregorian": "619 M",
    "coordinates": [21.2703, 40.4158],
    "keyFigures": ["Nabi Muhammad SAW", "Zaid bin Haritsah", "Addas"],
    "summary": "Setelah wafatnya Abu Thalib dan Khadijah, Nabi mencari perlindungan dan menyebarkan dakwah ke Thaif. Penduduk Thaif menolak dengan kasar dan melempari Nabi dengan batu hingga terluka, namun Nabi menolak tawaran malaikat untuk membalas mereka.",
    "pgsdPedagogy": {
      "characterValue": "Sabar, Pemaaf, & Anti-Kekerasan",
      "sdAnalogy": "Saat diejek atau disakiti teman, membalas dengan kemarahan hanya memperbesar masalah. Nabi mencontohkan kekuatan sejati adalah mampu memaafkan dan mendoakan kebaikan.",
      "discussionPrompt": "Apa yang akan kamu lakukan jika kebaikanmu dibalas dengan ejekan oleh teman di sekolah?"
    }
  },
  {
    "id": "evt-03",
    "order": 3,
    "title": "Persembunyian di Gua Tsur",
    "locationName": "Gua Tsur, Selatan Mekah",
    "period": "Hijrah",
    "yearHijri": "1 H",
    "yearGregorian": "622 M",
    "coordinates": [21.3772, 39.8497],
    "keyFigures": ["Nabi Muhammad SAW", "Abu Bakar Ash-Shiddiq", "Asma binti Abu Bakar"],
    "summary": "Dalam perjalanan hijrah menuju Yatsrib, Nabi dan Abu Bakar bersembunyi selama tiga hari di Gua Tsur untuk mengecoh pengejaran kaum Quraisy. Peristiwa ini menunjukkan perpaduan antara ikhtiar perencanaan yang matang dan tawakal kepada Allah.",
    "pgsdPedagogy": {
      "characterValue": "Kerja Sama, Strategi, & Tawakal",
      "sdAnalogy": "Sebelum berdoa meminta perlindungan Allah, kita harus berusaha sebaik mungkin terlebih dahulu, seperti belajar sebelum ujian atau merencanakan tugas kelompok bersama teman.",
      "discussionPrompt": "Bagaimana peran kerja sama tim (Abu Bakar, Asma, dan penunjuk jalan) dalam keberhasilan perjalanan hijrah ini?"
    }
  },
  {
    "id": "evt-04",
    "order": 4,
    "title": "Pembangunan Masjid Quba & Persaudaraan Madinah",
    "locationName": "Quba & Madinah Al-Munawwarah",
    "period": "Madinah",
    "yearHijri": "1 H",
    "yearGregorian": "622 M",
    "coordinates": [24.4392, 39.6173],
    "keyFigures": ["Nabi Muhammad SAW", "Kaum Muhajirin", "Kaum Anshar"],
    "summary": "Setibanya di pinggiran Madinah, langkah pertama Nabi adalah membangun Masjid Quba sebagai pusat ibadah dan aktivitas sosial, kemudian mempersaudarakan kaum Muhajirin (pendatang) dengan kaum Anshar (penduduk asli) serta menyusun Piagam Madinah.",
    "pgsdPedagogy": {
      "characterValue": "Persaudaraan, Toleransi, & Kepedulian Sosial",
      "sdAnalogy": "Ketika ada teman baru pindah ke kelas kita, kita harus menyambutnya dengan ramah, membantunya beradaptasi, dan berbagi seperti kaum Anshar menyambut kaum Muhajirin.",
      "discussionPrompt": "Bagaimana cara kita mempraktikkan sikap kaum Anshar jika ada siswa pindahan di kelas kita?"
    }
  },
  {
    "id": "evt-05",
    "order": 5,
    "title": "Perjanjian Hudaibiyah",
    "locationName": "Al-Hudaibiyah (Barat Mekah)",
    "period": "Madinah",
    "yearHijri": "6 H",
    "yearGregorian": "628 M",
    "coordinates": [21.4419, 39.6075],
    "keyFigures": ["Nabi Muhammad SAW", "Suhail bin Amr", "Utsman bin Affan"],
    "summary": "Kesepakatan damai antara umat Islam Madinah dan Quraisy Mekah selama 10 tahun. Meskipun secara sepintas poin perjanjian tampak merugikan umat Islam, Nabi memilih jalan diplomasi damai demi menghindari pertumpahan darah dan membuka ruang dakwah yang lebih luas.",
    "pgsdPedagogy": {
      "characterValue": "Cinta Damai & Musyawarah",
      "sdAnalogy": "Mengalah sedikit demi menjaga perdamaian dan pertemanan jauh lebih mulia daripada bertengkar untuk membuktikan siapa yang paling menang.",
      "discussionPrompt": "Mengapa Nabi Muhammad lebih memilih perjanjian damai daripada berperang saat di Hudaibiyah?"
    }
  }
]