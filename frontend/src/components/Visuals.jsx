export function LeftUploadGraphic() {
  return (
    <svg viewBox="0 0 280 156" width="100%" height="156" aria-hidden="true">
      <rect x="10" y="14" width="260" height="128" rx="14" fill="#f5f2eb" stroke="#d7cfc0" strokeWidth="1.6" />
      <g transform="rotate(-5 74 78)">
        <rect x="32" y="36" width="84" height="84" rx="13" fill="#fffdf9" stroke="#146c60" strokeWidth="2.2" />
        <path d="M62 56h24l10 10v34H62z" fill="#e4f2ef" stroke="#146c60" strokeWidth="1.8" />
        <path d="M76 88V68m0 0-6 6m6-6 6 6" fill="none" stroke="#146c60" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M126 78h38" stroke="#146c60" strokeWidth="2.2" strokeDasharray="5 5" />
      <polygon points="164,73 174,78 164,83" fill="#146c60" />
      <g transform="rotate(4 217 78)">
        <rect x="182" y="42" width="70" height="72" rx="14" fill="#146c60" />
        <text x="217" y="74" textAnchor="middle" fill="#fffdf9" fontSize="14" fontWeight="700">50 MB</text>
        <text x="217" y="92" textAnchor="middle" fill="#e4f2ef" fontSize="10">LIMIT</text>
      </g>
    </svg>
  );
}

export function RightShareGraphic() {
  return (
    <svg viewBox="0 0 220 220" width="196" height="196" aria-hidden="true" style={{ margin: "0 auto", display: "block" }}>
      <circle cx="110" cy="110" r="102" fill="#e4f2ef" stroke="#146c60" strokeWidth="2" />
      <g transform="rotate(6 76 110)">
        <rect x="42" y="76" width="68" height="68" rx="12" fill="#fffdf9" stroke="#146c60" strokeWidth="2" />
        <rect x="56" y="94" width="38" height="4" rx="2" fill="#146c60" />
        <rect x="56" y="105" width="28" height="4" rx="2" fill="#b4691e" />
        <rect x="56" y="116" width="42" height="4" rx="2" fill="#586360" opacity="0.5" />
      </g>
      <path d="M116 110h16" stroke="#b4691e" strokeWidth="2.2" strokeDasharray="4 4" />
      <g transform="rotate(-6 156 110)">
        <rect x="134" y="82" width="44" height="56" rx="12" fill="#146c60" />
        <path d="M156 97v26m0 0-8-8m8 8 8-8" fill="none" stroke="#fffdf9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}