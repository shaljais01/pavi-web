"use client";

import Link from "next/link";
import { useCart } from "./cart/CartContext";

export default function BagLink() {
  const { count } = useCart();
  return (
    <Link href="/cart" className="hover:text-goldd transition">
      Bag ({count})
    </Link>
  );
}
