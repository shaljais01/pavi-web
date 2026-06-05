// Decorative butterfly — gold line-art with soft champagne + rose wings.
export default function Butterfly({ className = "", style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* antennae */}
      <path d="M50 38 C 46 26, 40 21, 33 21" stroke="#9b7e2c" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M50 38 C 54 26, 60 21, 67 21" stroke="#9b7e2c" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="33" cy="21" r="2" fill="#9b7e2c" />
      <circle cx="67" cy="21" r="2" fill="#9b7e2c" />

      {/* upper wings */}
      <path d="M49 46 C 30 24, 9 30, 12 49 C 14 61, 35 58, 49 50 Z" fill="#F4DEDA" stroke="#9b7e2c" strokeWidth="1.4" />
      <path d="M51 46 C 70 24, 91 30, 88 49 C 86 61, 65 58, 51 50 Z" fill="#F4DEDA" stroke="#9b7e2c" strokeWidth="1.4" />

      {/* lower wings */}
      <path d="M49 53 C 33 61, 19 67, 22 81 C 24 91, 43 82, 49 61 Z" fill="#EFD99B" stroke="#9b7e2c" strokeWidth="1.4" />
      <path d="M51 53 C 67 61, 81 67, 78 81 C 76 91, 57 82, 51 61 Z" fill="#EFD99B" stroke="#9b7e2c" strokeWidth="1.4" />

      {/* body */}
      <ellipse cx="50" cy="52" rx="2.3" ry="14" fill="#9b7e2c" />
      <circle cx="50" cy="38" r="3" fill="#9b7e2c" />

      {/* wing accents */}
      <circle cx="27" cy="43" r="3" fill="#D49A95" />
      <circle cx="73" cy="43" r="3" fill="#D49A95" />
      <circle cx="31" cy="72" r="2.2" fill="#D49A95" />
      <circle cx="69" cy="72" r="2.2" fill="#D49A95" />
    </svg>
  );
}
