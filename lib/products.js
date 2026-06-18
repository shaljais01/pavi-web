// Catalog data layer.
//
// Products live in a Supabase `products` table (managed from the Supabase
// dashboard — see SETUP-SUPABASE.md). The functions below read from Supabase
// and fall back to the embedded SEED array when Supabase isn't configured yet
// or a query fails, so the site always renders.
//
// formatPrice is a pure helper and stays synchronous (used in many files).

import { supabase } from "./supabase/server";

const MATERIAL = "18k gold plated stainless steel";

// Canonical category list (and display order for the shop filter chips).
// These are the valid values to type into the `category` field in Supabase.
export const CATEGORIES = [
  "Earrings",
  "Necklaces",
  "Rings",
  "Anklets",
  "Bracelets",
  "Hand Chains",
];

// Fallback data — mirrors supabase/seed.sql. Used when Supabase is unset/down.
export const SEED = [
  {
    id: "aria-hoops",
    name: "Aria Hoops",
    price: 599,
    rating: 4.9,
    reviews: 128,
    badge: "Bestseller",
    badgeStyle: "gold",
    icon: "hoop",
    imageUrl: null,
    images: [],
    tier: "Starter",
    category: "Earrings",
    blurb: "Everyday gold hoops that go from desk to dinner.",
    description:
      "Our most-loved hoops — lightweight enough to forget you're wearing them, polished enough to dress up any look. The pair you'll reach for every single day.",
    details: [
      MATERIAL,
      "Waterproof & anti-tarnish",
      "Hypoallergenic · nickel-free",
      "Diameter ≈ 20mm · secure click clasp",
    ],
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
    imageUrl: null,
    images: [],
    tier: "Everyday",
    category: "Necklaces",
    blurb: "A delicate pendant that layers with everything.",
    description:
      "A fine chain and a quiet little pendant that catches the light. Wear it solo for minimalist days or layer it into your stack.",
    details: [
      MATERIAL,
      "Waterproof & anti-tarnish",
      "Hypoallergenic · nickel-free",
      'Chain ≈ 16" + 2" extender',
    ],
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
    imageUrl: null,
    images: [],
    tier: "Starter",
    category: "Rings",
    blurb: "A slim stackable band with a tiny sparkle.",
    description:
      "A whisper-thin band with a single glimmer — perfect alone or stacked three-high. The easiest way to start your PAVI collection.",
    details: [
      MATERIAL,
      "Waterproof & anti-tarnish",
      "Hypoallergenic · nickel-free",
      "Available in sizes 6–9",
    ],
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
    imageUrl: null,
    images: [],
    tier: "Statement",
    category: "Necklaces",
    blurb: "A bold link chain that anchors any outfit.",
    description:
      "Our statement chain — substantial, smooth, and endlessly wearable. The piece that makes a plain white tee look intentional.",
    details: [
      MATERIAL,
      "Waterproof & anti-tarnish",
      "Hypoallergenic · nickel-free",
      'Length ≈ 18" · lobster clasp',
    ],
  },
  {
    id: "lina-studs",
    name: "Lina Studs",
    price: 349,
    rating: 4.9,
    reviews: 61,
    badge: null,
    badgeStyle: null,
    icon: "stud",
    imageUrl: null,
    images: [],
    tier: "Starter",
    category: "Earrings",
    blurb: "Tiny everyday studs you never take off.",
    description:
      "The set-and-forget studs — small, sweet, and made to be worn through showers, workouts, and everything in between.",
    details: [
      MATERIAL,
      "Waterproof & anti-tarnish",
      "Hypoallergenic · nickel-free",
      "≈ 5mm · butterfly backs",
    ],
  },
  {
    id: "tara-bracelet",
    name: "Tara Bracelet",
    price: 1199,
    rating: 4.8,
    reviews: 38,
    badge: null,
    badgeStyle: null,
    icon: "bracelet",
    imageUrl: null,
    images: [],
    tier: "Statement",
    category: "Bracelets",
    blurb: "A dainty chain bracelet with an adjustable fit.",
    description:
      "A fine, fluid chain that sits perfectly on the wrist. Adjustable so it's just-right whether you're typing or toasting.",
    details: [
      MATERIAL,
      "Waterproof & anti-tarnish",
      "Hypoallergenic · nickel-free",
      'Adjustable 6"–8"',
    ],
  },
];

// Map a Supabase row (snake_case) to the shape components expect (camelCase).
function mapRow(row) {
  // `images` is the gallery (text[]). For backward compatibility, if only the
  // single `image_url` is set, treat it as a one-image gallery. The card's main
  // image (`imageUrl`) is always the first gallery image.
  const images = row.images?.length
    ? row.images
    : row.image_url
    ? [row.image_url]
    : [];
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    rating: row.rating,
    reviews: row.reviews ?? 0,
    badge: row.badge,
    badgeStyle: row.badge_style,
    icon: row.icon,
    images,
    imageUrl: images[0] ?? null,
    tier: row.tier,
    category: row.category,
    blurb: row.blurb,
    description: row.description,
    details: row.details ?? [],
    inStock: row.in_stock ?? true,
  };
}

// All products, ordered. Falls back to SEED when Supabase is unset or errors.
export async function getProducts() {
  if (!supabase) return SEED;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    console.warn("[products] Supabase read failed, using SEED:", error?.message);
    return SEED;
  }
  return data.map(mapRow);
}

export async function getProduct(id) {
  const all = await getProducts();
  return all.find((p) => p.id === id);
}

// Related products: same category first, then fill with others.
export async function relatedProducts(id, n = 4) {
  const all = await getProducts();
  const current = all.find((p) => p.id === id);
  const others = all.filter((p) => p.id !== id);
  if (!current) return others.slice(0, n);

  const sameCategory = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, n);
}

export const formatPrice = (n) => `₹${n.toLocaleString("en-IN")}`;
