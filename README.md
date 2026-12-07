# Navera Creative Digital: Landing Page

## Cara menjalankan
1. Pastikan Node.js sudah terpasang (disarankan versi 18 atau lebih baru).
2. Buka terminal di folder ini, lalu jalankan:

       npm install
       npm run dev

3. Buka alamat yang muncul di terminal (biasanya http://localhost:5173).

## Build untuk dikumpulkan / di-hosting
    npm run build

Hasilnya ada di folder `dist/`.

## Mengisi kontak
Edit file `src/kontak.js`: isi nomor WhatsApp (diawali 62), email, dan username Instagram.

## Struktur
- `index.html`   : isi halaman
- `src/style.css`: seluruh gaya
- `src/main.js`  : mengaktifkan tombol kontak
- `src/assets/`  : logo dan gambar portofolio

Catatan: font (Manrope dan JetBrains Mono) dimuat dari Google Fonts, jadi perlu koneksi internet.
