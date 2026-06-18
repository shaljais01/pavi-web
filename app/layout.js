import { Cormorant_Garamond, Jost, Parisienne } from "next/font/google";
import "./globals.css";
import { CartProvider } from "../components/cart/CartContext";
import AnnounceBar from "../components/AnnounceBar";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

const parisienne = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-parisienne",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://pavijewellery.com"),
  title: {
    default: "PAVI — Jewelry that keeps up | 18k Gold Plated Stainless Steel",
    template: "%s | PAVI",
  },
  description:
    "PAVI means pure. Waterproof, tarnish-free, hypoallergenic 18k gold plated stainless steel jewellery made for daily wear. Put it on once and forget it's there.",
  keywords: [
    "stainless steel jewellery",
    "waterproof jewellery",
    "anti-tarnish jewellery",
    "hypoallergenic jewellery",
    "daily wear jewellery India",
    "18k gold plated jewellery",
    "PAVI",
  ],
  openGraph: {
    title: "PAVI — Jewelry that keeps up",
    description:
      "Pure 18k gold plated stainless steel jewellery. Waterproof, tarnish-free, kind to skin. Made for the woman building her life.",
    url: "https://pavijewellery.com",
    siteName: "PAVI",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PAVI — Jewelry that keeps up",
    description:
      "Pure 18k gold plated stainless steel jewellery. Waterproof, tarnish-free, kind to skin.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} ${parisienne.variable}`}
    >
      <body className="bg-ivory text-ink font-sans antialiased overflow-x-hidden">
        <CartProvider>
          <AnnounceBar />
          <Nav />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
