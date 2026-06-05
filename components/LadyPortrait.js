// Elegant illustrated portrait — a woman wearing a layered necklace + drop earrings.
// On-brand placeholder in the champagne palette. To use a real photo later, replace
// <LadyPortrait/> in Hero.js with a next/image <Image fill .../> of your model shot.

export default function LadyPortrait({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 460"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a woman wearing PAVI jewellery"
    >
      {/* soft spotlight halo */}
      <ellipse cx="180" cy="210" rx="150" ry="200" fill="#FBF3E2" opacity="0.5" />

      {/* hair (back) */}
      <path
        d="M180 20 C 250 20, 282 78, 276 152 C 272 224, 256 286, 248 332 L 230 332 C 242 272, 248 212, 242 162 C 238 122, 218 98, 180 98 C 142 98, 122 122, 118 162 C 112 212, 118 272, 130 332 L 112 332 C 104 286, 88 224, 84 152 C 78 78, 110 20, 180 20 Z"
        fill="#5E4326"
      />

      {/* dress / shoulders */}
      <path
        d="M92 460 C 98 366, 134 296, 180 296 C 226 296, 262 366, 268 460 Z"
        fill="#FBF3E2"
        stroke="#cdbb96"
        strokeWidth="1.4"
      />

      {/* neck */}
      <path
        d="M158 206 L158 252 C158 270 202 270 202 252 L202 206 Z"
        fill="#F0D6B4"
        stroke="#4a3a22"
        strokeWidth="1.2"
      />
      <path
        d="M158 208 C160 240 166 258 186 266 C170 262 166 240 166 214 Z"
        fill="#E3C29A"
        opacity="0.5"
      />

      {/* face */}
      <ellipse cx="180" cy="150" rx="58" ry="72" fill="#F0D6B4" stroke="#4a3a22" strokeWidth="1.4" />

      {/* hair (front sweeps) */}
      <path d="M122 122 C 118 94, 150 96, 180 96 C 210 96, 242 94, 238 122 C 232 106, 210 112, 180 114 C 150 112, 128 106, 122 122 Z" fill="#5E4326" />
      <path d="M120 152 C 112 112, 122 94, 132 90 C 120 122, 126 152, 132 178 C 124 174, 121 164, 120 152 Z" fill="#5E4326" />
      <path d="M240 152 C 248 112, 238 94, 228 90 C 240 122, 234 152, 228 178 C 236 174, 239 164, 240 152 Z" fill="#5E4326" />

      {/* brows */}
      <path d="M150 128 Q162 122 175 127" stroke="#4a3a22" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M185 127 Q198 122 210 128" stroke="#4a3a22" strokeWidth="1.4" strokeLinecap="round" />

      {/* closed, serene eyes + lashes */}
      <path d="M150 141 Q162 150 175 142" stroke="#4a3a22" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M185 142 Q198 150 210 141" stroke="#4a3a22" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M150 141 l-4 3 M175 142 l4 3 M185 142 l-4 3 M210 141 l4 3" stroke="#4a3a22" strokeWidth="1" strokeLinecap="round" />

      {/* nose */}
      <path d="M180 148 L175 170 Q180 175 185 170" stroke="#4a3a22" strokeWidth="1.2" strokeLinecap="round" />

      {/* blush */}
      <ellipse cx="152" cy="172" rx="11" ry="6" fill="#E9B7AE" opacity="0.45" />
      <ellipse cx="208" cy="172" rx="11" ry="6" fill="#E9B7AE" opacity="0.45" />

      {/* lips */}
      <path d="M166 188 Q180 181 194 188 Q180 198 166 188 Z" fill="#C97F77" stroke="#a85f57" strokeWidth="0.8" />
      <path d="M166 188 Q180 191 194 188" stroke="#a85f57" strokeWidth="0.8" />

      {/* drop earrings */}
      <circle cx="120" cy="178" r="3" fill="#B89846" />
      <path d="M120 181 C 112 190, 112 204, 120 210 C 128 204, 128 190, 120 181 Z" fill="#FFF4D6" stroke="#9b7e2c" strokeWidth="1.4" />
      <circle cx="240" cy="178" r="3" fill="#B89846" />
      <path d="M240 181 C 232 190, 232 204, 240 210 C 248 204, 248 190, 240 181 Z" fill="#FFF4D6" stroke="#9b7e2c" strokeWidth="1.4" />

      {/* layered necklace */}
      <path d="M150 250 Q180 266 210 250" stroke="#B89846" strokeWidth="1.8" />
      <path d="M138 256 Q180 286 222 256" stroke="#B89846" strokeWidth="1.8" />
      <path d="M126 262 Q180 304 234 262" stroke="#B89846" strokeWidth="1.8" />

      {/* pendant */}
      <circle cx="180" cy="300" r="5" stroke="#9b7e2c" strokeWidth="1.6" />
      <path d="M180 308 C 167 320, 167 342, 180 354 C 193 342, 193 320, 180 308 Z" stroke="#9b7e2c" strokeWidth="1.6" fill="#FFF4D6" />
      <path d="M180 320 L189 333 L180 346 L171 333 Z" fill="#E2C982" stroke="#9b7e2c" strokeWidth="0.8" />
    </svg>
  );
}
