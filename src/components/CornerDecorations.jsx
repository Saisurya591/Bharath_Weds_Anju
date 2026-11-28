/* Fixed-position classical corner decorations:
   delicate swaying vertical jasmine/marigold/gold-bell garlands at top corners,
   and gilded floral corner bouquets at bottom corners. */

function HangingGarlandSvg({ idPrefix }) {
  return (
    <svg viewBox="0 0 64 230" width="44" height="158">
      <defs>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5610" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3c7a2e" />
          <stop offset="100%" stopColor="#163b10" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-marigold`} cx="38%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ffe57f" />
          <stop offset="60%" stopColor="#e59b17" />
          <stop offset="100%" stopColor="#9e5a08" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-rose`} cx="38%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ef6c6c" />
          <stop offset="65%" stopColor="#9e1b22" />
          <stop offset="100%" stopColor="#52080d" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-jasmine`} cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#fffdf5" />
          <stop offset="70%" stopColor="#f2e2b8" />
          <stop offset="100%" stopColor="#cbb278" />
        </radialGradient>
      </defs>

      {/* Gold braided cord */}
      <line x1="32" y1="0" x2="32" y2="196" stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.8" />

      {/* Top crown ring */}
      <circle cx="32" cy="6" r="4" fill={`url(#${idPrefix}-gold)`} />

      {/* Paired sculpted mango leaves */}
      {[22, 66, 112, 156].map((y, idx) => {
        const scale = 1 - idx * 0.1
        const rx = 11 * scale
        const ry = 4.5 * scale
        return (
          <g key={y}>
            <path
              d={`M32 ${y} C${32 - rx * 1.4} ${y - ry}, ${32 - rx * 1.8} ${y + ry * 1.6}, 32 ${y + ry * 2.2} C${32 - rx * 0.6} ${y + ry}, 32 ${y + 2}, 32 ${y} Z`}
              fill={`url(#${idPrefix}-leaf)`}
              stroke="#d4af37"
              strokeWidth="0.4"
            />
            <path
              d={`M32 ${y} C${32 + rx * 1.4} ${y - ry}, ${32 + rx * 1.8} ${y + ry * 1.6}, 32 ${y + ry * 2.2} C${32 + rx * 0.6} ${y + ry}, 32 ${y + 2}, 32 ${y} Z`}
              fill={`url(#${idPrefix}-leaf)`}
              stroke="#d4af37"
              strokeWidth="0.4"
            />
          </g>
        )
      })}

      {/* Jasmine pearl clusters along strand */}
      {[36, 46, 80, 90, 126, 136, 170].map((y) => (
        <g key={y}>
          <circle cx="28" cy={y} r="3.2" fill={`url(#${idPrefix}-jasmine)`} />
          <circle cx="36" cy={y} r="3.2" fill={`url(#${idPrefix}-jasmine)`} />
          <circle cx="32" cy={y + 3} r="3.4" fill={`url(#${idPrefix}-jasmine)`} />
        </g>
      ))}

      {/* Sculpted gold & crimson floral rosettes */}
      {[56, 102, 146].map((y, idx) => {
        const isRose = idx === 1
        const fill = isRose ? `url(#${idPrefix}-rose)` : `url(#${idPrefix}-marigold)`
        return (
          <g key={y}>
            {[0, 45, 90, 135].map((deg) => (
              <ellipse
                key={deg}
                cx="32"
                cy={y}
                rx="8.5"
                ry="4"
                fill={fill}
                transform={`rotate(${deg} 32 ${y})`}
              />
            ))}
            <circle cx="32" cy={y} r="3.2" fill="#fff4b8" />
          </g>
        )
      })}

      {/* Bottom antique gold temple bell (Ghanta) */}
      <g transform="translate(32, 186)">
        <circle cx="0" cy="0" r="3" fill={`url(#${idPrefix}-gold)`} />
        <path d="M-7 14 Q-6 3, 0 2 Q6 3, 7 14 L10 18 L-10 18 Z" fill={`url(#${idPrefix}-gold)`} />
        <ellipse cx="0" cy="18" rx="9" ry="2.2" fill="#7a5610" />
        <circle cx="0" cy="21" r="2.6" fill="#fff4b8" />
      </g>
    </svg>
  )
}

function CornerBouquetSvg({ idPrefix }) {
  return (
    <svg viewBox="0 0 130 130" width="108" height="108">
      <defs>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5610" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-leaf`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#163b10" />
          <stop offset="65%" stopColor="#2e6b24" />
          <stop offset="100%" stopColor="#4f9438" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-rose`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f28482" />
          <stop offset="45%" stopColor="#b01d24" />
          <stop offset="100%" stopColor="#59080d" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-marigold`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fff1a6" />
          <stop offset="55%" stopColor="#e5a01d" />
          <stop offset="100%" stopColor="#945808" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-lotus`} cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff0e0" />
          <stop offset="55%" stopColor="#e67e7e" />
          <stop offset="100%" stopColor="#8c1c24" />
        </radialGradient>
      </defs>

      {/* Gold corner filigree L-scroll framing the bouquet */}
      <path
        d="M8 122 L8 52 Q8 32 24 24 M8 122 L78 122 Q98 122 106 106"
        fill="none"
        stroke={`url(#${idPrefix}-gold)`}
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M14 116 L14 64 Q14 48 26 40 M14 116 L66 116 Q82 116 90 104"
        fill="none"
        stroke={`url(#${idPrefix}-gold)`}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Mango & Ashoka foliage fan */}
      <g>
        <path d="M22 106 C6 76, 12 42, 26 24 C32 48, 30 78, 22 106 Z" fill={`url(#${idPrefix}-leaf)`} stroke="#d4af37" strokeWidth="0.5" />
        <path d="M24 108 C32 76, 48 48, 72 34 C58 64, 42 88, 24 108 Z" fill={`url(#${idPrefix}-leaf)`} stroke="#d4af37" strokeWidth="0.5" />
        <path d="M24 108 C54 118, 88 112, 108 98 C82 94, 52 96, 24 108 Z" fill={`url(#${idPrefix}-leaf)`} stroke="#d4af37" strokeWidth="0.5" />
        <path d="M26 104 C44 86, 72 72, 100 66 C78 86, 52 98, 26 104 Z" fill={`url(#${idPrefix}-leaf)`} stroke="#d4af37" strokeWidth="0.5" />
        <path d="M20 96 C2 70, 2 44, 10 22 C18 46, 20 72, 20 96 Z" fill={`url(#${idPrefix}-leaf)`} opacity="0.85" />
      </g>

      {/* Jasmine bud sprigs */}
      <g fill="#fff8e1" stroke="#d4af37" strokeWidth="0.4">
        <circle cx="30" cy="20" r="3" />
        <circle cx="36" cy="26" r="2.6" />
        <circle cx="76" cy="30" r="3" />
        <circle cx="82" cy="37" r="2.5" />
        <circle cx="104" cy="64" r="3" />
        <circle cx="110" cy="96" r="2.8" />
      </g>

      {/* Lotus flower (top-center of cluster) */}
      <g transform="translate(52, 62) rotate(-25)">
        <path d="M0 -18 C7 -10, 7 4, 0 10 C-7 4, -7 -10, 0 -18 Z" fill={`url(#${idPrefix}-lotus)`} />
        <path d="M-2 -14 C-12 -10, -14 2, -3 9 C-2 2, -1 -6, -2 -14 Z" fill={`url(#${idPrefix}-lotus)`} opacity="0.92" />
        <path d="M2 -14 C12 -10, 14 2, 3 9 C2 2, 1 -6, 2 -14 Z" fill={`url(#${idPrefix}-lotus)`} opacity="0.92" />
        <circle cx="0" cy="4" r="3.2" fill="#ffe57f" />
      </g>

      {/* Sculpted Royal Rose (focal corner bloom) */}
      <g transform="translate(36, 94)">
        {[0, 36, 72, 108, 144].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="0"
            rx="16"
            ry="7.5"
            fill={`url(#${idPrefix}-rose)`}
            transform={`rotate(${deg})`}
          />
        ))}
        {[18, 78, 138].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="0"
            rx="10"
            ry="5"
            fill="#d9383a"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.2" fill="#fff4b8" />
      </g>

      {/* Golden Marigold rosette (right accent) */}
      <g transform="translate(74, 96)">
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="0"
            rx="11"
            ry="4.2"
            fill={`url(#${idPrefix}-marigold)`}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.4" fill="#fff8d6" />
      </g>

      {/* Smaller secondary rose (upper left accent) */}
      <g transform="translate(26, 56)">
        {[0, 45, 90, 135].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="0"
            rx="9.5"
            ry="4.5"
            fill={`url(#${idPrefix}-rose)`}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="2.8" fill="#fff4b8" />
      </g>

      {/* Antique gold stud at corner vertex */}
      <circle cx="10" cy="120" r="4.5" fill={`url(#${idPrefix}-gold)`} />
      <circle cx="10" cy="120" r="1.8" fill="#fff9d6" />
    </svg>
  )
}

export default function CornerDecorations() {
  return (
    <div className="corner-decor" aria-hidden="true">
      <div className="corner-garland corner-garland--left">
        <HangingGarlandSvg idPrefix="cg-l" />
      </div>
      <div className="corner-garland corner-garland--right">
        <HangingGarlandSvg idPrefix="cg-r" />
      </div>
      <div className="corner-bouquet corner-bouquet--left">
        <CornerBouquetSvg idPrefix="cb-l" />
      </div>
      <div className="corner-bouquet corner-bouquet--right">
        <CornerBouquetSvg idPrefix="cb-r" />
      </div>
    </div>
  )
}
