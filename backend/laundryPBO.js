/**
 * ============================================================================
 * MODUL INTI KASIR LAUNDRY (VERSI JAVASCRIPT PBO)
 * ============================================================================
 * File ini menerjemahkan konsep C++ PBO ke JavaScript secara lengkap dan jelas:
 * 1) Komentar, identifier, dan tipe data
 * 2) Class & Object
 * 3) Pewarisan sifat objek (Inheritance)
 * 4) Operator
 * 5) Percabangan
 * 6) Pengulangan
 * 7) Array
 * 8) Function
 * 9) Input / Output
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ============================================================================
// 1) KOMENTAR, IDENTIFIER, DAN TIPE DATA
// ============================================================================
// Komentar seperti ini tidak dijalankan oleh komputer, gunanya untuk menjelaskan kode.
// Identifier adalah nama variabel/konstanta/class/fungsi (misal: TARIF_KILOAN).

export const TARIF_KILOAN = 7000;     // Tipe data Number: harga cuci per kg
export const BIAYA_EXPRESS = 3000;    // Tipe data Number: biaya tambahan express per kg
export const TARIF_SATUAN = 15000;    // Tipe data Number: harga cuci per item satuan
export const POTONGAN_SATUAN = 5000;  // Tipe data Number: potongan minimal 2 item satuan
export const MAKS_DATA = 50;          // Tipe data Number: batas maksimal transaksi (50 slot)
export const NAMA_TOKO = "Rapi Laundry"; // Tipe data String: nama usaha

// Lokasi file JSON untuk menyimpan data transaksi agar tidak hilang saat server dimatikan
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FOLDER_DATA = path.join(__dirname, "data");
const FILE_TRANSAKSI = path.join(FOLDER_DATA, "transaksi.json");

// ============================================================================
// 2) CLASS & OBJECT (Kelas Dasar Layanan Laundry)
// ============================================================================
export class LayananLaundry {
  // Constructor otomatis dipanggil saat kita membuat object baru dengan kata kunci "new"
  constructor(kode, nama, unit) {
    // Di JavaScript tidak ada kata kunci "protected" seperti C++,
    // jadi properti disimpan di "this" agar bisa diwarisi oleh class anak (child class).
    this.kodeOrder = String(kode).trim();       // Tipe data String
    this.namaPelanggan = String(nama).trim();   // Tipe data String
    this.jumlahUnit = Number(unit);             // Tipe data Number (kg atau jumlah barang)
  }

  // 8) Function (Method di dalam Class): menghitung subtotal dasar
  hitungSubtotal(hargaSatuan) {
    // 4) Operator aritmatika (*) untuk mengalikan jumlah unit dengan harga satuan
    return this.jumlahUnit * hargaSatuan;
  }

  // Method untuk menampilkan ringkasan data dasar ke terminal (dipakai di mode CLI)
  tampilInfoDasar() {
    console.log(`Kode Order : ${this.kodeOrder}`);
    console.log(`Pelanggan  : ${this.namaPelanggan}`);
    console.log(`Jumlah     : ${this.jumlahUnit}`);
  }
}

// ============================================================================
// 3) PEWARISAN SIFAT OBJEK (INHERITANCE) - Child Class 1: LaundryKiloan
// ============================================================================
// Kata kunci "extends" artinya LaundryKiloan mewarisi semua properti & method dari LayananLaundry.
export class LaundryKiloan extends LayananLaundry {
  constructor(kode, nama, beratKg, express) {
    // Memanggil constructor milik parent class (LayananLaundry)
    super(kode, nama, beratKg);
    // Properti tambahan khusus layanan kiloan (Tipe data Boolean: true atau false)
    this.pakaiExpress = Boolean(express);
  }

  // Menghitung rincian biaya dan total bayar khusus laundry kiloan
  hitungRincian() {
    const subtotal = this.hitungSubtotal(TARIF_KILOAN);
    let biayaExpress = 0;

    // 5) Percabangan if: tambah biaya jika pelanggan memilih layanan express
    if (this.pakaiExpress) {
      // 4) Operator aritmatika (*)
      biayaExpress = this.jumlahUnit * BIAYA_EXPRESS;
    }

    // 4) Operator aritmatika (+) untuk menjumlahkan subtotal dan biaya express
    let totalSebelumDiskon = subtotal + biayaExpress;
    let diskon = 0;

    // 5) Percabangan if + 4) Operator perbandingan (>=): diskon 10% jika berat >= 5 kg
    if (this.jumlahUnit >= 5) {
      diskon = totalSebelumDiskon * 0.10;
    }

    // 4) Operator aritmatika (-) untuk menghitung total akhir
    const totalAkhir = totalSebelumDiskon - diskon;

    return {
      quantity: this.jumlahUnit,
      subtotal,
      expressFee: biayaExpress,
      discount: diskon,
      total: totalAkhir,
    };
  }

  // Mengembalikan angka total bayar saja (agar mirip dengan C++ hitungTotal())
  hitungTotal() {
    return this.hitungRincian().total;
  }

  // 4) Operator ternary (? :) sebagai bentuk singkat percabangan if-else
  jenisLayanan() {
    return this.pakaiExpress ? "Kiloan express" : "Kiloan reguler";
  }
}

// ============================================================================
// 3) PEWARISAN SIFAT OBJEK (INHERITANCE) - Child Class 2: LaundrySatuan
// ============================================================================
export class LaundrySatuan extends LayananLaundry {
  constructor(kode, nama, jumlahItem, barang) {
    // Memanggil constructor parent class
    super(kode, nama, jumlahItem);
    // Properti khusus untuk menyimpan nama barang satuan (contoh: "jas", "selimut")
    this.jenisBarang = String(barang).trim();
  }

  // Menghitung rincian biaya dan total bayar khusus laundry satuan
  hitungRincian() {
    const subtotal = this.hitungSubtotal(TARIF_SATUAN);
    let diskon = 0;

    // 5) Percabangan if: minimal 2 item mendapat potongan Rp5.000
    if (this.jumlahUnit >= 2) {
      diskon = POTONGAN_SATUAN;
    }

    let totalAkhir = subtotal;
    // 4) Operator penugasan (-=) untuk mengurangi total dengan potongan
    totalAkhir -= diskon;

    return {
      quantity: this.jumlahUnit,
      subtotal,
      expressFee: 0,
      discount: diskon,
      total: totalAkhir,
    };
  }

  hitungTotal() {
    return this.hitungRincian().total;
  }

  infoBarang() {
    return this.jenisBarang;
  }
}

// ============================================================================
// 8) FUNCTION BANTUAN & 6) PENGULANGAN (FOR)
// ============================================================================

// Fungsi untuk mencetak garis pemisah di terminal (sama seperti cetakGaris di C++)
export function cetakGaris(simbol = "-", panjang = 45) {
  let hasilGaris = "";
  // 6) Pengulangan for: menyusun karakter simbol sebanyak "panjang" kali
  for (let i = 0; i < panjang; i++) {
    // 4) Operator penugasan (+=)
    hasilGaris += simbol;
  }
  console.log(hasilGaris);
}

// Fungsi untuk memformat angka menjadi format mata uang Rupiah (contoh: Rp7.000)
export function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}

// Fungsi untuk membuat format jam lokal (contoh: "19.30")
export function formatJamSekarang() {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

// ============================================================================
// 7) ARRAY & 9) INPUT / OUTPUT FILE JSON
// ============================================================================

// Membaca daftar transaksi dari file JSON ke dalam Array JavaScript
export function muatTransaksi() {
  // 7) Array kosong sebagai nilai awal jika file belum ada
  let daftarTransaksi = [];

  try {
    if (fs.existsSync(FILE_TRANSAKSI)) {
      const isiFile = fs.readFileSync(FILE_TRANSAKSI, "utf-8");
      const dataTerbaca = JSON.parse(isiFile);

      // 5) Percabangan if: pastikan data yang dibaca benar-benar berbentuk Array
      if (Array.isArray(dataTerbaca)) {
        daftarTransaksi = dataTerbaca.slice(0, MAKS_DATA);
      }
    }
  } catch (error) {
    console.error("Gagal membaca file transaksi, memulai dengan daftar kosong:", error.message);
  }

  return daftarTransaksi;
}

// Menyimpan Array daftar transaksi ke file JSON (Output ke penyimpanan lokal)
export function simpanTransaksi(daftarTransaksi) {
  if (!fs.existsSync(FOLDER_DATA)) {
    fs.mkdirSync(FOLDER_DATA, { recursive: true });
  }
  fs.writeFileSync(FILE_TRANSAKSI, JSON.stringify(daftarTransaksi, null, 2), "utf-8");
}

// Menghitung total omzet dari Array transaksi menggunakan pengulangan for
export function hitungTotalOmzet(daftarTransaksi) {
  let totalOmzet = 0;

  // 6) Pengulangan for: menelusuri setiap item di dalam Array daftarTransaksi
  for (let i = 0; i < daftarTransaksi.length; i++) {
    // 4) Operator penugasan (+=)
    totalOmzet += Number(daftarTransaksi[i].total || 0);
  }

  return totalOmzet;
}

// Mencari transaksi di dalam Array berdasarkan kode order, nama pelanggan, atau layanan
export function cariTransaksi(daftarTransaksi, kataKunci = "") {
  const query = String(kataKunci).trim().toLocaleLowerCase("id-ID");

  // Jika kata kunci kosong, kembalikan seluruh isi Array
  if (query === "") {
    return daftarTransaksi;
  }

  const hasil = [];
  // 6) Pengulangan for untuk menyaring data Array
  for (let i = 0; i < daftarTransaksi.length; i++) {
    const order = daftarTransaksi[i];
    const teksGabungan = `${order.code} ${order.customer} ${order.service}`.toLocaleLowerCase("id-ID");

    if (teksGabungan.includes(query)) {
      hasil.push(order);
    }
  }

  return hasil;
}

// Fungsi utama untuk membuat pesanan baru dan menyimpannya ke Array transaksi
export function buatPesananLaundry(daftarTransaksi, inputPesanan) {
  // 5) Percabangan if: cek apakah kapasitas maksimal (50) sudah penuh
  if (daftarTransaksi.length >= MAKS_DATA) {
    return {
      sukses: false,
      status: 400,
      pesan: `Kapasitas ${MAKS_DATA} transaksi sudah penuh.`,
    };
  }

  const service = inputPesanan.service === "satuan" ? "satuan" : "kiloan";
  const code = String(inputPesanan.code || "").trim();
  const customer = String(inputPesanan.customer || "").trim();
  const itemName = String(inputPesanan.itemName || "").trim();
  const quantity = Number.parseInt(inputPesanan.quantity, 10);
  const isExpress = Boolean(inputPesanan.isExpress);

  // 5) Percabangan + 4) Operator logika (|| dan !) untuk validasi input wajib
  if (!code || !customer || Number.isNaN(quantity) || quantity < 1 || quantity > 1000) {
    return {
      sukses: false,
      status: 400,
      pesan: "Kode order, nama pelanggan, dan jumlah (1-1000) wajib diisi dengan benar.",
    };
  }

  if (service === "satuan" && !itemName) {
    return {
      sukses: false,
      status: 400,
      pesan: "Jenis barang wajib diisi untuk layanan laundry satuan.",
    };
  }

  // Cek apakah kode order sudah pernah dipakai sebelumnya di dalam Array
  const kodeSudahAda = daftarTransaksi.some(
    (order) => order.code.toLocaleLowerCase("id-ID") === code.toLocaleLowerCase("id-ID"),
  );

  if (kodeSudahAda) {
    return {
      sukses: false,
      status: 409,
      pesan: "Kode order sudah digunakan.",
    };
  }

  let rincian;
  let namaLayanan;

  // 5) Percabangan switch-case untuk memilih class objek sesuai layanan
  switch (service) {
    case "kiloan": {
      // 2) Class & Object: membuat object baru dari class LaundryKiloan
      const orderKiloan = new LaundryKiloan(code, customer, quantity, isExpress);
      rincian = orderKiloan.hitungRincian();
      namaLayanan = orderKiloan.jenisLayanan();
      break;
    }

    case "satuan": {
      // 2) Class & Object: membuat object baru dari class LaundrySatuan
      const orderSatuan = new LaundrySatuan(code, customer, quantity, itemName);
      rincian = orderSatuan.hitungRincian();
      namaLayanan = `Satuan (${orderSatuan.infoBarang()})`;
      break;
    }

    default:
      return {
        sukses: false,
        status: 400,
        pesan: "Jenis layanan tidak dikenali.",
      };
  }

  // Menyusun data transaksi baru dalam bentuk Object JavaScript
  const transaksiBaru = {
    code,
    customer,
    service: namaLayanan,
    serviceType: service,
    quantity: rincian.quantity,
    subtotal: rincian.subtotal,
    expressFee: rincian.expressFee,
    discount: rincian.discount,
    total: rincian.total,
    createdAt: formatJamSekarang(),
    createdDate: new Date().toISOString(),
  };

  // Memasukkan transaksi baru ke bagian paling depan Array agar yang terbaru muncul di atas
  daftarTransaksi.unshift(transaksiBaru);
  simpanTransaksi(daftarTransaksi);

  return {
    sukses: true,
    status: 201,
    pesan: `Pesanan ${code} berhasil disimpan.`,
    data: transaksiBaru,
  };
}
