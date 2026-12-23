# Bara & Setiani — 2.5D Interactive Wedding Invitation

Undangan pernikahan interaktif **2.5D Side-Scrolling** bertema **Harvest Moon × Arabian Oasis** untuk **Bara & Setiani**, dibangun menggunakan React, TypeScript, Tailwind CSS, dan Framer Motion.

## Fitur Utama

- **Dual Tema Hidup (`☀ Siang` ↔ `🌙 Malam`) dengan Musik & Pedesaan Berbeda**:
  - **Mode Siang (*Morning Meadow*)**: Langit biru cerah berawan bergerak, sinar matahari, kubah Arab cerah & bukit hijau, kincir angin *Harvest Moon* berputar, pagar kayu & bunga liar, kelopak bunga 2.5D, serta melodi pedesaan ceria bawaan.
  - **Mode Malam (*Oasis Lullaby*)**: Lembah oasis senja berbintang dengan bulan sabit, lentera Fanoos berpendar hangat, kunang-kunang 2.5D, serta melodi Arabian Hijaz yang syahdu.
  - Mendukung 2 slot MP3 kustom terpisah (`customMusicDayUrl` & `customMusicNightUrl`) di `src/config/weddingData.ts`.
- **Konsep 2.5D Multi-Layer Parallax Diorama**:
  - Kedalaman visual berlapis (*Z-depth planes*): latar lembah oasis berkabut, siluet pepohonan & kubah Arab, panggung diorama tanah berlumut & perapian bawah tanah (*cutaway*), lentera Fanoos berpendar, hingga partikel kunang-kunang 2.5D.
  - Efek **2.5D Camera Tilt** interaktif (dapat diaktifkan/dinonaktifkan dari toolbar).
- **Mode Tampilan Ganda (Desktop 2.5D & Phone Frame)**:
  - Tampilan responsif penuh di ponsel, serta tombol switch instan di desktop antara **Desktop 2.5D Widescreen** dan **Phone Frame Mockup** (dengan seluruh kontrol dan modal terkunci rapi di dalam layar ponsel).
- **Galeri 2.5D Interaktif**:
  - Tersedia 2 mode tampilan: **2.5D Spatial Coverflow Stage** dan **2.5D Depth Tilt Grid**, lengkap dengan efek paralaks berlapis (*multi-layer Z-depth*), kilau spekular dinamis, dan **2.5D Lightbox**.
- **7 Stasiun Desa Interaktif**:
  1. **Kotak Surat**: Sapaan personal tamu (`?to=Nama+Tamu`), kaligrafi Bismillah & QS. Ar-Rum: 21.
  2. **Sahabat Desa**: Ayam & kucing pixel berpatroli khas Harvest Moon (bisa diklik!).
  3. **Papan Pengumuman**: Tab **Galeri 2.5D** & **Kisah Cinta** (4 bab).
  4. **Kru Acara**: Countdown Timer live, jadwal Akad & Walimatul Ursy, Google Maps, tombol **Google Calendar / Unduh `.ICS`**, dan form **RSVP**.
  5. **Peti Hadiah**: Tab filter (*Semua, Patungan, Amplop Digital, Kirim Kado*), tombol **Salin** rekening, preview QRIS, dan salin alamat kado.
  6. **Paviliun Arabesque (Bara & Setiani)**: Profil mempelai dengan karakter pixel-art kustom Bara & Setiani bernuansa pengantin Arabic.
  7. **Dinding Doa & Ucapan**: Form kirim doa + daftar ucapan tamu.
- **Fitur Tambahan**:
  - **Generator Link Tamu Undangan (`?to=Nama+Tamu`)** + tombol langsung kirim ke WhatsApp.
  - **Mini-Map Lompat Cepat**, kontrol **Scroll / Drag / Tombol Panah / Keyboard (`←` `→`, `A` `D`, `Enter`, `Esc`)**, dan **Ganti Karakter (`♂ ♀`)**.
  - **Musik Latar Bawaan (Web Audio API)** bernuansa Arabian Oasis × Harvest Moon (tanpa file eksternal) + dukungan file MP3 kustom.

## Cara Mengubah Konten Undangan

Seluruh data placeholder (nama mempelai, orang tua, tanggal acara, lokasi Maps, kisah cinta, galeri, rekening bank, alamat kado, ucapan awal, serta link musik MP3 kustom) terpusat di satu file:

```text
src/config/weddingData.ts
```

Aset gambar tersimpan di:

```text
public/assets/images/
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build untuk produksi:

```bash
npm run build
npm run preview
```

## Deployment Otomatis ke GitHub Pages

Repository ini sudah dilengkapi workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
Aktifkan **Settings → Pages → Source: GitHub Actions** pada repository GitHub Anda, lalu setiap `git push` ke branch `main` akan otomatis men-deploy undangan ke GitHub Pages.
