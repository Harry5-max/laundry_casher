import { formatRupiah } from "../utils/laundryHelper.js";

// Komponen ReceiptPreview: menampilkan perkiraan biaya secara real-time di sebelah kanan form
export default function ReceiptPreview({ service, isExpress, estimate }) {
  const isKiloan = service === "kiloan";

  return (
    <aside className="panel receipt" aria-label="Perkiraan biaya">
      <div className="receipt-top">
        <div className="receipt-eyebrow">Rincian pembayaran</div>
        <div className="receipt-title">Perkiraan biaya</div>
      </div>

      <div className="receipt-lines" aria-live="polite">
        <div className="receipt-line">
          <span>
            {isKiloan
              ? `Laundry kiloan · ${estimate.quantity} kg`
              : `Laundry satuan · ${estimate.quantity} item`}
          </span>
          <strong>{formatRupiah(estimate.subtotal)}</strong>
        </div>

        <div className="receipt-line" hidden={!isKiloan || !isExpress}>
          <span>Biaya express</span>
          <strong>{formatRupiah(estimate.expressFee)}</strong>
        </div>

        <div className="receipt-line discount" hidden={estimate.discount <= 0}>
          <span>{isKiloan ? "Diskon 10%" : "Potongan satuan"}</span>
          <strong>−{formatRupiah(estimate.discount)}</strong>
        </div>
      </div>

      <div className="receipt-total">
        <span className="receipt-total-label">Total bayar</span>
        <span className="receipt-total-value">{formatRupiah(estimate.total)}</span>
      </div>

      <p className="receipt-hint">
        Total dihitung otomatis sesuai layanan dan jumlah cucian.
      </p>
    </aside>
  );
}
