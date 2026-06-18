import Link from "next/link";
import LadyPortrait from "./LadyPortrait";

export default function Hero() {
  return (
    <section className="grid lg:grid-cols-[1.02fr_0.98fr] items-center gap-12 px-[7vw] pt-[72px] pb-16">
      <div>
        <p className="eyebrow fade flex items-center gap-3 mb-5 before:content-[''] before:w-[34px] before:h-px before:bg-gold">
          18k Gold Plated Stainless Steel
        </p>
        <h1 className="font-serif text-[56px] md:text-[82px] font-semibold leading-[1.02] tracking-[0.5px] fade d1">
          Jewelry that
          <br />
          <em className="shine font-script not-italic block text-[1.25em] leading-[1.55] pt-[0.22em] pb-[0.34em] pl-[0.4em] -ml-[0.4em] -mt-[0.1em]">
            keeps&nbsp;up.
          </em>
        </h1>
        <p className="text-[18.5px] text-inksoft max-w-[450px] mt-6 mb-[34px] fade d2">
          Put it on once and forget it&rsquo;s there. Waterproof, tarnish-free,
          and kind to skin &mdash; made for the woman building her life.
        </p>
        <div className="flex items-center gap-[26px] flex-wrap fade d3">
          <Link
            href="/shop"
            className="bg-ink text-ivory px-[38px] py-[17px] text-[13px] tracking-[2px] uppercase rounded-full shadow-[0_10px_24px_rgba(36,31,26,0.18)] hover:bg-goldd hover:-translate-y-0.5 transition"
          >
            Shop the edit
          </Link>
          <Link
            href="/about"
            className="text-[13px] tracking-[2px] uppercase border-b-[1.5px] border-gold pb-[3px]"
          >
            Our story &rarr;
          </Link>
        </div>
        <div className="flex items-center gap-2.5 mt-7 text-[13.5px] text-inksoft fade d4">
          <span className="text-gold tracking-[2px]">★★★★★</span> Skin-safe &amp;
          hypoallergenic &mdash; loved by early customers
        </div>
      </div>

      <div className="relative aspect-[1/1.06] fade d2">
        <div className="absolute inset-0 rounded-[260px_260px_20px_20px] overflow-hidden bg-[radial-gradient(circle_at_50%_36%,var(--feat1),var(--feat2))] shadow-[0_26px_60px_rgba(176,147,79,0.3)] after:content-[''] after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_50%_28%,rgba(255,251,236,0.5),transparent_58%)]">
          <span className="spark" style={{ top: "16%", right: "25%", fontSize: 21 }}>✦</span>
          <span className="spark" style={{ bottom: "27%", left: "21%", fontSize: 13, animationDelay: "1.2s" }}>✦</span>
          <span className="spark" style={{ top: "40%", left: "14%", fontSize: 11, animationDelay: "0.6s" }}>✦</span>
          <LadyPortrait className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] z-[1]" />
        </div>
      </div>
    </section>
  );
}
