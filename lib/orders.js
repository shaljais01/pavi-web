// Order helpers. Runs in the browser. With no backend yet, the most recent
// order is stored in localStorage so the confirmation page can read it.
// Day 4+: persist orders server-side and email/WhatsApp a confirmation.

const LAST_ORDER_KEY = "pavi-last-order";

export function makeOrderId() {
  const t = Date.now().toString(36).toUpperCase().slice(-5);
  const r = Math.floor(Math.random() * 36 ** 3)
    .toString(36)
    .toUpperCase()
    .padStart(3, "0");
  return `PAVI-${t}${r}`;
}

export function saveLastOrder(order) {
  try {
    localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {}
}

export function getLastOrder() {
  try {
    const s = localStorage.getItem(LAST_ORDER_KEY);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Andaman & Nicobar", "Chandigarh",
  "Dadra & Nagar Haveli and Daman & Diu", "Jammu & Kashmir", "Ladakh",
  "Lakshadweep", "Puducherry",
];
