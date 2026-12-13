/**
 * ============================================================================
 * BACKEND SERVER LOCAL (NODE.JS + EXPRESS) - RAPI LAUNDRY
 * ============================================================================
 * File ini bertugas sebagai jembatan antara tampilan React (UI) dan logika
 * PBO JavaScript di file laundryPBO.js.
 *
 * Cara menjalankan langsung dari terminal:
 *   node backend/server.js
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";

import {
  MAKS_DATA,
  NAMA_TOKO,
  LaundryKiloan,
  LaundrySatuan,
  muatTransaksi,
  hitungTotalOmzet,
  cariTransaksi,
  buatPesananLaundry,
} from "./laundryPBO.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware agar backend bisa membaca body JSON dan menerima request dari React Vite
app.use(cors());
app.use(express.json());

// 7) Array: memuat daftar transaksi yang tersimpan saat server dinyalakan
const daftarTransaksi = muatTransaksi();

// ============================================================================
// 9) INPUT / OUTPUT BERBASIS WEB API (HTTP REQUEST & RESPONSE)
// ============================================================================

// Endpoint cek status server
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: NAMA_TOKO,
    maxTransactions: MAKS_DATA,
  });
});

// Endpoint GET: mengambil seluruh daftar transaksi + ringkasan omzet
app.get("/api/transaksi", (req, res) => {
  // Input query pencarian dari URL (contoh: /api/transaksi?q=budi)
  const kataKunci = req.query.q || "";
  const hasilFilter = cariTransaksi(daftarTransaksi, kataKunci);

  // Output berupa JSON ke UI React
  res.json({
    transactions: hasilFilter,
    totalCount: daftarTransaksi.length,
    totalRevenue: hitungTotalOmzet(daftarTransaksi),
    maxTransactions: MAKS_DATA,
  });
});

// Endpoint POST: menghitung perkiraan biaya lewat class PBO (opsional untuk preview)
app.post("/api/transaksi/hitung", (req, res) => {
  const { service, quantity = 1, isExpress = false, itemName = "" } = req.body || {};
  const jumlah = Math.max(0, Number.parseInt(quantity, 10) || 0);

  let rincian;
  if (service === "satuan") {
    const hitungSatuan = new LaundrySatuan("PREVIEW", "Pelanggan", jumlah, itemName);
    rincian = hitungSatuan.hitungRincian();
  } else {
    const hitungKiloan = new LaundryKiloan("PREVIEW", "Pelanggan", jumlah, Boolean(isExpress));
    rincian = hitungKiloan.hitungRincian();
  }

  res.json(rincian);
});

// Endpoint POST: menerima input pesanan baru dari form React lalu menyimpannya
app.post("/api/transaksi", (req, res) => {
  // Input data JSON dikirim oleh React dari form kasir
  const hasil = buatPesananLaundry(daftarTransaksi, req.body || {});

  if (!hasil.sukses) {
    return res.status(hasil.status).json({
      message: hasil.pesan,
    });
  }

  // Output respons sukses + ringkasan terbaru
  return res.status(201).json({
    message: hasil.pesan,
    transaction: hasil.data,
    totalCount: daftarTransaksi.length,
    totalRevenue: hitungTotalOmzet(daftarTransaksi),
    maxTransactions: MAKS_DATA,
  });
});

// Menyajikan hasil build React (frontend/dist) jika dijalankan dalam mode produksi ("npm start")
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const folderDistFrontend = path.resolve(__dirname, "..", "frontend", "dist");

if (fs.existsSync(folderDistFrontend)) {
  app.use(express.static(folderDistFrontend));
  app.get("*", (req, res) => {
    res.sendFile(path.join(folderDistFrontend, "index.html"));
  });
}

// Menyalakan server lokal
app.listen(PORT, () => {
  console.log(`Server backend ${NAMA_TOKO} berjalan di http://localhost:${PORT}`);
});
