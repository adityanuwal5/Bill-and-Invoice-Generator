import "../styles/InvoiceHeader.css";
import { todayLabel } from "../utils/helpers";

function LogoIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="invoice-header__logo-icon"
    >
      {/* Back page */}
      <rect x="8" y="13" width="24" height="30" rx="3" fill="none"
        stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>

      {/* Middle page */}
      <rect x="12" y="9" width="24" height="30" rx="3" fill="none"
        stroke="rgba(255,255,255,0.45)" strokeWidth="1.5"/>

      {/* Front page — solid white */}
      <rect x="16" y="5" width="24" height="30" rx="3" fill="white"/>

      {/* ₹ rupee symbol centred on front page */}
      <text
        x="28"
        y="19"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fontFamily="Arial, sans-serif"
        fill="#1a2a5e"
      >
        ₹
      </text>

      {/* Horizontal lines on front page */}
      <line x1="21" y1="24" x2="35" y2="24"
        stroke="#1a2a5e" strokeWidth="1.8" strokeLinecap="round" opacity="0.3"/>
      <line x1="21" y1="29" x2="32" y2="29"
        stroke="#1a2a5e" strokeWidth="1.8" strokeLinecap="round" opacity="0.3"/>
    </svg>
  );
}

export default function InvoiceHeader({ invoiceNum, onExport }) {
  return (
    <div className="invoice-header">

      {/* ── Left: Logo (icon + app name) + invoice number ── */}
      <div className="invoice-header__left">

        {/* App logo block */}
        <div className="invoice-header__logo">
          <LogoIcon />
          <div className="invoice-header__brand">
            <span className="invoice-header__brand-name">Bill &amp; Invoice</span>
            <span className="invoice-header__brand-sub">Generator</span>
          </div>
        </div>

        {/* Vertical divider */}
        <div className="invoice-header__divider" aria-hidden="true" />

        {/* Invoice number */}
        <div>
          <p className="invoice-header__label">Tax Invoice</p>
          <p className="invoice-header__number">{invoiceNum}</p>
        </div>

      </div>

      {/* ── Center: date blended into header ── */}
      <div className="invoice-header__date">
        <p className="invoice-header__date-label">Date</p>
        <p className="invoice-header__date-value">{todayLabel()}</p>
      </div>

      {/* ── Right: Export button ── */}
      <button className="invoice-header__export-btn" onClick={onExport}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
          strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Export PDF
      </button>
    </div>
  );
}