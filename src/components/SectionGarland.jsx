export default function SectionGarland() {
  return (
    <div className="section-garland" aria-hidden="true">
      <svg viewBox="0 0 600 68" preserveAspectRatio="none" className="section-garland__svg">
        <defs>
          <linearGradient id="leafG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#439930" />
            <stop offset="100%" stopColor="#16420d" />
          </linearGradient>
          <radialGradient id="marigoldO" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffb347" />
            <stop offset="60%" stopColor="#f26419" />
            <stop offset="100%" stopColor="#a83206" />
          </radialGradient>
          <radialGradient id="marigoldY" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fff099" />
            <stop offset="60%" stopColor="#f5b82e" />
            <stop offset="100%" stopColor="#b0780c" />
          </radialGradient>
          <radialGradient id="roseR" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ff758f" />
            <stop offset="65%" stopColor="#c9184a" />
            <stop offset="100%" stopColor="#6e0922" />
          </radialGradient>
        </defs>

        {/* Draped Swag Curves */}
        <path
          d="M0,8 Q150,36 300,14 Q450,36 600,8"
          fill="none"
          stroke="#2d5a1e"
          strokeWidth="4"
        />

        {/* Mango Leaves along the top */}
        {[24, 62, 100, 140, 180, 220, 260, 300, 340, 380, 420, 460, 500, 538, 576].map((x, idx) => {
          const yOffset = x < 300 ? Math.sin((x / 300) * Math.PI) * 14 : Math.sin(((x - 300) / 300) * Math.PI) * 14
          const y = 8 + yOffset
          const rot = idx % 2 === 0 ? -12 : 12
          return (
            <path
              key={x}
              d={`M${x},${y} C${x - 9},${y + 12} ${x - 7},${y + 28} ${x},${y + 34} C${x + 7},${y + 28} ${x + 9},${y + 12} ${x},${y} Z`}
              fill="url(#leafG)"
              transform={`rotate(${rot} ${x} ${y})`}
            />
          )
        })}

        {/* Marigold & Rose Blossoms */}
        {[42, 82, 122, 162, 202, 242, 280, 320, 358, 398, 438, 478, 518, 558].map((x, idx) => {
          const yOffset = x < 300 ? Math.sin((x / 300) * Math.PI) * 14 : Math.sin(((x - 300) / 300) * Math.PI) * 14
          const y = 11 + yOffset
          const fill = idx % 3 === 0 ? 'url(#roseR)' : idx % 3 === 1 ? 'url(#marigoldO)' : 'url(#marigoldY)'
          return <circle key={x} cx={x} cy={y} r="9" fill={fill} />
        })}

        {/* Center & Side Hanging Floral Tassels */}
        {[150, 300, 450].map((tx) => {
          const base = tx === 300 ? 18 : 26
          return (
            <g key={tx} className="garland-tassel">
              <line x1={tx} y1={base} x2={tx} y2={base + 24} stroke="#d4af37" strokeWidth="1.5" />
              <circle cx={tx} cy={base + 12} r="5.5" fill="url(#marigoldY)" />
              <circle cx={tx} cy={base + 24} r="6.5" fill="url(#roseR)" />
              <circle cx={tx} cy={base + 34} r="3.5" fill="#fff4b8" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
