/**
 * ============================================================================
 * MODE TERMINAL (CLI) - VERSI JAVASCRIPT DARI PROGRAM C++
 * ============================================================================
 * File ini adalah padanan langsung dari fungsi main() di kode C++ kamu,
 * lengkap dengan menu 1-4, pengulangan do-while, switch-case, dan input terminal.
 *
 * Cara menjalankan di terminal:
 *   npm run cli
 *   atau: node backend/cli.js
 */

import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import {
  MAKS_DATA,
  LaundryKiloan,
  LaundrySatuan,
  cetakGaris,
  formatRupiah,
  muatTransaksi,
  hitungTotalOmzet,
  buatPesananLaundry,
} from "./laundryPBO.js";

// 8) Function async untuk menjalankan program kasir di terminal
async function jalankanKasirCLI() {
  // 9) Input/Output terminal menggunakan readline bawaan Node.js
  const rl = readline.createInterface({ input, output });

  // 7) Array untuk menyimpan daftar transaksi (maksimal 50)
  const daftarTransaksi = muatTransaksi();
  let pilihanMenu = 0;

  // 6) Pengulangan do-while agar menu terus muncul sampai user memilih keluar (4)
  try {
    do {
      cetakGaris("=");
      console.log("       SISTEM KASIR LAUNDRY SEDERHANA");
      cetakGaris("=");
      console.log("1. Input Laundry Kiloan");
      console.log("2. Input Laundry Satuan");
      console.log("3. Lihat Semua Transaksi");
      console.log("4. Keluar");

      // 9) Input/Output: membaca pilihan menu dari user
      const jawabanMenu = await rl.question("Pilih menu (1-4): ");
      pilihanMenu = Number.parseInt(jawabanMenu, 10);

      // 5) Percabangan switch-case
      switch (pilihanMenu) {
        case 1: {
          if (daftarTransaksi.length >= MAKS_DATA) {
            console.log("Kapasitas transaksi penuh!");
            break;
          }

          console.log("\n--- Input Laundry Kiloan ---");
          const kode = await rl.question("Kode Order       : ");
          const nama = await rl.question("Nama Pelanggan   : ");
          const beratInput = await rl.question("Berat (kg)       : ");
          const pilihExpress = await rl.question("Layanan Express? (y/n): ");

          const berat = Number.parseInt(beratInput, 10);
          // 4) Operator logika (||)
          const isExpress = pilihExpress.trim() === "y" || pilihExpress.trim() === "Y";

          // 2) Class & Object: membuat object LaundryKiloan untuk menampilkan info dasar
          const orderKiloan = new LaundryKiloan(kode, nama, berat, isExpress);
          const hasil = buatPesananLaundry(daftarTransaksi, {
            service: "kiloan",
            code: kode,
            customer: nama,
            quantity: berat,
            isExpress,
          });

          if (!hasil.sukses) {
            console.log(`Gagal: ${hasil.pesan}`);
            break;
          }

          cetakGaris("-");
          orderKiloan.tampilInfoDasar();
          console.log(`Jenis      : ${orderKiloan.jenisLayanan()}`);
          console.log(`Total Bayar: ${formatRupiah(hasil.data.total)}`);
          cetakGaris("-");
          break;
        }

        case 2: {
          if (daftarTransaksi.length >= MAKS_DATA) {
            console.log("Kapasitas transaksi penuh!");
            break;
          }

          console.log("\n--- Input Laundry Satuan ---");
          const kode = await rl.question("Kode Order       : ");
          const nama = await rl.question("Nama Pelanggan   : ");
          const barang = await rl.question("Jenis Barang     : ");
          const jumlahInput = await rl.question("Jumlah Item      : ");

          const jumlahItem = Number.parseInt(jumlahInput, 10);

          // 2) Class & Object: membuat object LaundrySatuan
          const orderSatuan = new LaundrySatuan(kode, nama, jumlahItem, barang);
          const hasil = buatPesananLaundry(daftarTransaksi, {
            service: "satuan",
            code: kode,
            customer: nama,
            itemName: barang,
            quantity: jumlahItem,
          });

          if (!hasil.sukses) {
            console.log(`Gagal: ${hasil.pesan}`);
            break;
          }

          cetakGaris("-");
          orderSatuan.tampilInfoDasar();
          console.log(`Barang     : ${orderSatuan.infoBarang()}`);
          console.log(`Total Bayar: ${formatRupiah(hasil.data.total)}`);
          cetakGaris("-");
          break;
        }

        case 3: {
          console.log("\n=== REKAP TRANSAKSI LAUNDRY ===");
          // 5) Percabangan if-else
          if (daftarTransaksi.length === 0) {
            console.log("Belum ada transaksi tersimpan.");
          } else {
            // 6) Pengulangan for untuk membaca isi Array transaksi
            for (let i = 0; i < daftarTransaksi.length; i++) {
              const item = daftarTransaksi[i];
              console.log(
                `${i + 1}. [${item.code}] ${item.customer} - ${item.service} | ${formatRupiah(item.total)}`,
              );
            }
            cetakGaris("-");
            console.log(`Total Transaksi: ${daftarTransaksi.length}`);
            console.log(`Total Omzet    : ${formatRupiah(hitungTotalOmzet(daftarTransaksi))}`);
          }
          break;
        }

        case 4:
          console.log("Terima kasih telah menggunakan program laundry.");
          break;

        default:
          console.log("Pilihan tidak valid, silakan coba lagi.");
          break;
      }

      console.log("");
      // 4) Operator perbandingan (!==)
    } while (pilihanMenu !== 4);
  } finally {
    rl.close();
  }
}

jalankanKasirCLI();
