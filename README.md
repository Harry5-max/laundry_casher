# Rapi Laundry — Aplikasi Kasir Laundry (Backend JavaScript + UI React)

Aplikasi kasir laundry sederhana untuk dipakai di server lokal. Tampilannya dibuat bersih seperti desain **Rapi Laundry**, sedangkan logika di belakangnya ditulis memakai **JavaScript (Node.js + Express)** dengan konsep **Pemrograman Berorientasi Objek (PBO)** yang mudah dibaca, dan antarmukanya memakai **React**.

Project ini juga menyertakan versi **Terminal (CLI)** yang langsung meniru alur menu `do-while` dan `switch-case` dari kode C++ agar mudah dipelajari.

---

## Struktur Folder

```text
laundry_casher/
├── backend/
│   ├── laundryPBO.js   # Inti logika PBO JavaScript (9 konsep lengkap + komentar)
│   ├── server.js       # Server lokal Express (API untuk UI React)
│   ├── cli.js          # Versi kasir terminal (padanan langsung main() C++)
│   └── package.json
├── frontend/
│   ├── index.html      # Halaman utama & font Google
│   ├── vite.config.js  # Pengaturan Vite & proxy ke backend port 3001
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── utils/laundryHelper.js
│       └── components/
│           ├── Sidebar.jsx
│           ├── StatsCards.jsx
│           ├── OrderForm.jsx
│           ├── ReceiptPreview.jsx
│           └── TransactionTable.jsx
├── scripts/
│   └── dev.js          # Menjalankan backend & frontend bersamaan
├── package.json        # Perintah utama dari folder root
└── README.md
```

---

## 9 Konsep PBO di Versi JavaScript

Semua poin dari panduan C++ sudah diterapkan dan diberi label nomor (`1)` sampai `9)`) di dalam `backend/laundryPBO.js` dan `backend/cli.js`:

1. **Komentar, Identifier, dan Tipe Data** — komentar (`//`, `/* */`), konstanta seperti `TARIF_KILOAN`, `TARIF_SATUAN`, `MAKS_DATA`, serta tipe data `Number`, `String`, `Boolean`, dan `Array`.
2. **Class & Object** — kelas induk `LayananLaundry` beserta `constructor(...)`, lalu membuat objek memakai `new LaundryKiloan(...)` dan `new LaundrySatuan(...)`.
3. **Pewarisan Sifat Objek (Inheritance)** — `LaundryKiloan extends LayananLaundry` dan `LaundrySatuan extends LayananLaundry` dengan pemanggilan `super(...)`.
4. **Operator** — aritmatika (`*`, `+`, `-`), penugasan (`+=`, `-=`), perbandingan (`>=`, `===`, `!==`), logika (`||`, `&&`, `!`), dan ternary (`? :`).
5. **Percabangan** — `if / else` untuk cek diskon, validasi input, serta `switch-case` untuk memilih jenis layanan dan menu kasir.
6. **Pengulangan** — `for` untuk mencetak garis, menghitung omzet, dan menyaring array; `do ... while` untuk loop menu di `backend/cli.js`.
7. **Array** — `daftarTransaksi` (maksimal 50 transaksi) menggunakan `.unshift()`, `.push()`, `.some()`, `.slice()`.
8. **Function** — `hitungSubtotal()`, `hitungTotal()`, `cetakGaris()`, `formatRupiah()`, `buatPesananLaundry()`, `hitungTotalOmzet()`, `cariTransaksi()`.
9. **Input / Output** —
   - **Web App**: menerima input JSON dari form React melalui `POST /api/transaksi`, menyimpan ke `backend/data/transaksi.json`, dan mengirim output JSON lewat `GET /api/transaksi`.
   - **Terminal CLI**: membaca input keyboard lewat `readline` (`rl.question`) dan menampilkan output lewat `console.log`.

---

## Aturan Tarif & Diskon

- **Laundry Kiloan**: `Rp7.000 / kg`
  - **Express**: tambahan `Rp3.000 / kg`
  - **Diskon**: potongan `10%` jika berat minimal `5 kg`
- **Laundry Satuan**: `Rp15.000 / item`
  - **Potongan**: diskon `Rp5.000` jika jumlah minimal `2 item`
- **Kapasitas**: maksimal `50` transaksi tersimpan.

---

## Cara Menjalankan di Komputer Lokal

Pastikan **Node.js** sudah terpasang di komputer kamu (cek dengan `node -v`).

### 1. Install semua dependensi (cukup sekali di awal)

```bash
npm run install:all
```

### 2. Jalankan Aplikasi Web (Mode Development)

Perintah ini akan menyalakan server backend (`http://localhost:3001`) dan UI React (`http://localhost:5173`) sekaligus:

```bash
npm run dev
```

Setelah jalan, buka browser dan kunjungi:
- **UI Kasir React**: `http://localhost:5173`
- **API Backend**: `http://localhost:3001/api/transaksi`

### 3. Jalankan Mode Satu Server (Opsional / Produksi Lokal)

Kalau ingin React dan Backend berjalan di satu alamat saja (`http://localhost:3001`):

```bash
npm run build
npm start
```

### 4. Jalankan Versi Terminal / CLI (Opsional)

Kalau ingin mencoba versi terminal yang alurnya persis seperti program C++:

```bash
npm run cli
```

---

## Daftar Endpoint API Backend

- `GET /api/health` — mengecek apakah server backend sedang berjalan
- `GET /api/transaksi` — mengambil semua transaksi, jumlah transaksi, dan total omzet (mendukung pencarian `?q=kata_kunci`)
- `POST /api/transaksi` — menyimpan transaksi baru dari form kasir
- `POST /api/transaksi/hitung` — menghitung perkiraan biaya menggunakan class PBO
