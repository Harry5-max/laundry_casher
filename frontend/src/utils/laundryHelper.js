// Kumpulan fungsi bantu untuk tampilan UI React agar kode di komponen tetap bersih

export const TARIF = {
  kiloan: 7000,
  express: 3000,
  satuan: 15000,
  potonganSatuan: 5000,
};

export const MAKS_TRANSAKSI = 50;

// Memformat angka menjadi teks Rupiah (contoh: Rp7.000)
const formatterRupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(nominal) {
  return formatterRupiah.format(Number(nominal) || 0);
}

// Menghasilkan tanggal hari ini dalam bahasa Indonesia untuk bagian topbar
export function getTanggalHariIni() {
  const sekarang = new Date();
  return {
    teks: new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(sekarang),
    iso: sekarang.toISOString().slice(0, 10),
  };
}

// Membuat saran kode order otomatis (contoh: LDY-001, LDY-002)
export function sarankanKodeOrder(jumlahTransaksiSaatIni) {
  const nomorBerikutnya = String(jumlahTransaksiSaatIni + 1).padStart(3, "0");
  return `LDY-${nomorBerikutnya}`;
}

// Menghitung perkiraan biaya secara langsung saat kasir mengetik jumlah cucian
export function hitungPerkiraanBiaya({ service, quantity, isExpress }) {
  const jumlah = Math.max(0, Number.parseInt(quantity, 10) || 0);

  if (service === "satuan") {
    const subtotal = jumlah * TARIF.satuan;
    const discount = jumlah >= 2 ? TARIF.potonganSatuan : 0;
    return {
      quantity: jumlah,
      subtotal,
      expressFee: 0,
      discount,
      total: subtotal - discount,
    };
  }

  const subtotal = jumlah * TARIF.kiloan;
  const expressFee = isExpress ? jumlah * TARIF.express : 0;
  const sebelumDiskon = subtotal + expressFee;
  const discount = jumlah >= 5 ? sebelumDiskon * 0.1 : 0;

  return {
    quantity: jumlah,
    subtotal,
    expressFee,
    discount,
    total: sebelumDiskon - discount,
  };
}
