import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import StatsCards from "./components/StatsCards.jsx";
import OrderForm from "./components/OrderForm.jsx";
import ReceiptPreview from "./components/ReceiptPreview.jsx";
import TransactionTable from "./components/TransactionTable.jsx";
import {
  MAKS_TRANSAKSI,
  getTanggalHariIni,
  hitungPerkiraanBiaya,
  sarankanKodeOrder,
} from "./utils/laundryHelper.js";

// Komponen utama aplikasi Kasir Rapi Laundry
export default function App() {
  const [activeSection, setActiveSection] = useState("ringkasan");
  const [transactions, setTransactions] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    service: "kiloan",
    code: "LDY-001",
    customer: "",
    itemName: "",
    quantity: "1",
    isExpress: false,
  });

  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const toastTimerRef = useRef(null);
  const pesananSectionRef = useRef(null);

  const tanggalHariIni = getTanggalHariIni();
  const estimate = hitungPerkiraanBiaya(formData);

  // Menampilkan notifikasi singkat (toast) di pojok kanan bawah
  function tampilkanToast(pesan) {
    setToastMessage(pesan);
    setShowToast(true);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setShowToast(false);
    }, 2800);
  }

  // Mengambil data transaksi awal dari backend Node.js saat halaman dibuka
  useEffect(() => {
    async function muatDataAwal() {
      try {
        const response = await fetch("/api/transaksi");
        if (!response.ok) {
          throw new Error("Gagal mengambil data transaksi dari server.");
        }
        const data = await response.json();
        setTransactions(data.transactions || []);
        setTotalCount(data.totalCount || 0);
        setTotalRevenue(data.totalRevenue || 0);
        setFormData((prev) => ({
          ...prev,
          code: sarankanKodeOrder(data.totalCount || 0),
        }));
      } catch {
        tampilkanToast("Tidak dapat terhubung ke server backend (port 3001).");
      }
    }

    muatDataAwal();

    return () => clearTimeout(toastTimerRef.current);
  }, []);

  // Mengubah layanan antara "kiloan" dan "satuan"
  function handleChangeService(nextService) {
    setFormData((prev) => ({
      ...prev,
      service: nextService,
    }));
  }

  // Mengubah nilai input di form
  function handleChangeField(field, value) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  // Mengirim pesanan baru ke backend JavaScript (POST /api/transaksi)
  async function handleSubmitOrder() {
    if (totalCount >= MAKS_TRANSAKSI) {
      tampilkanToast(`Kapasitas ${MAKS_TRANSAKSI} transaksi sudah penuh.`);
      return null;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/transaksi", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service: formData.service,
          code: formData.code.trim(),
          customer: formData.customer.trim(),
          itemName: formData.itemName.trim(),
          quantity: Number.parseInt(formData.quantity, 10) || 1,
          isExpress: formData.isExpress,
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        tampilkanToast(hasil.message || "Gagal menyimpan pesanan.");
        return hasil.message || "Gagal menyimpan pesanan.";
      }

      // Perbarui daftar transaksi dan ringkasan angka dari respons backend
      setTransactions((prev) => [hasil.transaction, ...prev]);
      setTotalCount(hasil.totalCount);
      setTotalRevenue(hasil.totalRevenue);

      tampilkanToast(hasil.message);

      // Reset form ke kondisi siap menerima pesanan berikutnya
      setFormData({
        service: "kiloan",
        code: sarankanKodeOrder(hasil.totalCount),
        customer: "",
        itemName: "",
        quantity: "1",
        isExpress: false,
      });

      pesananSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      return null;
    } catch {
      const pesanError = "Gagal terhubung ke server backend.";
      tampilkanToast(pesanError);
      return pesanError;
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="app-shell">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />

        <main className="main" id="ringkasan">
          <div className="topbar">
            <div className="breadcrumb">
              Rapi Laundry <span aria-hidden="true">/</span>{" "}
              <strong>Kasir</strong>
            </div>
            <time className="top-date" dateTime={tanggalHariIni.iso}>
              {tanggalHariIni.teks}
            </time>
          </div>

          <section className="page-heading" aria-labelledby="page-title">
            <div>
              <h1 id="page-title">Kasir laundry</h1>
              <p className="page-subtitle">Catat pesanan dan pantau transaksi.</p>
            </div>
            <div className="capacity">
              <span className="state-dot" aria-hidden="true" />
              <strong>
                {totalCount} / {MAKS_TRANSAKSI}
              </strong>{" "}
              slot transaksi
            </div>
          </section>

          <StatsCards totalCount={totalCount} totalRevenue={totalRevenue} />

          <section
            ref={pesananSectionRef}
            className="order-layout"
            id="pesanan"
            aria-label="Input pesanan"
          >
            <OrderForm
              formData={formData}
              onChangeService={handleChangeService}
              onChangeField={handleChangeField}
              onSubmitOrder={handleSubmitOrder}
              isFull={totalCount >= MAKS_TRANSAKSI}
              isSubmitting={isSubmitting}
            />

            <ReceiptPreview
              service={formData.service}
              isExpress={formData.isExpress}
              estimate={estimate}
            />
          </section>

          <TransactionTable
            transactions={transactions}
            totalCount={totalCount}
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
          />
        </main>
      </div>

      <div
        className={`toast${showToast ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </>
  );
}
