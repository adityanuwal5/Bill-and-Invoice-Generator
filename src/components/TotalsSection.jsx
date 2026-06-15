import { formatINR } from "../utils/helpers";
import "../styles/TotalsSection.css";

export default function TotalsSection({ subtotalMRP, grandTotal }) {
  const saved = subtotalMRP - grandTotal;
  const hasSaving = saved > 0.005;

  return (
    <div className="totals">
      <div className="totals__card">
        <div className="totals__row">
          <span className="totals__label">Subtotal (MRP)</span>
          <span className="totals__value">{formatINR(subtotalMRP)}</span>
        </div>

        {hasSaving && (
          <div className="totals__row">
            <span className="totals__label">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"
                style={{ verticalAlign: "middle", marginRight: 4 }}>
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
              Discount saved
            </span>
            <span className="totals__saved-value">− {formatINR(saved)}</span>
          </div>
        )}

        <div className="totals__divider" />

        <div className="totals__grand-row">
          <span className="totals__grand-label">Grand Total</span>
          <span className="totals__grand-value">{formatINR(grandTotal)}</span>
        </div>

        {hasSaving && (
          <div className="totals__savings-pill">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            You saved {formatINR(saved)} ({((saved / subtotalMRP) * 100).toFixed(1)}%)
          </div>
        )}
      </div>
    </div>
  );
}