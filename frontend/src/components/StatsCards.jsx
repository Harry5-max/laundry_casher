import { formatRupiah } from "../utils/laundryHelper.js";

// Komponen StatsCards: menampilkan 2 kartu ringkasan (jumlah transaksi dan total omzet)
export default function StatsCards({ totalCount, totalRevenue }) {
  return (
    <section className="stats" aria-label="Ringkasan transaksi">
      <article className="stat">
        <div>
          <div className="stat-label">Transaksi tersimpan</div>
          <div className="stat-value">{totalCount}</div>
        </div>
        <span className="stat-mark" aria-hidden="true">
          #
        </span>
      </article>

      <article className="stat">
        <div>
          <div className="stat-label">Omzet terkumpul</div>
          <div className="stat-value">{formatRupiah(totalRevenue)}</div>
        </div>
        <span className="stat-mark" aria-hidden="true">
          Rp
        </span>
      </article>
    </section>
  );
}
