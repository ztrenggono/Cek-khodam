# Portal Cek Khodam

Portal web interaktif untuk mengungkap khodam penuntunmu dengan gaya mistis modern. Dibangun menggunakan HTML, TailwindCSS CDN, dan JavaScript dengan dukungan SweetAlert2, tsParticles, dan Animate.css.

## Fitur Utama
- Landing page bertema portal mistis dengan tipografi dekoratif dan latar partikel interaktif.
- Form ritual yang memvalidasi nama, menampilkan loading animasi, dan memanggil khodam acak dengan detail aura.
- Pop-up hasil menggunakan SweetAlert2 lengkap dengan animasi masuk/keluar dan emoji tematik.
- Tombol `Reset Portal` untuk mengulangi ritual tanpa memuat ulang halaman.
- Responsif di berbagai ukuran layar dengan fallback untuk pengguna preferensi reduced motion.

## Struktur Proyek
- `index.html` – Markup utama dan pemanggilan resource CDN.
- `styles.css` – Styling kustom bertema glassmorphism dan kontrol UI.
- `app.js` – Logika pemanggilan khodam, kontrol interaksi, dan inisialisasi tsParticles.

## Cara Menjalankan
- Buka langsung file `index.html` di perambaan modern (Chrome, Edge, Firefox, Safari) dengan koneksi internet aktif untuk memuat CDN.
- Masukkan nama lengkap, tekan `Mulai Ritual`, dan tunggu animasi pemanggilan selama 2 detik untuk melihat khodammu.

## Kustomisasi
- Tambahkan atau ubah daftar khodam di `app.js` pada konstanta `khodamNames` dan `khodamDetails`.
- Sesuaikan intensitas partikel di bagian `tsParticles.load` dalam `app.js` bila diperlukan untuk performa.
- Ubah tema warna dan elemen dekoratif melalui variabel CSS dan kelas di `styles.css`.

## Lisensi
Proyek ini bersifat bebas digunakan untuk keperluan pribadi atau eksperimen. Silakan sertakan atribusi bila didistribusikan ulang.
