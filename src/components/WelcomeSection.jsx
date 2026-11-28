import Countdown from './Countdown'
import SectionGarland from './SectionGarland'

export default function WelcomeSection() {
  return (
    <section className="section welcome-section" id="welcome">
      <SectionGarland />
      {/* Auspicious invocation */}
      <p className="welcome__invocation">శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు</p>

      {/* Rich 3D-shaded Brass Poornakumbham Kalasam motif */}
      <div className="welcome__motif" aria-hidden="true">
        <div className="kalasam-glow" />
        <svg className="kalasam" viewBox="0 0 140 170" width="118" height="144">
          <defs>
            <radialGradient id="kalasamBrass" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fff5bd" />
              <stop offset="30%" stopColor="#e8c252" />
              <stop offset="70%" stopColor="#b8861b" />
              <stop offset="100%" stopColor="#5e3f07" />
            </radialGradient>
            <linearGradient id="kalasamBand" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6e4b0a" />
              <stop offset="50%" stopColor="#fce89a" />
              <stop offset="100%" stopColor="#6e4b0a" />
            </linearGradient>
            <radialGradient id="coconutGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#a05a2c" />
              <stop offset="55%" stopColor="#6e3614" />
              <stop offset="100%" stopColor="#3b1a06" />
            </radialGradient>
            <linearGradient id="leafLight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#52a83c" />
              <stop offset="100%" stopColor="#1e5614" />
            </linearGradient>
            <linearGradient id="leafDark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b8a28" />
              <stop offset="100%" stopColor="#143d0c" />
            </linearGradient>
          </defs>

          {/* Soft Ground Shadow */}
          <ellipse cx="70" cy="158" rx="34" ry="6" fill="rgba(42, 6, 8, 0.32)" />

          {/* Lush Mango Leaves with Central Veins */}
          <g>
            <path d="M70 72 C46 58, 22 36, 18 18 C34 24, 52 44, 70 72 Z" fill="url(#leafDark)" />
            <path d="M70 72 C52 48, 38 26, 40 8 C54 20, 64 44, 70 72 Z" fill="url(#leafLight)" />
            <path d="M70 72 C94 58, 118 36, 122 18 C106 24, 88 44, 70 72 Z" fill="url(#leafDark)" />
            <path d="M70 72 C88 48, 102 26, 100 8 C86 20, 76 44, 70 72 Z" fill="url(#leafLight)" />
            <path d="M70 72 C62 44, 62 20, 70 4 C78 20, 78 44, 70 72 Z" fill="url(#leafLight)" />
            <path d="M70 68 L70 10" stroke="#a6e27a" strokeWidth="1" opacity="0.65" />
            <path d="M68 68 L42 14" stroke="#a6e27a" strokeWidth="1" opacity="0.55" />
            <path d="M72 68 L98 14" stroke="#a6e27a" strokeWidth="1" opacity="0.55" />
          </g>

          {/* Shaded Sacred Coconut */}
          <ellipse cx="70" cy="65" rx="17" ry="19" fill="url(#coconutGrad)" />
          <path d="M68 46 Q70 39 73 46" stroke="#3b1a06" strokeWidth="3" fill="none" strokeLinecap="round" />

          {/* Kalasam Rim & Neck */}
          <ellipse cx="70" cy="82" rx="22" ry="6" fill="url(#kalasamBand)" />
          <path d="M52 82 L56 96 L84 96 L88 82 Z" fill="url(#kalasamBrass)" />

          {/* Main Metallic Pot Body */}
          <path
            d="M54 94 C30 102, 28 136, 48 148 L92 148 C112 136, 110 102, 86 94 Z"
            fill="url(#kalasamBrass)"
          />

          {/* Embossed Ornamental Waist Band */}
          <path d="M35 118 Q70 126 105 118 L104 124 Q70 132 36 124 Z" fill="url(#kalasamBand)" />

          {/* Sacred Kumkum & Turmeric Tilak */}
          <path d="M64 103 L70 113 L76 103" fill="none" stroke="#c0392b" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="70" cy="107" r="2.8" fill="#c0392b" />
          <circle cx="70" cy="107" r="1.1" fill="#fff0a8" />

          {/* Specular Highlight */}
          <ellipse cx="52" cy="112" rx="5" ry="12" fill="rgba(255, 255, 240, 0.38)" transform="rotate(-14 52 112)" />

          {/* Flared Pedestal Base */}
          <path d="M46 148 L94 148 L98 156 L42 156 Z" fill="url(#kalasamBand)" />
        </svg>
      </div>

      {/* Centered 3-line Couple Heading */}
      <h1 className="welcome__heading" aria-label="Bharat & Anju">
        <span className="welcome__name">BHARAT</span>
        <span className="welcome__amp">
          <span className="welcome__amp-line" aria-hidden="true" />
          <span>&amp;</span>
          <span className="welcome__amp-line" aria-hidden="true" />
        </span>
        <span className="welcome__name">ANJU</span>
      </h1>

      {/* Single-line Telugu names */}
      <p className="welcome__telugu-names">
        చి|| భరత్ కుమార్ 🪷 చి|| ల|| సౌ|| బాలాంజని నవ్య సుకన్యదేవి (అంజు)
      </p>

      {/* Wedding date */}
      <div className="welcome__date-block">
        <p className="welcome__date">18 December 2026 · శుక్రవారం</p>
        <p className="welcome__muhurtham-time">04:38 AM · Early Saturday Morning</p>
      </div>

      {/* Countdown */}
      <Countdown />

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
