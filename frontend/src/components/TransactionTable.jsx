import { formatRupiah } from "../utils/laundryHelper.js";

// Komponen TransactionTable: menampilkan daftar transaksi tersimpan + fitur pencarian
export default function TransactionTable({
  transactions,
  totalCount,
  searchQuery,
  onChangeSearch,
}) {
  // Menyaring transaksi di sisi UI agar pencarian langsung terasa responsif
  const query = searchQuery.trim().toLocaleLowerCase("id-ID");
  const filteredTransactions = transactions.filter((order) =>
    `${order.code} ${order.customer} ${order.service}`
      .toLocaleLowerCase("id-ID")
      .includes(query),
  );

  return (
    <section className="ledger" id="transaksi" aria-labelledby="ledger-title">
      <div className="ledger-heading">
        <div>
          <h2 id="ledger-title">Transaksi</h2>
          <p>Daftar pesanan yang sudah dicatat</p>
        </div>

        <search className="search-box">
          <label htmlFor="search-input" className="sr-only">
            Cari transaksi
          </label>
          <input
            id="search-input"
            name="search"
            type="search"
            placeholder="Cari kode atau pelanggan"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={searchQuery}
            onChange={(event) => onChangeSearch(event.target.value)}
          />
        </search>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Kode order</th>
              <th>Pelanggan</th>
              <th>Layanan</th>
              <th>Waktu</th>
              <th style={{ textAlign: "right" }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((order) => (
              <tr key={order.code}>
                <td className="order-code">{order.code}</td>
                <td className="customer-name">{order.customer}</td>
                <td>
                  <span className="service-chip">{order.service}</span>
                </td>
                <td>{order.createdAt}</td>
                <td className="amount">{formatRupiah(order.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <div className="empty-state">
            {totalCount === 0
              ? "Belum ada transaksi. Pesanan yang disimpan akan muncul di sini."
              : "Transaksi tidak ditemukan."}
          </div>
        )}
      </div>
    </section>
  );
}
