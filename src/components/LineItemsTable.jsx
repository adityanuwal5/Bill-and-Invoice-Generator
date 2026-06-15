import DiscountChain from "./DiscountChain";
import { formatINR } from "../utils/helpers";
import "../styles/LineItemsTable.css";

export default function LineItemsTable({
  lines, products, onUpdate, onRemove, onAdd, onManageProducts,
}) {
  return (
    <div className="line-items">

      {/* ── Toolbar ── */}
      <div className="line-items__toolbar">
        <span className="line-items__toolbar-title">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
          Line items
        </span>
        <button className="line-items__manage-btn" onClick={onManageProducts}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          </svg>
          Manage products
        </button>
      </div>

      {/* ══════════════════════════════════════
          DESKTOP TABLE  — hidden on ≤ 640px
      ══════════════════════════════════════ */}
      <div className="line-items__table-wrap">
        <table className="line-items__table">
          <thead>
            <tr className="line-items__head-row">
              <th className="line-items__th" style={{ width: 36 }}>#</th>
              <th className="line-items__th" style={{ minWidth: 160 }}>Product / Description</th>
              <th className="line-items__th line-items__th--right" style={{ width: 72 }}>Qty</th>
              <th className="line-items__th line-items__th--right" style={{ width: 110 }}>MRP / Unit</th>
              <th className="line-items__th" style={{ minWidth: 190 }}>Discount chain</th>
              <th className="line-items__th line-items__th--right" style={{ width: 105 }}>Gross (MRP)</th>
              <th className="line-items__th line-items__th--right" style={{ width: 110 }}>Net price</th>
              <th className="line-items__th" style={{ width: 32 }}></th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l, i) => (
              <tr key={l.id} className={i % 2 === 0 ? "line-items__row--even" : "line-items__row--odd"}>
                <td className="line-items__td line-items__td--num">{i + 1}</td>

                <td className="line-items__td">
                  <div className="line-items__product-cell">
                    <select className="line-items__select" value={l.productId}
                      onChange={(e) => onUpdate(l.id, "productId", e.target.value)}>
                      <option value="">Custom…</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                    {!l.productId && (
                      <input className="line-items__input" value={l.customName}
                        onChange={(e) => onUpdate(l.id, "customName", e.target.value)}
                        placeholder="Product name" />
                    )}
                  </div>
                </td>

                <td className="line-items__td line-items__td--right">
                  <input type="number" min="0"
                    className="line-items__input line-items__input--sm"
                    value={l.qty}
                    onChange={(e) => onUpdate(l.id, "qty", e.target.value)} />
                </td>

                <td className="line-items__td line-items__td--right">
                  <div className="line-items__mrp-wrap">
                    <span className="line-items__rupee">₹</span>
                    <input type="number" min="0"
                      className="line-items__input line-items__input--mrp"
                      value={l.mrp}
                      onChange={(e) => onUpdate(l.id, "mrp", e.target.value)}
                      readOnly={!!l.productId} />
                  </div>
                </td>

                <td className="line-items__td">
                  <DiscountChain discounts={l.discounts}
                    onChange={(d) => onUpdate(l.id, "discounts", d)} />
                  {l.discounts.length > 0 && l.netUnit !== undefined && (
                    <div className="discount-chain__net-hint">
                      Net/unit: <strong>{formatINR(l.netUnit)}</strong>
                    </div>
                  )}
                </td>

                <td className="line-items__td line-items__td--right">
                  {l.gross > 0
                    ? <span className="line-items__gross">{formatINR(l.gross)}</span>
                    : <span className="line-items__dash">—</span>}
                </td>

                <td className="line-items__td line-items__td--right">
                  {l.netPrice > 0
                    ? <span className="line-items__net-price">{formatINR(l.netPrice)}</span>
                    : <span className="line-items__dash">—</span>}
                </td>

                <td className="line-items__td">
                  {lines.length > 1 && (
                    <button className="line-items__remove-btn"
                      onClick={() => onRemove(l.id)} aria-label="Remove line">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ══════════════════════════════════════
          MOBILE CARD LIST  — hidden on ≥ 641px
      ══════════════════════════════════════ */}
      <div className="line-items__cards">
        {lines.map((l, i) => (
          <div key={l.id} className="line-items__card">

            {/* Card header: row number + remove */}
            <div className="line-items__card-header">
              <span className="line-items__card-num">Item {i + 1}</span>
              {lines.length > 1 && (
                <button className="line-items__remove-btn"
                  onClick={() => onRemove(l.id)} aria-label="Remove item">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6M14 11v6" />
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
              )}
            </div>

            {/* Fields grid */}
            <div className="line-items__card-grid">

              {/* Product — full width */}
              <div className="line-items__card-field line-items__card-field--full">
                <span className="line-items__card-label">Product</span>
                <select className="line-items__select" value={l.productId}
                  onChange={(e) => onUpdate(l.id, "productId", e.target.value)}>
                  <option value="">Custom…</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                {!l.productId && (
                  <input className="line-items__input" value={l.customName}
                    onChange={(e) => onUpdate(l.id, "customName", e.target.value)}
                    placeholder="Product name" style={{ marginTop: 6 }} />
                )}
              </div>

              {/* Qty */}
              <div className="line-items__card-field">
                <span className="line-items__card-label">Qty</span>
                <input type="number" min="0"
                  className="line-items__input"
                  value={l.qty}
                  onChange={(e) => onUpdate(l.id, "qty", e.target.value)} />
              </div>

              {/* MRP */}
              <div className="line-items__card-field">
                <span className="line-items__card-label">MRP / Unit</span>
                <div className="line-items__mrp-wrap" style={{ justifyContent: "flex-start" }}>
                  <span className="line-items__rupee">₹</span>
                  <input type="number" min="0"
                    className="line-items__input"
                    style={{ paddingLeft: 20, width: "100%" }}
                    value={l.mrp}
                    onChange={(e) => onUpdate(l.id, "mrp", e.target.value)}
                    readOnly={!!l.productId} />
                </div>
              </div>

              {/* Discount chain — full width */}
              <div className="line-items__card-field line-items__card-field--full">
                <span className="line-items__card-label">Discount chain</span>
                <DiscountChain discounts={l.discounts}
                  onChange={(d) => onUpdate(l.id, "discounts", d)} />
                {l.discounts.length > 0 && l.netUnit !== undefined && (
                  <div className="discount-chain__net-hint">
                    Net/unit: <strong>{formatINR(l.netUnit)}</strong>
                  </div>
                )}
              </div>
            </div>

            {/* Summary: Gross → Net */}
            <div className="line-items__card-summary">
              <div className="line-items__card-summary-item">
                <span className="line-items__card-summary-label">Gross (MRP)</span>
                <span className="line-items__card-summary-value line-items__card-summary-value--gross">
                  {l.gross > 0 ? formatINR(l.gross) : "—"}
                </span>
              </div>
              <div className="line-items__card-summary-item" style={{ textAlign: "right" }}>
                <span className="line-items__card-summary-label">Net price</span>
                <span className="line-items__card-summary-value">
                  {l.netPrice > 0 ? formatINR(l.netPrice) : "—"}
                </span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add line button */}
      <div className="line-items__add-wrap">
        <button className="line-items__add-btn" onClick={onAdd}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add line item
        </button>
      </div>

    </div>
  );
}