import { useState } from "react";
import Modal from "./Modal";
import { generateId, formatINR } from "../utils/helpers";
import "../styles/ProductModal.css";

export default function ProductModal({ products, onClose, onSave }) {
  const [list, setList] = useState(products);
  const [newName, setNewName] = useState("");
  const [newMrp, setNewMrp] = useState("");
  const [error, setError] = useState("");

  const add = () => {
    const trimmed = newName.trim();
    const mrpNum = Number(newMrp);
    if (!trimmed) { setError("Product name is required."); return; }
    if (!newMrp || mrpNum <= 0) { setError("Enter a valid MRP greater than 0."); return; }
    setError("");
    setList((prev) => [...prev, { id: generateId(), name: trimmed, mrp: mrpNum }]);
    setNewName("");
    setNewMrp("");
  };

  const remove = (id) => setList((prev) => prev.filter((p) => p.id !== id));

  const icon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <line x1="12" y1="12" x2="12" y2="16" />
      <line x1="10" y1="14" x2="14" y2="14" />
    </svg>
  );

  return (
    <Modal title="Manage Products" icon={icon} onClose={onClose} width={500}>
      <div className="product-modal__add-section">
        <div className="product-modal__add-row">
          <input
            className="product-modal__input product-modal__input--name"
            value={newName}
            onChange={(e) => { setNewName(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="Product name…"
            autoFocus
          />
          <div className="product-modal__mrp-wrap">
            <span className="product-modal__rupee">₹</span>
            <input
              type="number"
              className="product-modal__input product-modal__input--mrp"
              value={newMrp}
              onChange={(e) => { setNewMrp(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && add()}
              placeholder="MRP"
            />
          </div>
          <button className="product-modal__add-btn" onClick={add}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add
          </button>
        </div>
        {error && <p className="product-modal__error">{error}</p>}
      </div>

      {list.length === 0 ? (
        <div className="product-modal__empty">No products yet. Add one above.</div>
      ) : (
        <ul className="product-modal__list">
          {list.map((p) => (
            <li key={p.id} className="product-modal__item">
              <div className="product-modal__icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <span className="product-modal__name">{p.name}</span>
              <span className="product-modal__mrp-badge">{formatINR(p.mrp)}</span>
              <button
                className="product-modal__remove-btn"
                onClick={() => remove(p.id)}
                aria-label={`Remove ${p.name}`}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="product-modal__actions">
        <button className="product-modal__cancel-btn" onClick={onClose}>Cancel</button>
        <button className="product-modal__save-btn" onClick={() => onSave(list)}>
          Save changes
        </button>
      </div>
    </Modal>
  );
}