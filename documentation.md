# Dokumentasi Aplikasi ClimbGear

## Gambaran Umum
ClimbGear adalah aplikasi berbasis web untuk mengelola penyewaan perlengkapan pendakian gunung, menghubungkan pelanggan (pendaki) dengan pemilik (toko persewaan perlengkapan). Aplikasi ini menyederhanakan proses penyewaan, pemantauan status perlengkapan, dan pengelolaan pembayaran.

## Struktur File
```
ClimbGear-HTML/
├── index.html                 # Halaman utama dengan fungsionalitas pencarian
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

## Deskripsi File

### File HTML

1. **index.html**
   - **Tujuan**: Halaman utama untuk aplikasi ClimbGear
   - **Fitur-fitur**:
     - Bagian hero dengan deskripsi aplikasi
     - Formulir pencarian perlengkapan seperti rentalcars.com
     - Tampilan perlengkapan unggulan
     - Bagian cara kerja
     - Navigasi dan footer
   - **Elemen Kunci**:
     - Formulir pencarian dengan pemilih tanggal dan kategori
     - Desain responsif berbasis Bootstrap
     - Ikon Font Awesome untuk penguatan visual

2. **equipment.html**
   - **Tujuan**: Halaman daftar dan penyaringan perlengkapan
   - **Fitur-fitur**:
     - Tombol penyaringan kategori
     - Tampilan kartu perlengkapan
     - Tampilan grid responsif
     - Penanganan pesan tidak ada hasil
   - **Elemen Kunci**:
     - Fungsionalitas penyaringan berdasarkan kategori
     - Kartu perlengkapan dengan gambar, deskripsi, harga
     - Indikator status ketersediaan
     - Tombol sewa sekarang untuk pengguna yang telah login

3. **login.html**
   - **Tujuan**: Antarmuka autentikasi pengguna
   - **Fitur-fitur**:
     - Bidang username/email dan password
     - Validasi formulir
     - Pengalihan dasbor berbasis peran
     - Pesan kesalahan
   - **Elemen Kunci**:
     - Formulir aman dengan validasi
     - Deteksi peran pengguna
     - Pengalihan dasbor berdasarkan peran
     - Pembuatan akun admin default

4. **register.html**
   - **Tujuan**: Antarmuka pendaftaran pelanggan baru
   - **Fitur-fitur**:
     - Formulir pendaftaran dengan beberapa bidang
     - Konfirmasi password
     - Validasi formulir
     - Pemeriksaan duplikasi username/email
     - Penetapan peran pelanggan
   - **Elemen Kunci**:
     - Validasi untuk bidang yang diperlukan
     - Validasi kecocokan password
     - Pemeriksaan duplikasi pengguna
     - Penetapan otomatis peran pelanggan

5. **rent.html**
   - **Tujuan**: Detail dan formulir pemesanan perlengkapan
   - **Fitur-fitur**:
     - Tampilan detail perlengkapan
     - Pemilihan tanggal dengan validasi
     - Perhitungan biaya penyewaan
     - Pengalihan ke halaman pembayaran
   - **Elemen Kunci**:
     - Pemilihan tanggal dengan perhitungan biaya dinamis
     - Tampilan informasi perlengkapan
     - Validasi formulir

6. **payment.html**
   - **Tujuan**: Pemrosesan pembayaran dengan beberapa opsi
   - **Fitur-fitur**:
     - Beberapa metode pembayaran (Transfer Bank, COD, QRIS)
     - Tampilan detail pembayaran
     - Ringkasan pesanan
     - Konfirmasi pembayaran
   - **Elemen Kunci**:
     - Pemilihan metode pembayaran
     - Tampilan detail rekening
     - Tampilan kode QR
     - Bagian ringkasan pesanan

7. **payment_confirmation.html**
   - **Tujuan**: Konfirmasi pembayaran dan detail reservasi
   - **Fitur-fitur**:
     - Tampilan detail reservasi
     - Status pembayaran
     - Informasi langkah selanjutnya
     - Akses invoice
   - **Elemen Kunci**:
     - ID dan status reservasi
     - Informasi perlengkapan dan penyewaan
     - Tautan unduh invoice

8. **invoice.html**
   - **Tujuan**: Pembuatan invoice detail dan unduh PDF
   - **Fitur-fitur**:
     - Tampilan invoice lengkap
     - Fungsionalitas unduh PDF
     - Pemformatan profesional
     - Area tanda tangan
   - **Elemen Kunci**:
     - Templat invoice profesional
     - Fungsionalitas pembuatan PDF
     - Tombol unduh
     - Detail transaksi lengkap

9. **customer_dashboard.html**
   - **Tujuan**: Dasbor khusus pelanggan
   - **Fitur-fitur**:
     - Tampilan informasi pengguna
     - Tabel riwayat penyewaan
     - Fungsionalitas logout
     - Opsi manajemen penyewaan
     - Akses invoice untuk setiap penyewaan
   - **Elemen Kunci**:
     - Pemeriksaan sesi menggunakan localStorage
     - Tampilan data penyewaan
     - Indikator status untuk reservasi
     - Tautan lihat/unduh invoice

10. **add_equipment.html**
   - **Tujuan**: Halaman upload dan manajemen perlengkapan oleh pemilik
   - **Fitur-fitur**:
     - Formulir detail perlengkapan (nama, deskripsi, kategori, harga, dll.)
     - Fungsionalitas upload gambar dengan dukungan drag & drop
     - Pratinjau gambar
     - Pemilihan status perlengkapan
     - Pedoman foto
   - **Elemen Kunci**:
     - Area upload gambar drag and drop
     - Fungsionalitas pratinjau gambar
     - Validasi formulir perlengkapan
     - Penyimpanan sisi klien untuk perlengkapan yang diupload

11. **edit_equipment.html**
   - **Tujuan**: Antarmuka edit perlengkapan oleh pemilik
   - **Fitur-fitur**:
     - Formulir untuk mengedit detail perlengkapan yang ada
     - Fungsionalitas upload gambar dengan dukungan drag & drop
     - Pratinjau gambar untuk gambar saat ini dan baru
     - Pemilihan status perlengkapan
   - **Elemen Kunci**:
     - Formulir edit detail perlengkapan
     - Area upload gambar dengan pratinjau
     - Tampilan gambar saat ini
     - Fungsionalitas batal dan simpan

12. **owner_dashboard.html**
   - **Tujuan**: Dasbor khusus pemilik untuk manajemen perlengkapan
   - **Fitur-fitur**:
     - Manajemen inventaris perlengkapan
     - Manajemen permintaan penyewaan
     - Fungsionalitas pencarian perlengkapan
     - Manajemen status perlengkapan
     - Konfirmasi/pembatalan permintaan penyewaan
     - Alur kerja persetujuan reservasi
   - **Elemen Kunci**:
     - Tabel perlengkapan dengan gambar
     - Tabel permintaan penyewaan
     - Opsi edit/hapus perlengkapan
     - Persetujuan/pembatalan permintaan penyewaan
     - Kemampuan pembaruan status

# File superadmin_dashboard.html has been removed as SuperAdmin role has been removed

### File CSS

14. **css/style.css**
   - **Tujuan**: Stylesheet utama untuk aplikasi
   - **Fitur-fitur**:
     - Variabel CSS kustom untuk tema konsisten
     - Desain responsif untuk semua ukuran layar
     - Styling kartu dan tombol
     - Styling elemen formulir
     - Efek animasi dan transisi
   - **Elemen Kunci**:
     - Skema warna kustom (biru utama)
     - Layout grid responsif
     - Efek hover dan transisi
     - Styling scrollbar kustom
     - Styling zona drag & drop untuk upload gambar
     - Styling pemilihan metode pembayaran

### File JavaScript

15. **js/main.js**
   - **Tujuan**: Fungsionalitas utama JavaScript
   - **Fitur-fitur**:
     - Manajemen data perlengkapan
     - Fungsionalitas pencarian dan penyaringan
     - Validasi dan penanganan formulir
     - Tampilan data dasbor
     - Simulasi sesi
     - Fungsionalitas upload gambar
     - Operasi CRUD perlengkapan
     - Pemrosesan pembayaran
     - Pembuatan invoice
     - Pemeriksaan otentikasi dan peran
     - Fungsi manajemen pengguna
   - **Elemen Kunci**:
     - Array data perlengkapan contoh
     - Fungsi membuat dan menampilkan kartu perlengkapan
     - Format mata uang
     - Utilitas format tanggal
     - Format nama kategori
     - Manajemen data penyewaan
     - Penanganan upload gambar drag & drop
     - Fungsi pembuatan dan manajemen perlengkapan
     - Persistensi data localStorage
     - Fungsi pemeriksaan sesi dan peran
     - Fungsionalitas pembuatan PDF
     - Fungsi manajemen pengguna
     - Validasi otentikasi

### File Database

16. **db_schema.sql**
    - **Tujuan**: Definisi skema database MySQL
    - **Tabel-tabel**:
      - `users`: Menyimpan informasi dan peran pengguna
      - `equipment_categories`: Definisi kategori perlengkapan
      - `equipment`: Item perlengkapan individu
      - `reservations`: Rekam reservasi penyewaan
      - `payments`: Rekam transaksi pembayaran
    - **Elemen Kunci**:
      - Hubungan foreign key yang tepat
      - ENUM status untuk perlengkapan dan reservasi
      - Data contoh default (pengguna admin dan kategori)
      - Indeks kinerja

## Cara Aplikasi Bekerja

### Manajemen Peran dan Akun Pengguna
  - Bisa membuat akun pemilik
  - Bisa mereset password pengguna
  - Bisa mengubah peran pengguna
  - Bisa menghapus pengguna (kecuali diri sendiri)
  - Login default: username='admin', password='admin123'
- **Pemilik**: Pemilik usaha persewaan perlengkapan
  - Bisa upload dan mengelola perlengkapan
  - Bisa menyetujui permintaan penyewaan
  - Bisa mengelola inventaris perlengkapan mereka
- **Pelanggan**: Pengguna akhir yang menyewa perlengkapan
  - Bisa menjelajah dan menyewa perlengkapan
  - Bisa mengelola riwayat penyewaan mereka
  - Bisa mengunduh invoice

### Struktur Frontend
- Aplikasi menggunakan HTML5, CSS3, dan JavaScript (ES6)
- Bootstrap 5 untuk tata letak dan komponen UI responsif
- Font Awesome untuk ikon
- Properti CSS kustom untuk tema
- LocalStorage untuk simulasi sesi dan persistensi data sederhana

### Alur Data
1. Akun pengguna disimpan di localStorage dengan peran
2. Data perlengkapan disimpan di array JavaScript dan dipersistensikan di localStorage
3. Penyaringan dan pencarian dilakukan sisi klien
4. Pengiriman formulir ditangani dengan validasi sisi klien
5. Autentikasi pengguna divalidasi terhadap pengguna yang disimpan di localStorage
6. Upload gambar ditangani sisi klien (dengan localStorage untuk demo)
7. Data reservasi disimpan di localStorage
8. Pemrosesan pembayaran disimulasikan dengan penyimpanan sisi klien

### Manajemen Sesi
- Memperbaiki masalah di mana pengguna logout saat melihat perlengkapan
- Meningkatkan persistensi sesi menggunakan localStorage
- Menambahkan kontrol akses berbasis peran (pelanggan, pemilik, admin)
- Menambahkan fungsionalitas logout yang tepat
- Menambahkan fungsi manajemen sesi pengguna

### Manajemen Akun
- SuperAdmin bisa membuat akun pemilik melalui superadmin_dashboard.html
- Pelanggan bisa mendaftar melalui register.html (diberi peran Pelanggan secara default)
- SuperAdmin bisa mengelola semua pengguna (lihat, edit peran, reset password, hapus)
- Fungsionalitas reset password dengan validasi panjang minimum
- Pemeriksaan duplikasi pengguna saat pendaftaran

### Pemrosesan Pembayaran
- Beberapa metode pembayaran diimplementasikan:
  - Transfer Bank: Menampilkan detail rekening untuk pembayaran
  - Cash on Delivery (COD): Pembayaran saat pengambilan perlengkapan
  - QRIS: Opsi pembayaran kode QR
- Pelacakan status pembayaran (pending, confirmed, cancelled)
- Alur kerja konfirmasi penyewaan

### Pembuatan Invoice
- Templat invoice profesional
- Fungsionalitas unduh PDF menggunakan jsPDF dan html2canvas
- Tampilan detail transaksi lengkap
- Area tanda tangan untuk pelanggan dan pemilik

### Desain Responsif
- Aplikasi sepenuhnya responsif menggunakan sistem grid Bootstrap
- CSS kustom memastikan styling yang tepat di mobile, tablet, dan desktop
- Elemen yang ramah sentuhan untuk perangkat mobile

### Fungsionalitas Upload Gambar
- Pemilik bisa upload gambar untuk perlengkapan mereka melalui add_equipment.html
- Fitur fungsionalitas drag & drop dan pemilihan file
- Gambar dipratinjau sebelum pengiriman
- File divalidasi untuk ukuran dan tipe
- Untuk tujuan demo, gambar dirujuk dengan nama (dalam aplikasi nyata, ini akan disimpan di server)

## Penjelasan Skema Database

### Tabel Users
- Menyimpan semua pengguna (Pelanggan, Pemilik, Super Admin)
- Berisi informasi otentikasi
- Mencatat detail kontak pengguna
- Menyimpan peran pengguna

### Tabel Equipment Categories
- Mendefinisikan berbagai tipe perlengkapan
- Memungkinkan manajemen perlengkapan yang terorganisir

### Tabel Equipment
- Item perlengkapan individu
- Terhubung ke pemilik dan kategori
- Melacak harga, deposit, dan status ketersediaan
- Menyimpan referensi path gambar

### Tabel Reservations
- Rekam penyewaan perlengkapan
- Terhubung ke pelanggan dan perlengkapan spesifik
- Melacak periode penyewaan dan status

### Tabel Payments
- Rekam transaksi keuangan
- Terhubung ke reservasi
- Melacak status dan metode pembayaran

## Instruksi Setup

1. Buat database menggunakan skema di `db_schema.sql`
2. Siapkan server web yang bisa menyajikan file HTML statis
3. Tempatkan semua file di root dokumen server web Anda
4. Akses aplikasi melalui browser web Anda
   - Username: admin
   - Password: admin123
6. Untuk fungsionalitas upload gambar bekerja di lingkungan nyata, implementasikan API upload gambar backend
7. Untuk pemrosesan pembayaran bekerja di produksi, implementasikan integrasi pembayaran backend

## Catatan Integrasi API
Untuk aplikasi produksi, JavaScript akan terhubung ke endpoint API backend bukan menggunakan data statis. API akan menangani:
- Otentikasi dan otorisasi pengguna
- Manajemen perlengkapan
- Pemrosesan reservasi
- Pemrosesan pembayaran
- Pembaruan ketersediaan real-time
- Upload dan penyimpanan gambar aman
- Pembuatan PDF sisi server
- Manajemen peran pengguna
- Hashing password dan keamanan

## Pertimbangan Keamanan
- Dalam aplikasi nyata, operasi sensitif akan ditangani sisi server
- Password harus di-hash dengan benar menggunakan bcrypt atau sejenisnya
- Validasi input harus terjadi di sisi klien dan server
- Manajemen sesi harus menggunakan metode sisi server yang aman
- Upload gambar harus memerlukan validasi dan pemindaian virus
- Path file harus disanitasi untuk mencegah traversal direktori
- Informasi pembayaran harus diproses melalui gateway pembayaran aman
- Kontrol akses berbasis peran harus diberlakukan sisi server
- Reset password harus menyertakan langkah verifikasi (email, SMS, dll.)