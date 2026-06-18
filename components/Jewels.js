// Elegant line-art SVG placeholders. Replace with real product photography.

export function HeroPendant({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M30 50 C 120 230, 240 230, 330 50"
        stroke="#473a1c"
        strokeWidth="1.8"
      />
      <circle cx="180" cy="222" r="11" stroke="#473a1c" strokeWidth="1.8" />
      <path
        d="M180 237 C 144 270, 144 326, 180 350 C 216 326, 216 270, 180 237 Z"
        stroke="#473a1c"
        strokeWidth="1.8"
      />
      <path
        d="M180 268 L200 298 L180 330 L160 298 Z"
        fill="#FBF3DA"
        stroke="#473a1c"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const STROKE = "#B89846";
const DEEP = "#9b7e2c";

export function IconHoop({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="32" stroke={STROKE} strokeWidth="2.6" />
      <circle cx="50" cy="20" r="3.4" fill={DEEP} />
    </svg>
  );
}

export function IconPendant({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M22 26 C 50 56, 50 56, 78 26" stroke={STROKE} strokeWidth="2.4" />
      <circle cx="50" cy="60" r="11" stroke={STROKE} strokeWidth="2.4" />
      <path d="M50 71 L50 84" stroke={STROKE} strokeWidth="2.4" />
    </svg>
  );
}

export function IconRing({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <ellipse cx="50" cy="54" rx="26" ry="30" stroke={STROKE} strokeWidth="2.6" />
      <path d="M50 24 L57 34 L43 34 Z" fill="#E2C982" stroke={DEEP} strokeWidth="1.4" />
    </svg>
  );
}

export function IconChain({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <ellipse cx="35" cy="50" rx="11" ry="7" stroke={STROKE} strokeWidth="2.4" />
      <ellipse cx="50" cy="50" rx="11" ry="7" stroke={STROKE} strokeWidth="2.4" />
      <ellipse cx="65" cy="50" rx="11" ry="7" stroke={STROKE} strokeWidth="2.4" />
    </svg>
  );
}

export function IconStud({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="13" stroke={STROKE} strokeWidth="2.6" fill="#E2C982" fillOpacity="0.5" />
      <path d="M50 30 L53 44 L50 50 L47 44 Z" fill="#E2C982" stroke={DEEP} strokeWidth="1" />
      <circle cx="50" cy="50" r="3" fill={DEEP} />
    </svg>
  );
}

export function IconBracelet({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M18 50 C 18 32, 82 32, 82 50 C 82 68, 18 68, 18 50 Z" stroke={STROKE} strokeWidth="2.4" />
      <circle cx="30" cy="40" r="3" fill={DEEP} />
      <circle cx="50" cy="35.5" r="3.4" fill="#E2C982" stroke={DEEP} strokeWidth="1" />
      <circle cx="70" cy="40" r="3" fill={DEEP} />
    </svg>
  );
}

export const ICONS = {
  hoop: IconHoop,
  pendant: IconPendant,
  ring: IconRing,
  chain: IconChain,
  stud: IconStud,
  bracelet: IconBracelet,
};
