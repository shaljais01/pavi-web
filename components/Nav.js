import Link from "next/link";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-[7vw] py-6 border-b border-[#ece2d4] bg-ivory/90 backdrop-blur-md">
      <div className="hidden md:flex gap-9 text-[13.5px] tracking-[1.2px] uppercase">
        <Link href="/" className="opacity-80 hover:opacity-100 hover:text-goldd transition">Shop</Link>
        <Link href="/" className="opacity-80 hover:opacity-100 hover:text-goldd transition">Bestsellers</Link>
        <Link href="/about" className="opacity-80 hover:opacity-100 hover:text-goldd transition">Our Story</Link>
        <Link href="/" className="opacity-80 hover:opacity-100 hover:text-goldd transition">Stack Builder</Link>
      </div>

      <Link href="/" className="text-center">
        <div className="font-serif text-[30px] font-bold tracking-[7px] leading-none text-ink">
          PAVI
        </div>
        <div className="text-[9.5px] tracking-[5px] text-goldd font-medium -mt-[3px]">
          PURE
        </div>
      </Link>

      <div className="flex gap-[22px] items-center text-[13px] tracking-[1.2px] uppercase">
        <span className="hidden md:inline">Account</span>
        <span>Bag (0)</span>
      </div>
    </nav>
  );
}
