import { useState } from "react";
import Modal from "./Modal";
import { generateId } from "../utils/helpers";
import "../styles/PartyModal.css";

export default function PartyModal({ parties, onClose, onSave }) {
  const [list, setList] = useState(parties);
  const [newName, setNewName] = useState("");

  const add = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setList((prev) => [...prev, { id: generateId(), name: trimmed }]);
    setNewName("");
  };

  const remove = (id) => setList((prev) => prev.filter((p) => p.id !== id));

  const icon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );

  return (
    <Modal title="Manage Parties" icon={icon} onClose={onClose} width={420}>
      <div className="party-modal__add-row">
        <input
          className="party-modal__input"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="Enter party name…"
          autoFocus
        />
        <button className="party-modal__add-btn" onClick={add}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>

      {list.length === 0 ? (
        <div className="party-modal__empty">No parties yet. Add one above.</div>
      ) : (
        <ul className="party-modal__list">
          {list.map((p) => (
            <li key={p.id} className="party-modal__item">
              <div className="party-modal__avatar">
                {p.name.charAt(0).toUpperCase()}
              </div>
              <span className="party-modal__name">{p.name}</span>
              <button
                className="party-modal__remove-btn"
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

      <div className="party-modal__actions">
        <button className="party-modal__cancel-btn" onClick={onClose}>Cancel</button>
        <button className="party-modal__save-btn" onClick={() => onSave(list)}>
          Save changes
        </button>
      </div>
    </Modal>
  );
}