import { generateId } from "../utils/helpers";
import "../styles/DiscountChain.css";

export default function DiscountChain({ discounts, onChange }) {
  const add = () => onChange([...discounts, { id: generateId(), value: "" }]);
  const remove = (id) => onChange(discounts.filter((d) => d.id !== id));
  const update = (id, val) =>
    onChange(discounts.map((d) => (d.id === id ? { ...d, value: val } : d)));

  return (
    <div className="discount-chain">
      {discounts.map((d, i) => (
        <span key={d.id} className="discount-chain__pill">
          {i > 0 && <span className="discount-chain__plus">+</span>}
          <span className="discount-chain__label">D{i + 1}</span>
          <input
            type="number"
            min="0"
            max="100"
            value={d.value}
            onChange={(e) => update(d.id, e.target.value)}
            placeholder="0"
            className="discount-chain__input"
          />
          <span className="discount-chain__pct">%</span>
          <button
            className="discount-chain__remove"
            onClick={() => remove(d.id)}
            aria-label={`Remove D${i + 1}`}
          >
            ×
          </button>
        </span>
      ))}
      <button className="discount-chain__add-btn" onClick={add}>
        + D{discounts.length + 1}
      </button>
    </div>
  );
}