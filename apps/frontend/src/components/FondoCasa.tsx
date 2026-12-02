/** Ilustración de una casa al anochecer. Se sustituye por una foto real cuando el cliente la entregue. */
export default function FondoCasa() {
  return (
    <svg viewBox="0 0 1440 680" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1D2B3C" />
          <stop offset="0.6" stopColor="#3D4F63" />
          <stop offset="1" stopColor="#8A7766" />
        </linearGradient>
        <linearGradient id="luz" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6D48F" />
          <stop offset="1" stopColor="#E9A95B" />
        </linearGradient>
      </defs>
      <rect width="1440" height="680" fill="url(#cielo)" />
      <path d="M0 520 C200 470 360 500 520 480 S880 450 1040 470 1300 440 1440 460 V680 H0Z" fill="#2B3A2F" />
      <g fill="#1F2C24">
        <ellipse cx="560" cy="430" rx="70" ry="120" />
        <rect x="554" y="470" width="12" height="90" />
        <ellipse cx="1370" cy="420" rx="80" ry="140" />
        <rect x="1364" y="470" width="12" height="100" />
        <ellipse cx="660" cy="460" rx="48" ry="85" />
      </g>
      <rect x="700" y="250" width="620" height="22" fill="#E8E4DC" />
      <rect x="720" y="272" width="380" height="150" fill="#2A2D31" />
      <rect x="740" y="292" width="150" height="110" fill="url(#luz)" />
      <rect x="905" y="292" width="175" height="110" fill="url(#luz)" opacity="0.92" />
      <rect x="1100" y="272" width="200" height="150" fill="#D9D3C7" />
      <rect x="1130" y="300" width="60" height="90" fill="url(#luz)" opacity="0.85" />
      <rect x="680" y="420" width="660" height="20" fill="#E8E4DC" />
      <rect x="700" y="440" width="300" height="130" fill="#D9D3C7" />
      <rect x="1000" y="440" width="320" height="130" fill="#2A2D31" />
      <rect x="1020" y="458" width="280" height="100" fill="url(#luz)" />
      <rect x="740" y="470" width="70" height="100" fill="#3A3E43" />
      <rect x="640" y="570" width="760" height="14" fill="#C9C2B4" />
      <rect x="660" y="584" width="720" height="40" fill="#3F7A8C" opacity="0.75" />
      <path d="M0 610 H1440 V680 H0Z" fill="#1A251E" />
    </svg>
  )
}
