# ClimbGear - Aplikasi Rental Perlengkapan Pendakian

ClimbGear adalah aplikasi berbasis web yang dirancang untuk mengelola penyewaan perlengkapan pendakian gunung, menghubungkan pelanggan (pendaki) dengan pemilik toko persewaan perlengkapan. Aplikasi ini menyederhanakan proses penyewaan, pemantauan status perlengkapan, dan pengelolaan pembayaran.

## Fitur Utama

- **Antarmuka pengguna modern** mirip dengan rentalcars.com
- **Dua peran pengguna**: Pelanggan dan Pemilik
- **Sistem login dan registrasi** yang aman
- **Manajemen perlengkapan** lengkap (tambah, edit, hapus)
- **Fungsi pencarian dan penyaringan** perlengkapan
- **Sistem pembayaran** dengan berbagai metode (Transfer Bank, COD, QRIS)
- **Pembuatan invoice digital** dalam format PDF
- **Upload foto produk** oleh pemilik
- **Manajemen reservasi** dan status perlengkapan
- **Responsive design** untuk semua ukuran layar

## Teknologi yang Digunakan

- HTML5
- CSS3 (dengan Bootstrap 5)
- JavaScript (ES6+)
- Font Awesome (ikon)
- jsPDF (pembuatan PDF)
- html2canvas (konversi elemen ke gambar)

## Struktur Proyek

```
ClimbGear-HTML/
├── index.html                 # Halaman utama dengan hero section modern
├── equipment.html             # Halaman daftar dan penyaringan perlengkapan
├── login.html                 # Antarmuka login pengguna
├── register.html              # Antarmuka pendaftaran pengguna
├── rent.html                  # Formulir pemesanan perlengkapan
├── payment.html               # Halaman pemrosesan pembayaran
├── payment_confirmation.html  # Halaman konfirmasi pembayaran
├── invoice.html               # Pembuatan invoice dan unduh PDF
├── customer_dashboard.html    # Dasbor khusus pelanggan
├── add_equipment.html         # Halaman upload perlengkapan oleh pemilik
├── edit_equipment.html        # Halaman edit perlengkapan oleh pemilik
├── owner_dashboard.html       # Dasbor khusus pemilik
├── css/
│   └── style.css             # Stylesheet utama
├── js/
│   └── main.js               # Fungsionalitas utama JavaScript
├── images/                   # Aset gambar
└── db_schema.sql             # Skema database MySQL
```

## Cara Menjalankan Aplikasi

1. Clone atau download repositori ini
2. Buka file `index.html` di browser web Anda
3. Untuk penggunaan lengkap, pastikan semua file terkait ada di direktori yang sesuai

## Akun Default

### Owner (Pemilik)
- Username: `owner`
- Password: `owner123`
- Email: `owner@climbgear.com`

### Customer (Pelanggan)
- Username: `customer`
- Password: `customer123`
- Email: `customer@climbgear.com`

### Super Admin (Legacy)
- Username: `admin`
- Password: `admin123`

## Fungsi Berdasarkan Peran

### Pemilik
- Upload dan mengelola perlengkapan
- Menyetujui permintaan penyewaan
- Mengelola inventaris perlengkapan
- Mengedit detail perlengkapan

### Pelanggan
- Menjelajah dan menyewa perlengkapan
- Mengelola riwayat penyewaan
- Mengunduh invoice

## Fitur Pembayaran

Aplikasi ini mendukung tiga metode pembayaran:
- **Transfer Bank**: Menampilkan detail rekening untuk pembayaran
- **Cash on Delivery (COD)**: Pembayaran saat pengambilan perlengkapan
- **QRIS**: Pembayaran melalui kode QR

## Sistem Invoice

- Template invoice profesional
- Fungsionalitas unduh PDF menggunakan jsPDF dan html2canvas
- Detail transaksi lengkap
- Area tanda tangan untuk pelanggan dan pemilik

## Fitur Upload Gambar

Pemilik dapat:
- Upload gambar perlengkapan dengan drag & drop
- Pratinjau gambar sebelum upload
- Validasi ukuran dan tipe file

## Desain Responsif

Aplikasi ini sepenuhnya responsif dan dapat diakses dari:
- Desktop
- Tablet
- Ponsel cerdas

## Database

Aplikasi ini menggunakan skema database MySQL yang mencakup:
- Tabel `users`: Informasi dan peran pengguna
- Tabel `equipment_categories`: Kategori perlengkapan
- Tabel `equipment`: Item perlengkapan individu
- Tabel `reservations`: Rekam reservasi penyewaan
- Tabel `payments`: Rekam transaksi pembayaran

## Kontribusi

Kontribusi sangat dihargai. Jika Anda ingin berkontribusi terhadap pengembangan aplikasi ini:

1. Fork repositori ini
2. Buat branch fitur baru (`git checkout -b fitur/AwesomeFeature`)
3. Commit perubahan Anda (`git commit -m 'Add some AwesomeFeature'`)
4. Push ke branch (`git push origin fitur/AwesomeFeature`)
5. Buka Pull Request

## Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT - lihat file [LICENSE](LICENSE) untuk detail lebih lanjut.

## Dukungan

Jika Anda menemukan masalah atau memiliki pertanyaan tentang aplikasi ini, silakan buka issue di repositori ini.