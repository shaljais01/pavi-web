import Butterfly from "./Butterfly";

// Butterflies + sparkles scattered across the homepage. Click-through overlay.
const FIELD = [
  { top: "5%", left: "4%", size: 44, fly: "fly1", dur: 23, delay: 0 },
  { top: "9%", left: "70%", size: 30, fly: "fly3", dur: 21, delay: 1.4 },
  { top: "13%", left: "90%", size: 36, fly: "fly2", dur: 27, delay: 2 },
  { top: "22%", left: "20%", size: 26, fly: "fly2", dur: 22, delay: 3.2 },
  { top: "29%", left: "3%", size: 30, fly: "fly3", dur: 20, delay: 1 },
  { top: "34%", left: "62%", size: 40, fly: "fly1", dur: 26, delay: 0.8 },
  { top: "38%", left: "93%", size: 50, fly: "fly1", dur: 29, delay: 3 },
  { top: "47%", left: "30%", size: 28, fly: "fly3", dur: 18, delay: 2.1 },
  { top: "50%", left: "8%", size: 32, fly: "fly2", dur: 24, delay: 0.5 },
  { top: "55%", left: "70%", size: 34, fly: "fly1", dur: 25, delay: 1.7 },
  { top: "58%", left: "88%", size: 26, fly: "fly3", dur: 19, delay: 2.5 },
  { top: "66%", left: "24%", size: 36, fly: "fly2", dur: 23, delay: 3.6 },
  { top: "70%", left: "5%", size: 42, fly: "fly1", dur: 28, delay: 1.5 },
  { top: "76%", left: "60%", size: 30, fly: "fly3", dur: 20, delay: 0.9 },
  { top: "78%", left: "91%", size: 34, fly: "fly2", dur: 22, delay: 3.5 },
  { top: "86%", left: "14%", size: 32, fly: "fly3", dur: 21, delay: 1.2 },
  { top: "90%", left: "44%", size: 26, fly: "fly2", dur: 24, delay: 2.8 },
  { top: "93%", left: "80%", size: 40, fly: "fly1", dur: 25, delay: 2.2 },
];

const SPARKLES = [
  { top: "8%", left: "30%", size: 16, delay: 0, dur: 3 },
  { top: "11%", left: "55%", size: 11, delay: 1.1, dur: 3.6 },
  { top: "18%", left: "12%", size: 13, delay: 0.6, dur: 3.2 },
  { top: "21%", left: "82%", size: 18, delay: 2, dur: 4 },
  { top: "33%", left: "44%", size: 12, delay: 1.5, dur: 3.4 },
  { top: "36%", left: "16%", size: 15, delay: 0.3, dur: 3.8 },
  { top: "44%", left: "72%", size: 11, delay: 2.4, dur: 3 },
  { top: "49%", left: "52%", size: 17, delay: 1, dur: 4.2 },
  { top: "57%", left: "20%", size: 13, delay: 0.8, dur: 3.5 },
  { top: "63%", left: "90%", size: 15, delay: 2.2, dur: 3.3 },
  { top: "68%", left: "40%", size: 12, delay: 1.6, dur: 3.9 },
  { top: "74%", left: "12%", size: 16, delay: 0.4, dur: 3.1 },
  { top: "82%", left: "66%", size: 13, delay: 2.6, dur: 3.7 },
  { top: "88%", left: "30%", size: 18, delay: 1.3, dur: 4 },
  { top: "92%", left: "58%", size: 12, delay: 0.7, dur: 3.4 },
];

export default function ButterflyField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[20]" aria-hidden="true">
      {SPARKLES.map((s, i) => (
        <span
          key={`s-${i}`}
          className="spark"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            color: "#C9A24B",
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          ✦
        </span>
      ))}

      {FIELD.map((b, i) => (
        <span
          key={`b-${i}`}
          className={`absolute opacity-80 ${b.fly}`}
          style={{
            top: b.top,
            left: b.left,
            width: b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <Butterfly
            className="w-full flutter"
            style={{ animationDuration: "3.6s", animationDelay: `${b.delay}s` }}
          />
        </span>
      ))}
    </div>
  );
}
