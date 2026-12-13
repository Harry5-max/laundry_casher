// Komponen Sidebar: menampilkan logo Rapi Laundry, menu navigasi, dan status kasir

const MENU_NAVIGASI = [
  { id: "ringkasan", glyph: "01", label: "Ringkasan" },
  { id: "pesanan", glyph: "02", label: "Pesanan baru" },
  { id: "transaksi", glyph: "03", label: "Transaksi" },
];

export default function Sidebar({ activeSection, onSelectSection }) {
  return (
    <aside className="sidebar" aria-label="Navigasi utama">
      <a
        className="brand"
        href="#ringkasan"
        aria-label="Rapi Laundry, ringkasan"
        onClick={() => onSelectSection("ringkasan")}
      >
        <span className="brand-mark" aria-hidden="true">
          r.
        </span>
        <span>
          <span className="brand-name">rapi laundry</span>
          <span className="brand-caption">Sistem kasir</span>
        </span>
      </a>

      <div className="nav-label">Menu utama</div>
      <nav className="nav-list">
        {MENU_NAVIGASI.map((menu) => (
          <a
            key={menu.id}
            className={`nav-link${activeSection === menu.id ? " active" : ""}`}
            href={`#${menu.id}`}
            onClick={() => onSelectSection(menu.id)}
          >
            <span className="nav-glyph">{menu.glyph}</span> {menu.label}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="store-state">
          <span className="state-dot" aria-hidden="true" /> Sistem siap
        </div>
        <div className="store-name">Rapi Laundry · Kasir 01</div>
      </div>
    </aside>
  );
}
