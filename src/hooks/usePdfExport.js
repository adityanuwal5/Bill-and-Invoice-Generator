import { todayLabel, formatINR } from "../utils/helpers";

export function usePdfExport({ invoiceNum, parties, selectedParty, computedLines, subtotalMRP, grandTotal }) {
  return function handleExport() {
    const partyName = parties.find((p) => p.id === selectedParty)?.name || "—";
    const discountStr = (discounts) =>
      discounts.length ? discounts.map((d) => (d.value || "0") + "%").join(" + ") : "—";

    const rows = computedLines
      .map(
        (l, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${l.customName || "—"}</td>
          <td class="r">${l.qty}</td>
          <td class="r">₹${Number(l.mrp || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
          <td class="c">${discountStr(l.discounts)}</td>
          <td class="r">₹${l.gross.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
          <td class="r bold">₹${l.netPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
        </tr>`
      )
      .join("");

    const saved = subtotalMRP - grandTotal;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${invoiceNum}</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; font-size:13px; color:#1a1a2e; background:#fff; padding:32px; }
  .header { background:linear-gradient(135deg,#1a2a5e,#2d44a0); color:white; padding:28px 32px; border-radius:16px; display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; }
  .header h1 { font-size:22px; font-weight:800; letter-spacing:-0.5px; }
  .header .sub { font-size:11px; opacity:0.6; text-transform:uppercase; letter-spacing:0.7px; margin-bottom:4px; }
  .date-chip { background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.25); border-radius:12px; padding:10px 20px; text-align:center; }
  .date-chip .dl { font-size:10px; opacity:0.6; text-transform:uppercase; letter-spacing:0.7px; margin-bottom:3px; }
  .date-chip .dv { font-size:15px; font-weight:700; }
  .bill-to { background:#f8faff; border:1px solid #e0e7ff; border-radius:14px; padding:16px 20px; margin-bottom:24px; }
  .bill-to .bl { font-size:10px; text-transform:uppercase; letter-spacing:0.7px; color:#94a3b8; margin-bottom:6px; }
  .bill-to .bn { font-size:17px; font-weight:700; color:#1a2a5e; }
  table { width:100%; border-collapse:collapse; margin-bottom:24px; }
  th { background:#f1f5ff; padding:10px 12px; text-align:left; font-size:10px; text-transform:uppercase; letter-spacing:0.5px; color:#64748b; border-bottom:2px solid #e0e7ff; }
  td { padding:10px 12px; border-bottom:1px solid #f5f8ff; }
  tr:nth-child(even) { background:#fafbff; }
  .r { text-align:right; }
  .c { text-align:center; }
  .bold { font-weight:700; color:#1a2a5e; }
  .totals { display:flex; justify-content:flex-end; }
  .totals-box { background:linear-gradient(145deg,#f8faff,#eef2ff); border:1.5px solid #e0e7ff; border-radius:16px; padding:20px 24px; min-width:280px; }
  .tot-row { display:flex; justify-content:space-between; margin-bottom:8px; font-size:13px; color:#64748b; }
  .tot-row.grand { margin-top:12px; padding-top:12px; border-top:1.5px solid #c7d2fe; }
  .tot-row.grand span:first-child { font-size:15px; font-weight:700; color:#1a2a5e; }
  .tot-row.grand span:last-child { font-size:22px; font-weight:800; color:#1a2a5e; }
  .saved { color:#16a34a; font-weight:600; }
  .saved-pill { display:inline-flex; align-items:center; gap:5px; margin-top:10px; background:#dcfce7; color:#15803d; font-size:11px; font-weight:700; border-radius:20px; padding:4px 12px; }
  .footer { margin-top:32px; border-top:1px solid #f0f4f8; padding-top:14px; display:flex; justify-content:space-between; font-size:11px; color:#94a3b8; }
  @media print { body { padding: 16px; } }
</style>
</head>
<body>
<div class="header">
  <div>
    <div class="sub">Tax Invoice</div>
    <h1>${invoiceNum}</h1>
  </div>
  <div class="date-chip">
    <div class="dl">Date</div>
    <div class="dv">${todayLabel()}</div>
  </div>
</div>
<div class="bill-to">
  <div class="bl">Bill to</div>
  <div class="bn">${partyName}</div>
</div>
<table>
  <thead>
    <tr>
      <th>#</th><th>Product</th>
      <th class="r">Qty</th><th class="r">MRP/Unit</th>
      <th class="c">Discounts</th><th class="r">Gross</th><th class="r">Net price</th>
    </tr>
  </thead>
  <tbody>${rows}</tbody>
</table>
<div class="totals">
  <div class="totals-box">
    <div class="tot-row"><span>Subtotal (MRP)</span><span>₹${subtotalMRP.toLocaleString("en-IN",{minimumFractionDigits:2})}</span></div>
    ${saved > 0 ? `<div class="tot-row"><span>Discount saved</span><span class="saved">− ₹${saved.toLocaleString("en-IN",{minimumFractionDigits:2})}</span></div>` : ""}
    <div class="tot-row grand"><span>Grand Total</span><span>₹${grandTotal.toLocaleString("en-IN",{minimumFractionDigits:2})}</span></div>
    ${saved > 0 ? `<div class="saved-pill">✓ You saved ₹${saved.toLocaleString("en-IN",{minimumFractionDigits:2})} (${((saved/subtotalMRP)*100).toFixed(1)}%)</div>` : ""}
  </div>
</div>
<div class="footer">
  <span>Compound discounts apply sequentially to running net total.</span>
  <span>${invoiceNum}</span>
</div>
<script>window.onload = function(){ window.print(); }<\/script>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if (!win) {
      const a = document.createElement("a");
      a.href = url;
      a.download = invoiceNum + ".html";
      a.click();
    }
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
}