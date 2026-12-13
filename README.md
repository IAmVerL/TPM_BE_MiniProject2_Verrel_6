# Pos Temu Kampus

Mini Project 2 Back End BNCC · Verrel · Kelas 6  
Nama repository: `TPM_BE_MiniProject2_Verrel_6`

Aplikasi pendataan barang hilang dan ditemukan di kampus. Form, daftar laporan, serta tombol Edit dan Hapus berasal dari Pos Temu Kampus Week 1. Pada Week 2, form juga mencatat kategori barang. Browser memanggil REST API Express dengan `fetch()`, lalu Prisma membaca atau menulis data di MySQL.

## Menjalankan di Windows dengan VS Code

Siapkan Node.js 22.12+ (disarankan Node.js 24 LTS) dan MySQL Server 8.x yang sudah berjalan. Buka folder yang berisi `package.json` di VS Code.

1. Di MySQL Workbench atau klien MySQL, buat database menggunakan akun lokal yang berhak membuat tabel.

   ```sql
   CREATE DATABASE IF NOT EXISTS pos_temu_kampus CHARACTER SET utf8mb4;
   ```

2. Buka terminal PowerShell di VS Code. Jika baru mengunduh dari GitHub, buat file konfigurasi dengan perintah berikut. ZIP sudah berisi salinan contoh bernama `.env`.

   ```powershell
   Copy-Item .env.example .env
   ```

3. Buka `.env`, lalu isi username, password, host, dan port MySQL milikmu. Misalnya, untuk akun lokal bernama `root` dengan password `contoh123`:

   ```dotenv
   DATABASE_URL="mysql://root:contoh123@127.0.0.1:3306/pos_temu_kampus"
   ```

   Jika password berisi karakter khusus, gunakan URL encoding, misalnya `%40` untuk `@`. Untuk akun lokal dengan password kosong, formatnya `mysql://root@127.0.0.1:3306/pos_temu_kampus`.

4. Jalankan perintah berikut satu per satu dari terminal. Migrasi membuat tabel, sedangkan seed mengisi 4 kategori dan 20 laporan saat tabel laporan masih kosong.

   ```powershell
   npm ci
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   npm start
   ```

5. Buka [Pos Temu Kampus](http://localhost:3000). Untuk pemakaian berikutnya cukup nyalakan MySQL dan jalankan `npm start`.

Jika muncul pesan Prisma `P1001`, pastikan layanan MySQL aktif dan host serta port di `.env` sesuai. Untuk `P1000`, periksa kredensial MySQL.

## Cara mencoba

Tambahkan “Payung hitam” di lantai 2 dengan status Hilang dan kategori Barang pribadi. Muat ulang halaman untuk melihat laporan tersimpan. Klik Edit, ubah status menjadi Ditemukan, simpan, lalu coba Hapus. Saat sinkronisasi berlangsung, halaman menampilkan status dan menonaktifkan tombol sementara. Tombol Muat ulang dapat dipakai untuk mencoba lagi setelah koneksi pulih.

Express menyajikan HTML dan API di port yang sama. Untuk mencoba CORS dengan ekstensi Live Server, jalankan backend di port 3000 lalu buka `public/index.html` dengan Live Server pada `http://127.0.0.1:5500` atau `http://localhost:5500`. Origin yang diizinkan tercantum di `CORS_ORIGINS`.

## Relasi dan API

Satu `Kategori` memiliki banyak `Laporan`. Setiap laporan menyimpan satu `kategoriId`. Kategori yang masih dipakai dilindungi oleh foreign key. Daftar laporan menyertakan nama kategori, sedangkan detail kategori menyertakan daftar laporan terkait.

| Metode | Endpoint laporan | Endpoint kategori | Hasil |
| --- | --- | --- | --- |
| GET | `/api/laporan` | `/api/kategori` | Daftar data, 200 |
| GET | `/api/laporan/:id` | `/api/kategori/:id` | Detail, 200 |
| POST | `/api/laporan` | `/api/kategori` | Data baru, 201 |
| PUT | `/api/laporan/:id` | `/api/kategori/:id` | Ganti seluruh kolom input, 200 |
| DELETE | `/api/laporan/:id` | `/api/kategori/:id` | Berhasil dihapus, 204 dengan body kosong |

Kirim body POST dan PUT sebagai `application/json`. Kategori menerima `{"nama":"Elektronik"}`. Untuk laporan, ambil ID kategori dari `GET /api/kategori` dan gunakan angka tersebut sebagai `kategoriId`. Contoh berikut menggunakan ID 1.

```json
{
  "nama": "Mouse nirkabel",
  "lantai": 2,
  "status": "Hilang",
  "kategoriId": 1
}
```

Nama barang wajib diisi dan maksimal 80 karakter. Lantai berupa bilangan bulat 0–30. Status yang diterima adalah `Hilang` dan `Ditemukan`. Nama kategori maksimal 60 karakter dan harus unik.

Respons sukses berisi `{"data": ...}`, kecuali DELETE. Respons error berisi `{"message": "..."}`. Input invalid menghasilkan 400, ID yang tidak ditemukan menghasilkan 404, dan konflik kategori menghasilkan 409. Middleware global menangani error server dengan status 500.

## Menguji dengan Postman

1. Jalankan MySQL dan aplikasi. Di Postman, klik **Import** lalu pilih `postman_collection.json` dari folder proyek.
2. Buka koleksi **Pos Temu Kampus · Mini Project 2 · Verrel · Kelas 6** dan periksa variabel `baseUrl` (default `http://localhost:3000`).
3. Klik **Run collection** dan jalankan seluruh folder berurutan. Koleksi membuat kategori dan laporan uji, menyimpan ID otomatis, menguji relasi dan error, lalu menghapus data ujinya.
4. Hasil acuan pada MySQL 8.4: 28 permintaan, 55 pemeriksaan lulus. Untuk menjalankan koleksi yang sama lewat terminal, gunakan `npx newman run postman_collection.json`.

## Letak kode

| File atau folder | Fungsi |
| --- | --- |
| `public/index.html`, `public/src/app.js` | Form Week 1, tampilan daftar, edit, hapus, serta status sinkronisasi |
| `public/src/form-data.js` | Fungsi frontend untuk memanggil API |
| `app.js`, `server.js` | Konfigurasi Express, CORS, file statis, serta startup server |
| `src/routes/`, `src/controllers/` | Rute dan operasi CRUD Prisma |
| `src/middlewares/` | Validasi input dan penanganan error global |
| `prisma/` | Schema, migrasi MySQL, serta seeder |

## Pengumpulan BNCC

Buat repository GitHub bernama `TPM_BE_MiniProject2_Verrel_6`. Letakkan `package.json`, `README.md`, `postman_collection.json` dan folder kode langsung di root repository. Sertakan `.env.example`, `.gitignore`, `package-lock.json`, serta seluruh folder `prisma/`. File `.env` bersifat lokal dan sudah masuk `.gitignore`. Jika menggunakan tombol upload di situs GitHub, pilih file secara manual agar `.env` dan `node_modules/` tidak ikut terunggah.

Kirim tautan repository sebelum Week 3 dimulai. [Form pengumpulan BNCC](https://bncc.in/PengumpulanMiniProjectTPM38)
