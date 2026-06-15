export const generateId = () => Math.random().toString(36).slice(2, 9);

export const todayLabel = () =>
  new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(n || 0);

export const applyDiscountChain = (mrp, discounts) => {
  let price = Number(mrp) || 0;
  for (const d of discounts) {
    const pct = Number(d.value) || 0;
    price = price - (price * pct) / 100;
  }
  return price;
};

export const SAMPLE_PRODUCTS = [
  { id: "p1", name: "Product A", mrp: 1000 },
  { id: "p2", name: "Product B", mrp: 1500 },
  { id: "p3", name: "Product C", mrp: 750 },
];

export const SAMPLE_PARTIES = [
  { id: "c1", name: "Acme Corp" },
  { id: "c2", name: "Globe Traders" },
];