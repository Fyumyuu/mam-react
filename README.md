# MAM — Makan Area Mahasiswa

MAM adalah demonstrasi website direktori tempat makan di sekitar kampus. Proyek ini dibuat untuk **PT M9 — Proyek Vite + React** (lanjutan dari versi HTML/CSS/JS Tugas 2, tersimpan pada tag `tugas-2`).

Fokus MAM adalah membantu mahasiswa melihat contoh informasi tempat makan, mencari berdasarkan nama tempat atau menu, memfilter berdasarkan kisaran harga, membaca informasi detail, dan melihat ilustrasi lokasi. MAM **bukan** aplikasi pemesanan makanan atau layanan pesan antar.

## Fitur yang tersedia

- Header dan navigasi utama dengan tautan ke halaman Jelajah dan Pencarian.
- Beranda dengan kolom pencarian dan daftar contoh tempat makan.
- Pencarian berdasarkan nama tempat atau kata kunci menu.
- Filter kategori (Semua, Nasi, Mie).
- Filter harga minimum dan maksimum, termasuk pilihan rentang cepat.
- Validasi ketika harga minimum lebih besar daripada harga maksimum.
- Halaman hasil pencarian dengan jumlah hasil dan opsi menghapus filter.
- Halaman detail berisi contoh menu, harga, jam operasional, dan perkiraan jarak.
- Halaman peta skematis sebagai ilustrasi, bukan peta atau navigasi sungguhan.
- Navigasi antarhalaman menggunakan URL hash, misalnya `#cari`, `#hasil`, `#tempat/warung-nasi-sela`, dan `#peta/warung-nasi-sela`.
- Tampilan responsif dengan pendekatan mobile-first.

## Teknologi

React, Vite, JavaScript, CSS, dan Google Fonts (Fraunces, IBM Plex Sans).

## Struktur proyek

```text
src/
├── components/   # FoodDirectory, Header, SearchBar, CategoryFilter, FoodList, FoodCard, dll.
├── pages/        # Beranda, Pencarian, Hasil, Detail, Peta
├── data/         # Data contoh tempat makan
├── utils/        # Filter dan format harga
├── App.jsx
├── main.jsx
└── styles.css
docs/LAPORAN-M9.md
```

## Cara menjalankan

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev
```

Buka alamat yang tampil di terminal (biasanya `http://localhost:5173`). Untuk build produksi: `npm run build`.

## Cara mencoba fitur

1. Pada Beranda, masukkan nama tempat atau menu pada kolom pencarian, lalu tekan Enter.
2. Klik ikon filter untuk membuka Pencarian & Filter.
3. Masukkan harga minimum dan/atau maksimum, atau pilih salah satu rentang cepat.
4. Klik **Terapkan Filter** untuk melihat Hasil Pencarian.
5. Pilih salah satu tempat untuk membuka Detail Tempat Makan.
6. Klik **Lihat lokasi & arah** untuk membuka halaman peta ilustratif.
7. Gunakan tombol **Kembali** untuk kembali ke halaman sebelumnya dalam alur MAM.

## Catatan data dan batasan demonstrasi

Seluruh nama tempat makan, harga, menu, jam operasional, jarak, alamat, dan ilustrasi peta pada proyek ini adalah **data contoh/ilustrasi** yang ditulis di `src/data/places.js`. Data tersebut bukan informasi usaha nyata, bukan data hasil survei 17 responden, dan bukan kutipan wawancara mahasiswa. Halaman peta tidak menunjukkan lokasi maupun rute aktual. Tombol petunjuk arah hanya menampilkan keterangan bahwa fungsi navigasi nyata belum tersedia.

Proyek ini belum menggunakan backend atau basis data. Data contoh disimpan sebagai array JavaScript dan pencarian/filter berjalan di browser. Tidak ada data pribadi pengguna yang dikumpulkan atau dikirim ke server.

## Aksesibilitas dan responsivitas

- Menggunakan elemen semantik seperti `header`, `nav`, `main`, `section`, `form`, dan `footer`.
- Menyediakan tautan lewati navigasi (*skip link*) dan indikator fokus keyboard.
- Label, status, serta beberapa keterangan antarmuka disediakan untuk membantu teknologi bantu.
- Layout menyesuaikan lebar layar dan menghormati preferensi `prefers-reduced-motion`.

Ini merupakan upaya dasar aksesibilitas, bukan klaim bahwa aplikasi telah lulus audit WCAG.
