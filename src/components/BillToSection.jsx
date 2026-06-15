import "../styles/BillToSection.css";

export default function BillToSection({ parties, selectedParty, onSelect, onManage }) {
  const selected = parties.find((p) => p.id === selectedParty);

  return (
    <div className="bill-to">
      <div className="bill-to__label-row">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
        <span>Bill to</span>
      </div>

      <div className="bill-to__row">
        <div className={`bill-to__avatar${selected ? "" : " bill-to__avatar--empty"}`}>
          {selected ? selected.name.charAt(0).toUpperCase() : "?"}
        </div>

        <select
          className="bill-to__select"
          value={selectedParty}
          onChange={(e) => onSelect(e.target.value)}
        >
          <option value="">— Select party —</option>
          {parties.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        <button className="bill-to__manage-btn" onClick={onManage}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          Manage parties
        </button>
      </div>
    </div>
  );
}