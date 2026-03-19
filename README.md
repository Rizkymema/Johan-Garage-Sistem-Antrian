# Johan Garage Monitoring Servis Pintar

Aplikasi monitoring servis bengkel real-time berbasis Next.js untuk menampilkan status pekerjaan mekanik, notifikasi panggilan pelanggan, serta panel admin dalam satu halaman.

Cocok untuk ditampilkan di layar TV/LCD area tunggu agar pelanggan mendapatkan informasi servis yang jelas, modern, dan mudah dipantau.

## Fitur Utama

- Dashboard monitoring servis real-time untuk beberapa workstation mekanik.
- Status servis visual: tersedia, menunggu, dikerjakan, pengecekan, selesai.
- Panel admin untuk input pelanggan dan pengaturan teks berjalan.
- Notifikasi panggilan pelanggan dengan highlight kartu mekanik.
- Audio chime + Text-to-Speech (Bahasa Indonesia) saat panggilan aktif.
- Splash screen animatif saat aplikasi dibuka.
- Shortcut admin cepat via keyboard (`Ctrl + Shift + A`) atau tombol panel.
- UI responsif dan siap dipakai di desktop maupun layar besar.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Zustand (state management)
- Framer Motion (animation)

## Struktur Proyek

```text
app/
  components/
    AdminPanel.tsx
    HeaderBar.tsx
    MechanicCard.tsx
    NotificationPopup.tsx
    SplashScreen.tsx
  data/
    workstationSeeds.ts
  store/
    useMonitoringStore.ts
  types/
    monitoring.ts
  utils/
    announcementAudio.ts
    monitoringData.ts
    monitoringMessage.ts
  globals.css
  layout.tsx
  page.tsx
public/
  logo.png
```

## Cara Menjalankan Lokal

### 1. Install dependency

```bash
npm install
```

### 2. Jalankan mode development

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`.

## Scripts

```bash
npm run dev     # Menjalankan Next.js di mode development
npm run lint    # Menjalankan linting
npm run build   # Build production
npm run start   # Menjalankan hasil build production
```

## Cara Pakai Singkat

1. Buka aplikasi di browser.
2. Masuk ke panel admin lewat:
   - Tombol admin di pojok kanan atas, atau
   - Shortcut keyboard `Ctrl + Shift + A`, atau
   - Double click area header.
3. Tambahkan data pelanggan (nama, kendaraan, keluhan).
4. Lakukan panggil pelanggan dari panel kontrol admin (bagian **Panggil Pelanggan**) atau dari kartu mekanik.
5. Selesaikan servis setelah pekerjaan selesai.
6. Ubah teks berjalan dan aktif/nonaktifkan suara sesuai kebutuhan operasional.

## Catatan Audio Browser

Fitur suara memakai Web Audio API dan Speech Synthesis (TTS). Pada sebagian browser, suara baru aktif setelah interaksi pertama pengguna (klik/tap) karena kebijakan autoplay.

## Status Proyek

Siap digunakan sebagai dashboard internal Johan Garage dan mudah dikembangkan untuk integrasi backend/API di tahap berikutnya.

## Lisensi

Untuk penggunaan internal Johan Garage.
Jika ingin dipublikasikan sebagai open source, tambahkan file `LICENSE` sesuai lisensi yang dipilih.
