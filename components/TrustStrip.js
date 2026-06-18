const items = [
  { title: "Pure on skin", sub: "Hypoallergenic · never green" },
  { title: "100% Waterproof", sub: "Shower · swim · sweat" },
  { title: "Forever shine", sub: "Tarnish-free, every day" },
  { title: "Secure checkout", sub: "UPI · Cards · NetBanking" },
];

export default function TrustStrip() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 border-y border-[#ece2d4] bg-ivory">
      {items.map((it, i) => (
        <div
          key={it.title}
          className={`py-[30px] px-6 text-center text-[13.5px] tracking-[0.5px] text-inksoft border-[#ece2d4] ${
            i < items.length - 1 ? "md:border-r" : ""
          } ${i % 2 === 0 ? "border-r md:border-r" : ""}`}
        >
          <b className="block text-ink text-[15px] mb-[3px] tracking-[1px]">
            {it.title}
          </b>
          {it.sub}
        </div>
      ))}
    </section>
  );
}
