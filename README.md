# CI/CD Interactive Web Presentation

Presentasi interaktif CI/CD untuk layanan Web & Mobile — mata kuliah **Sistem Terdistribusi**, Kelompok 4, Pertemuan 12, 3 SKS, Informatika — ITSK RS dr. Soepraoen Malang.

Sebuah presentasi web 24 slide, rasio 16:9, dibangun dengan HTML/CSS dan Vanilla JavaScript (ES modules). Tanpa framework, tanpa game/dashboard look. Semua simulasi di sisi klien dan dilabeli sebagai simulasi.

---

## Struktur proyek

```
presen/
├── index.html                # Entri utama: stage, nav, TOC, help, modal, skrip
├── README.md                 # Dokumen ini
├── css/
│   ├── variables.css         # Design tokens (warna, bayangan, radius, spasi, durasi)
│   ├── reset.css
│   ├── typography.css        # Font Inter, Manrope, Plus Jakarta Sans
│   ├── layout.css            # Stage 16:9, slide container, background layer
│   ├── components.css        # Tombol, kartu, badge, indikator progres
│   ├── animations.css        # Reveal via IntersectionObserver, prefer-reduced-motion
│   ├── responsive.css        # Tweak layar kecil & layar penuh
│   └── slides.css            # Ekstensi spesifik slide (quiz, pipeline, rollback, dll.)
├── js/
│   ├── utilities.js          # $, $$, on, once, create, escapeHtml, formatTime, debounce
│   ├── modal.js              # openModal / closeModal / alertModal (FR-13)
│   ├── navigation.js         # initNavigation, goTo/next/prev, keyboard, fullscreen, TOC, help
│   ├── pipeline.js           # initPipeline — helper state pipeline (slide 06 milik sendiri)
│   ├── code-demo.js          # initCodeDemo — salin ke papan klip (slide 07 milik sendiri)
│   ├── rollback.js           # initRollback — state rollback (slide 20 milik sendiri)
│   ├── quiz.js               # initQuiz — state kuis (slide 22 milik sendiri)
│   └── app.js                # Titik masuk: gabung slide, mount, debug API window.__presentation
├── slides/
│   ├── index.js              # Namespace impor semua slide, ekspor ALL_SLIDES
│   ├── slide-01.js .. slide-24.js  # Setiap slide: ES module {id, order, title, render, mount, onEnter}
└── memory/                   # Catatan proyek (identitas, token warna, indeks slide, persyaratan)
```

---

## Cara menjalankan

1. Buka folder `presen/` di terminal.
2. Jalankan server statis, misalnya:

   ```bash
   npx http-server -p 8765
   ```

   atau dengan Python:

   ```bash
   python -m http.server 8765
   ```

3. Buka `http://localhost:8765` di browser.
4. Klik **Start Presentation** di slide cover, atau gunakan tombol **Prev / Next** di navigasi bawah.

### Pintasan keyboard

| Tombol | Aksi |
|--------|------|
| → / ↓ / Spasi | Slide berikutnya |
| ← / ↑ | Slide sebelumnya |
| Home | Slide pertama |
| End | Slide terakhir |
| F | Layar penuh |
| Esc | Tutup modal / keluar layar penuh |
| T | Daftar isi |
| H | Bantuan pintasan |

Pintasan tidak menangkap saat mengetik di dalam `<input>` atau `<textarea>`.

---

## Fitur utama

- **24 slide** materi CI/CD: cover, konsep, tiga pilar, fondasi, arsitektur pipeline, pipeline end-to-end (simulasi), push/lint/test (demo kode + salin), build/scan/package, deploy vs release (simulasi feature flag), pemisahan pipeline web vs mobile, branch & approval, keamanan & rollback (simulasi), GitHub Actions workflow, anatomy YAML, skenario gagal & rollback (simulasi), trade-off, kuis interaktif (5 soal, skor, coba lagi), kesimpulan & referensi, penutup daftar anggota.
- **Tata letak 16:9** proporsional, slide memenuhi viewport tanpa gulir antar slide.
- **Lapis terpisah**: latar belakang (`.stage-bg`, dikonfigurasi via CSS) dan lapis konten.
- **Reveal animasi** melalui `IntersectionObserver`, hormati `prefers-reduced-motion`.
- **Fullscreen API** dengan pemantau `fullscreenchange` dan ikon tombol yang berganti.
- **Simulasi sisi klien saja**, semua dilabeli sebagai simulasi (bukan eksekusi nyata).
- **TOC popover**, panel bantuan, dan modal generik.
- **API debug** global: `window.__presentation.goTo(n)`, `.next()`, `.prev()`, `.getCurrent()`, `.getTotal()`.

---

## Mengganti latar belakang

Latar belakang disediakan terpisah oleh pengguna dan diatur melalui CSS. Edit `css/variables.css`:

```css
:root {
  --slide-background-image: url("../assets/background.jpg"); /* atau path gambar Anda */
}
```

Pastikan berkas gambar ada di lokasi yang ditunjuk. Lapir `.stage-bg` di `index.html` already tersedia; atur `background-image`, `background-size`, dan `background-position` pada `.stage-bg` di `css/layout.css` atau `css/variables.css`. Overlay opacity disesuaikan untuk keterbacaan teks.

---

## Menambah slide

1. Buat berkas baru `slides/slide-25.js` dengan pola:

   ```js
   export const id = "new-slide";
   export const order = 25;
   export const title = "Judul Slide Baru";

   export const render = () => `
     <div class="slide-content" style="height:100%;">
       <!-- konten HTML slide -->
     </div>
   `;

   export const mount = (el) => {
     // inisialisasi interaktif setelah render
   };
   ```

2. Tambahkan impor namespace dan entri array di `slides/index.js`:

   ```js
   import * as s25 from "./slide-25.js";

   export const ALL_SLIDES = [
     /* ... */
     s24, s25,
   ];
   ```

3. Urutan otomatis diurutkan menurut `order` dalam `app.js`, jadi posisi array tidak krusial, namun disarankan menambah di akhir.

---

## Mengedit konten

- Edit teks, daftar, atau referensi langsung di berkas `slides/slide-XX.js` yang bersangkutan di dalam fungsi `render()`.
- Ganti warna, ukuran font, radius, dan spasi di `css/variables.css` (design tokens).
- Perbaiki typo atau tambah soal kuis di `slides/slide-22.js` (array `QUESTIONS`) — kunci jawaban tidak ditampilkan sebelum pengguna menjawab.
- Simulasi (pipeline, rollback, feature flag) diatur dalam `mount()` masing-masing slide; tidak perlu menyentuh berkas `js/*.js` bersama kecuali ingin menambah utilitas.

---

## Mengubah warna dan font

### Warna

Buka `css/variables.css`. Contoh token utama:

```css
:root {
  --color-primary: #4C9BE8;
  --color-primary-dark: #344F91;
  --color-forest: #23945B;
  --color-grass: #77C95B;
  --color-cream: #FFF4D8;
  --color-dark: #302B3D;
  --color-white: #FFFFFF;
  --color-danger: #C94F4F;
  /* dst. */
}
```

Ganti nilai heksadesimal sesuai kebutuhan; semua slide merujuk token ini.

### Font

Buka `css/typography.css` dan ganti `font-family` pada variabel `--font-heading`, `--font-body`, dan `--font-tech`. Font saat ini diimpor dari Google Fonts di `index.html` (Inter, Manrope, Plus Jakarta Sans). Jika ingin font lokal, hapus tag `<link>` Google Fonts dan sertakan berkas font Anda sendiri, lalu sesuaikan `src` di `@font-face` dalam `typography.css`.

---

## Teknologi

- HTML5, CSS3 (custom properties / design tokens), Vanilla JavaScript (ES modules, `type="module"`)
- Tanpa framework, tanpa pustaka eksternal (kecuali font Google yang diimpor)
- Semua simulasi di sisi klien; tidak memerlukan backend atau jaringan kecuali tautan referensi eksternal

---

## Kriteria penerimaan (ringkasan)

- Desain: editorial modern × Nature Pixel, palet warna konsisten, tipografi hierarkis
- Presentasi: 24 slide, 16:9, navigasi prev/next, progres, counter, TOC, fullscreen
- Interaktif: simulasi pipeline, rollback, kuis berskor, demo kode salin, semua dilabeli simulasi
- Teknis: ES module, tombol tidak menangkap saat mengetik, reveal animasi hormati prefers-reduced-motion
- Konten: materi CI/CD web & mobile sesuai Sistem Terdistribusi, referensi IBM + GitHub Docs, catatan penggunaan AI

---

## Anggota Kelompok 4

1. Yudhistira Empi
2. Asmaratungga Avenda Darma Putra
3. Eka Yuvita sari Diningrum
4. Hikmah Nutriana
5. M. Adzhahabi Putra Darmawan
6. Moh Farhan Ali
7. Fera Adelia

Mata kuliah: Sistem Terdistribusi (3 SKS) — Pertemuan 12 — Informatika, ITSK RS dr. Soepraoen Malang.
