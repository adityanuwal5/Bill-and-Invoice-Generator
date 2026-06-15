import { useState, useCallback } from "react";
import "./styles/global.css";

import InvoiceHeader   from "./components/InvoiceHeader";
import BillToSection   from "./components/BillToSection";
import LineItemsTable  from "./components/LineItemsTable";
import TotalsSection   from "./components/TotalsSection";
import InvoiceFooter   from "./components/InvoiceFooter";
import PartyModal      from "./components/PartyModal";
import ProductModal    from "./components/ProductModal";

import { usePdfExport }      from "./hooks/usePdfExport";
import { useInvoiceNumber }  from "./hooks/useInvoiceNumber";
import {
  generateId,
  applyDiscountChain,
  SAMPLE_PRODUCTS,
  SAMPLE_PARTIES,
} from "./utils/helpers";

const emptyLine = () => ({
  id: generateId(),
  productId: "",
  customName: "",
  qty: 1,
  mrp: "",
  discounts: [],
});

export default function BillInvoiceGenerator() {
  // Sequential invoice number persisted in localStorage
  const invoiceNum = useInvoiceNumber();

  const [parties, setParties]               = useState(SAMPLE_PARTIES);
  const [products, setProducts]             = useState(SAMPLE_PRODUCTS);
  const [selectedParty, setSelectedParty]   = useState("");
  const [lines, setLines]                   = useState([emptyLine()]);
  const [showPartyModal, setShowPartyModal]     = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);

  const updateLine = useCallback((id, key, val) => {
    setLines((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        if (key === "productId" && val) {
          const prod = products.find((p) => p.id === val);
          return { ...l, productId: val, customName: prod?.name ?? l.customName, mrp: prod?.mrp ?? l.mrp };
        }
        return { ...l, [key]: val };
      })
    );
  }, [products]);

  const removeLine = (id) => setLines((prev) => prev.filter((l) => l.id !== id));
  const addLine    = ()   => setLines((prev) => [...prev, emptyLine()]);

  const computedLines = lines.map((l) => {
    const qty     = Number(l.qty) || 0;
    const mrp     = Number(l.mrp) || 0;
    const gross   = qty * mrp;
    const netUnit = applyDiscountChain(mrp, l.discounts);
    const netPrice = qty * netUnit;
    return { ...l, gross, netPrice, netUnit };
  });

  const subtotalMRP = computedLines.reduce((s, l) => s + l.gross,    0);
  const grandTotal  = computedLines.reduce((s, l) => s + l.netPrice, 0);

  const handleExport = usePdfExport({
    invoiceNum,
    parties, selectedParty, computedLines, subtotalMRP, grandTotal,
  });

  return (
    <div className="app-page">
      <h1 className="sr-only">Bill and Invoice Generator — {invoiceNum}</h1>

      <div className="app-card">
        <InvoiceHeader invoiceNum={invoiceNum} onExport={handleExport} />

        <BillToSection
          parties={parties}
          selectedParty={selectedParty}
          onSelect={setSelectedParty}
          onManage={() => setShowPartyModal(true)}
        />

        <LineItemsTable
          lines={computedLines}
          products={products}
          onUpdate={updateLine}
          onRemove={removeLine}
          onAdd={addLine}
          onManageProducts={() => setShowProductModal(true)}
        />

        <TotalsSection subtotalMRP={subtotalMRP} grandTotal={grandTotal} />

        <InvoiceFooter invoiceNum={invoiceNum} />
      </div>

      {showPartyModal && (
        <PartyModal
          parties={parties}
          onClose={() => setShowPartyModal(false)}
          onSave={(updated) => { setParties(updated); setShowPartyModal(false); }}
        />
      )}

      {showProductModal && (
        <ProductModal
          products={products}
          onClose={() => setShowProductModal(false)}
          onSave={(updated) => { setProducts(updated); setShowProductModal(false); }}
        />
      )}
    </div>
  );
}