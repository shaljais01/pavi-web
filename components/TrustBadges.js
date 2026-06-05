const badges = [
  { ic: "🇮🇳", title: "Made in India", sub: "Crafted with care" },
  { ic: "🔒", title: "Secure payments", sub: "UPI · Cards · NetBanking" },
  { ic: "🚚", title: "Fast & free shipping", sub: "On orders over ₹999" },
];

export default function TrustBadges() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-3 border-t border-[#ece2d4] bg-ivory">
      {badges.map((b, i) => (
        <div
          key={b.title}
          className={`py-[34px] px-[22px] text-center text-[13px] tracking-[0.5px] text-inksoft border-[#ece2d4] ${
            i < badges.length - 1 ? "md:border-r" : ""
          } ${i % 2 === 0 ? "border-r md:border-r" : ""}`}
        >
          <div className="text-[22px] mb-2">{b.ic}</div>
          <b className="block text-ink text-[14px] tracking-[0.8px]">{b.title}</b>
          {b.sub}
        </div>
      ))}
    </section>
  );
}
