// Placeholder catalog. Swap icons for real product photography before launch,
// and replace ratings/reviews with REAL numbers (no fabricated social proof).

export const products = [
  {
    id: "aria-hoops",
    name: "Aria Hoops",
    price: 599,
    rating: 4.9,
    reviews: 128,
    badge: "Bestseller",
    badgeStyle: "gold",
    icon: "hoop",
    tier: "Starter",
  },
  {
    id: "noor-pendant",
    name: "Noor Pendant",
    price: 899,
    rating: 4.8,
    reviews: 96,
    badge: null,
    badgeStyle: null,
    icon: "pendant",
    tier: "Everyday",
  },
  {
    id: "mira-ring",
    name: "Mira Ring",
    price: 449,
    rating: 4.9,
    reviews: 74,
    badge: "New",
    badgeStyle: "rose",
    icon: "ring",
    tier: "Starter",
  },
  {
    id: "elara-chain",
    name: "Elara Chain",
    price: 1499,
    rating: 5.0,
    reviews: 52,
    badge: null,
    badgeStyle: null,
    icon: "chain",
    tier: "Statement",
  },
];

export const formatPrice = (n) => `₹${n.toLocaleString("en-IN")}`;
