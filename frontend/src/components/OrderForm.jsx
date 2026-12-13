import { useRef } from "react";

// Komponen OrderForm: form input pesanan kasir (kiloan atau satuan)
export default function OrderForm({
  formData,
  onChangeService,
  onChangeField,
  onSubmitOrder,
  isFull,
  isSubmitting,
}) {
  const formRef = useRef(null);
  const codeInputRef = useRef(null);
  const isKiloan = formData.service === "kiloan";

  // Menangani pengiriman form ke App (yang kemudian memanggil backend API)
  async function handleSubmit(event) {
    event.preventDefault();

    // Reset pesan error kustom sebelum validasi ulang
    if (codeInputRef.current) {
      codeInputRef.current.setCustomValidity("");
    }

    if (formRef.current && !formRef.current.reportValidity()) {
      return;
    }

    const errorMessage = await onSubmitOrder();
    if (errorMessage && codeInputRef.current) {
      // Jika kode order duplikat atau ada error dari backend, tampilkan di field kode
      if (errorMessage.toLowerCase().includes("kode")) {
        codeInputRef.current.setCustomValidity(errorMessage);
        codeInputRef.current.reportValidity();
        codeInputRef.current.focus();
      }
    }
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Buat pesanan</h2>
        <span className="step-tag">INPUT / 01</span>
      </div>

      <form ref={formRef} id="order-form" className="form-body" onSubmit={handleSubmit}>
        <span className="field-label" id="service-label">
          Pilih layanan
        </span>
        <div className="service-switch" role="group" aria-labelledby="service-label">
          <button
            className="service-option"
            type="button"
            aria-pressed={isKiloan}
            onClick={() => onChangeService("kiloan")}
          >
            Laundry kiloan
          </button>
          <button
            className="service-option"
            type="button"
            aria-pressed={!isKiloan}
            onClick={() => onChangeService("satuan")}
          >
            Laundry satuan
          </button>
        </div>

        <div className="form-grid">
          <div className="field">
            <label className="field-label" htmlFor="order-code">
              Kode order
            </label>
            <div className="input-wrap">
              <input
                ref={codeInputRef}
                id="order-code"
                name="kode"
                type="text"
                maxLength={24}
                placeholder="Contoh: LDY-001"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={formData.code}
                onChange={(event) => {
                  event.target.setCustomValidity("");
                  onChangeField("code", event.target.value);
                }}
                required
              />
            </div>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="customer-name">
              Nama pelanggan
            </label>
            <div className="input-wrap">
              <input
                id="customer-name"
                name="nama"
                type="text"
                maxLength={60}
                placeholder="Nama lengkap"
                value={formData.customer}
                onChange={(event) => onChangeField("customer", event.target.value)}
                required
              />
            </div>
          </div>

          <div className="field" hidden={isKiloan}>
            <label className="field-label" htmlFor="item-name">
              Jenis barang
            </label>
            <div className="input-wrap">
              <input
                id="item-name"
                name="barang"
                type="text"
                maxLength={50}
                placeholder="Contoh: jas"
                value={formData.itemName}
                onChange={(event) => onChangeField("itemName", event.target.value)}
                required={!isKiloan}
              />
            </div>
          </div>

          <div className="field full">
            <label className="field-label" id="quantity-label" htmlFor="quantity">
              {isKiloan ? "Berat laundry" : "Jumlah item"}
            </label>
            <div className="input-wrap">
              <input
                className="has-suffix"
                id="quantity"
                name="jumlah"
                type="number"
                min={1}
                max={1000}
                step={1}
                value={formData.quantity}
                onChange={(event) => onChangeField("quantity", event.target.value)}
                required
              />
              <span className="input-suffix">{isKiloan ? "kg" : "item"}</span>
            </div>
          </div>

          <div className="field full" hidden={!isKiloan}>
            <div className="express-toggle">
              <div className="express-copy">
                Layanan express
                <small>Tambahan Rp3.000 per kg</small>
              </div>
              <label className="switch" aria-label="Aktifkan layanan express">
                <input
                  id="express"
                  name="express"
                  type="checkbox"
                  checked={formData.isExpress}
                  onChange={(event) => onChangeField("isExpress", event.target.checked)}
                />
                <span className="switch-track" />
              </label>
            </div>
          </div>
        </div>

        <div className="form-footer">
          <div className="rate-note">
            {isKiloan
              ? "Rp7.000/kg · Diskon 10% mulai 5 kg"
              : "Rp15.000/item · Potongan Rp5.000 mulai 2 item"}
          </div>
          <button
            className="submit-button"
            type="submit"
            disabled={isFull || isSubmitting}
          >
            <span>{isSubmitting ? "Menyimpan..." : "Simpan pesanan"}</span>
            <span className="submit-arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}
