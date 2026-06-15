import "../styles/InvoiceFooter.css";

export default function InvoiceFooter({ invoiceNum }) {
  return (
    <div className="invoice-footer">
      <span className="invoice-footer__note">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"
          style={{ verticalAlign: "middle", marginRight: 5 }}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        Compound discounts apply sequentially — each discount is on the net after the previous.
      </span>
      <span className="invoice-footer__num">{invoiceNum}</span>
    </div>
  );
}