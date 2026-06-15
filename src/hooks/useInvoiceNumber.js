/**
 * useInvoiceNumber
 * ─────────────────────────────────────────────────────────────
 * Generates a sequential invoice number that persists across
 * browser sessions using localStorage.
 *
 * Format:  INV-YYYY-XXXX
 *   YYYY  = current year  (auto, resets counter each new year)
 *   XXXX  = zero-padded sequential counter  e.g. 0001, 0002 …
 *
 * localStorage keys used:
 *   "inv_counter"      – last used number  (integer)
 *   "inv_counter_year" – year the counter was last incremented
 *
 * The counter resets to 0001 every new calendar year so you
 * get  INV-2026-0001 … INV-2026-9999  then  INV-2027-0001 …
 * ─────────────────────────────────────────────────────────────
 */

import { useRef } from "react";

const STORAGE_KEY_COUNTER = "inv_counter";
const STORAGE_KEY_YEAR    = "inv_counter_year";

function getNextInvoiceNumber() {
  const currentYear = new Date().getFullYear();

  // Read saved values
  const savedYear    = parseInt(localStorage.getItem(STORAGE_KEY_YEAR)    || "0", 10);
  const savedCounter = parseInt(localStorage.getItem(STORAGE_KEY_COUNTER) || "0", 10);

  // If it's a new year, reset the counter back to 1
  const nextCounter = savedYear === currentYear ? savedCounter + 1 : 1;

  // Save updated values back to localStorage
  localStorage.setItem(STORAGE_KEY_YEAR,    String(currentYear));
  localStorage.setItem(STORAGE_KEY_COUNTER, String(nextCounter));

  // Pad the counter to 4 digits:  1 → "0001",  42 → "0042"
  const paddedCounter = String(nextCounter).padStart(4, "0");

  return `INV-${currentYear}-${paddedCounter}`;
}

export function useInvoiceNumber() {
  // useRef so the number is generated ONCE and never changes
  // during the component's lifetime (even across re-renders)
  const invoiceNum = useRef(getNextInvoiceNumber());
  return invoiceNum.current;
}