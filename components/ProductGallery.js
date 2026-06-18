"use client";

import { useState } from "react";
import { ICONS } from "./Jewels";

// Product image gallery: a main image plus clickable thumbnails.
// Falls back to the line-drawing icon when there are no photos.
export default function ProductGallery({ images = [], icon, name, badge, badgeStyle }) {
  const [active, setActive] = useState(0);
  const Icon = ICONS[icon];
  const main = images.length > 0 ? images[active] : null;

  return (
    <div>
      <div className="relative aspect-square rounded-[20px] overflow-hidden bg-[linear-gradient(160deg,var(--bg2),var(--rose-soft))] flex items-center justify-center">
        <span className="absolute top-5 right-6 text-[22px] text-rose z-[2]">♡</span>
        {badge && (
          <span
            className={`absolute top-5 left-6 text-[11px] tracking-[1.5px] uppercase px-3 py-[6px] rounded-full text-cream z-[2] ${
              badgeStyle === "rose" ? "bg-rose" : "bg-goldd"
            }`}
          >
            {badge}
          </span>
        )}
        {main ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={main} alt={name} className="w-full h-full object-cover" />
        ) : Icon ? (
          <Icon className="w-[46%]" />
        ) : null}
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap gap-3 mt-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={`aspect-square w-[74px] rounded-[12px] overflow-hidden border-2 transition ${
                i === active ? "border-goldd" : "border-transparent hover:border-ink/20"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
