// Illustrated "animated" avatar of the founder — pretty, light-toned, curly
// half-up hair, jhumka earrings, pendant necklace, and a ring on the hand.
// Soft cartoon style in the PAVI palette.
export default function FounderAvatar({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 450"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustrated portrait of the PAVI founder"
    >
      {/* backdrop */}
      <rect width="300" height="450" fill="#F6ECD8" />
      <ellipse cx="150" cy="180" rx="150" ry="180" fill="#FBF3E2" opacity="0.6" />

      {/* hair — back mass */}
      <path
        d="M150 40 C 86 40, 58 96, 64 168 C 67 206, 60 250, 70 300 C 80 332, 98 344, 116 326 C 104 360, 196 360, 184 326 C 202 344, 220 332, 230 300 C 240 250, 233 206, 236 168 C 242 96, 214 40, 150 40 Z"
        fill="#3A2A1E"
      />
      {/* back curl clusters (curly ends) */}
      {[
        [74, 300, 16], [86, 322, 14], [104, 332, 13], [70, 274, 13],
        [226, 300, 16], [214, 322, 14], [196, 332, 13], [230, 274, 13],
        [120, 344, 12], [180, 344, 12], [150, 350, 12],
      ].map(([cx, cy, r], i) => (
        <circle key={`c-${i}`} cx={cx} cy={cy} r={r} fill="#3A2A1E" />
      ))}

      {/* neck */}
      <path d="M128 214 L128 260 C128 284 172 284 172 260 L172 214 Z" fill="#EAC6A4" />
      <path d="M128 220 C130 248 140 266 158 272 C142 266 136 244 136 224 Z" fill="#DBB088" opacity="0.45" />

      {/* blouse / shoulders */}
      <path d="M64 450 C 68 356, 110 296, 150 296 C 190 296, 232 356, 236 450 Z" fill="#F3E7DD" stroke="#e3d3c2" strokeWidth="1.4" />
      <path d="M150 296 C 138 312, 138 326, 150 336 C 162 326, 162 312, 150 296 Z" fill="#ead9c9" />

      {/* face */}
      <ellipse cx="150" cy="150" rx="64" ry="80" fill="#EAC6A4" />

      {/* eyes */}
      <path d="M108 148 Q128 135 147 148 Q128 159 108 148 Z" fill="#FFF8EF" />
      <path d="M153 148 Q172 135 192 148 Q172 159 153 148 Z" fill="#FFF8EF" />
      <circle cx="128" cy="148" r="8.5" fill="#43301E" />
      <circle cx="172" cy="148" r="8.5" fill="#43301E" />
      <circle cx="128" cy="148" r="3.6" fill="#1c120a" />
      <circle cx="172" cy="148" r="3.6" fill="#1c120a" />
      <circle cx="131" cy="145" r="2.1" fill="#FFF8EF" />
      <circle cx="175" cy="145" r="2.1" fill="#FFF8EF" />
      {/* upper lash lines + flicks */}
      <path d="M106 147 Q128 134 148 147" stroke="#2a1d12" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M152 147 Q172 134 194 147" stroke="#2a1d12" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M106 147 l-5 -2 M106 150 l-5 1" stroke="#2a1d12" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M194 147 l5 -2 M194 150 l5 1" stroke="#2a1d12" strokeWidth="1.6" strokeLinecap="round" />

      {/* brows */}
      <path d="M110 131 Q128 122 147 130" stroke="#2f2114" strokeWidth="3" strokeLinecap="round" />
      <path d="M153 130 Q172 122 190 131" stroke="#2f2114" strokeWidth="3" strokeLinecap="round" />

      {/* nose */}
      <path d="M150 152 L146 173 Q150 178 155 173" stroke="#C99B70" strokeWidth="2.2" strokeLinecap="round" />

      {/* blush */}
      <ellipse cx="111" cy="174" rx="13" ry="7" fill="#E7A892" opacity="0.5" />
      <ellipse cx="189" cy="174" rx="13" ry="7" fill="#E7A892" opacity="0.5" />

      {/* lips — fuller, rosy with cupid's bow */}
      <path d="M132 192 Q142 186 150 190 Q158 186 168 192 Q150 200 132 192 Z" fill="#C97E78" />
      <path d="M132 192 Q150 206 168 192 Q150 198 132 192 Z" fill="#BD6F69" />
      <path d="M138 192 Q150 195 162 192" stroke="#9a544c" strokeWidth="1.1" />

      {/* front hair — center part + soft framing */}
      <path d="M150 70 C 118 72, 100 96, 94 124 C 110 100, 132 94, 150 94 C 168 94, 190 100, 206 124 C 200 96, 182 72, 150 70 Z" fill="#3A2A1E" />
      {/* curly side locks */}
      <path d="M96 118 C 84 156, 84 214, 92 268 C 80 282, 94 300, 104 288 C 98 304, 114 310, 118 294 C 122 274, 112 244, 114 206 C 116 168, 120 140, 114 120 Z" fill="#3A2A1E" />
      <path d="M204 118 C 216 156, 216 214, 208 268 C 220 282, 206 300, 196 288 C 202 304, 186 310, 182 294 C 178 274, 188 244, 186 206 C 184 168, 180 140, 186 120 Z" fill="#3A2A1E" />
      {/* half-up top knot + clip */}
      <ellipse cx="150" cy="58" rx="22" ry="15" fill="#3A2A1E" />
      <circle cx="136" cy="49" r="9" fill="#3A2A1E" />
      <circle cx="164" cy="49" r="9" fill="#3A2A1E" />
      <circle cx="150" cy="44" r="9" fill="#3A2A1E" />
      <rect x="138" y="72" width="24" height="6" rx="3" fill="#C9A24B" stroke="#9b7e2c" strokeWidth="1" />
      {/* a few curl highlights */}
      <path d="M104 150 q8 18 2 40" stroke="#5A4230" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M196 150 q-8 18 -2 40" stroke="#5A4230" strokeWidth="1.6" strokeLinecap="round" />

      {/* jhumka earrings */}
      <g>
        {/* left */}
        <circle cx="88" cy="172" r="3" fill="#9b7e2c" />
        <path d="M76 182 Q88 174 100 182 Q97 196 88 198 Q79 196 76 182 Z" fill="#E2C982" stroke="#9b7e2c" strokeWidth="1.4" />
        {[78, 83, 88, 93, 98].map((x, i) => (
          <circle key={`lj-${i}`} cx={x} cy={i === 0 || i === 4 ? 203 : 205} r="2.3" fill="#E2C982" stroke="#9b7e2c" strokeWidth="0.8" />
        ))}
        {/* right */}
        <circle cx="212" cy="172" r="3" fill="#9b7e2c" />
        <path d="M200 182 Q212 174 224 182 Q221 196 212 198 Q203 196 200 182 Z" fill="#E2C982" stroke="#9b7e2c" strokeWidth="1.4" />
        {[202, 207, 212, 217, 222].map((x, i) => (
          <circle key={`rj-${i}`} cx={x} cy={i === 0 || i === 4 ? 203 : 205} r="2.3" fill="#E2C982" stroke="#9b7e2c" strokeWidth="0.8" />
        ))}
      </g>

      {/* pendant necklace */}
      <path d="M120 270 Q150 300 180 270" stroke="#B89846" strokeWidth="2" />
      <circle cx="150" cy="300" r="4.5" stroke="#9b7e2c" strokeWidth="1.5" />
      <path d="M150 307 C 140 317, 140 333, 150 342 C 160 333, 160 317, 150 307 Z" fill="#E2C982" stroke="#9b7e2c" strokeWidth="1.4" />
      <path d="M150 316 L157 326 L150 336 L143 326 Z" fill="#FFF4D6" stroke="#9b7e2c" strokeWidth="0.8" />

      {/* hand resting near cheek, with ring */}
      <path d="M236 450 C 224 392, 214 344, 206 300 C 214 290, 224 292, 226 304 C 232 350, 244 398, 250 450 Z" fill="#EAC6A4" />
      {/* fingers along cheek */}
      <g stroke="#D9AE8A" strokeWidth="1">
        <rect x="183" y="206" width="9" height="52" rx="4.5" fill="#EAC6A4" />
        <rect x="193" y="200" width="9" height="58" rx="4.5" fill="#EAC6A4" />
        <rect x="203" y="204" width="9" height="56" rx="4.5" fill="#EAC6A4" />
        <rect x="213" y="212" width="9" height="50" rx="4.5" fill="#EAC6A4" />
      </g>
      <path d="M206 256 C 196 250, 190 256, 192 266" stroke="#D9AE8A" strokeWidth="1" fill="#EAC6A4" />
      {/* ring on a finger */}
      <rect x="192" y="226" width="11" height="6" rx="2" fill="#E2C982" stroke="#9b7e2c" strokeWidth="1" />
      <circle cx="197.5" cy="224" r="2.6" fill="#FFF4D6" stroke="#9b7e2c" strokeWidth="0.8" />
    </svg>
  );
}
