import Countdown from './Countdown'
import SectionGarland from './SectionGarland'

/* Naturalistic 3D Brass Poornakumbham Kalasam with Coir-Textured Coconut, Lush Layered Mango Leaves & Brass Plate */
function RealisticKalasam() {
  return (
    <svg className="kalasam" viewBox="0 0 180 210" width="142" height="166" aria-hidden="true">
      <defs>
        {/* Cylindrical Lathe-Turned Brass Lighting (Horizontal Specular Wrap) */}
        <linearGradient id="brass3DCyl" x1="0" y1="0.1" x2="1" y2="0.15">
          <stop offset="0%" stopColor="#3b2204" />
          <stop offset="16%" stopColor="#9c6a12" />
          <stop offset="32%" stopColor="#fff7cc" />
          <stop offset="46%" stopColor="#ecc24b" />
          <stop offset="68%" stopColor="#b07c14" />
          <stop offset="86%" stopColor="#d9a538" />
          <stop offset="100%" stopColor="#2e1803" />
        </linearGradient>

        {/* Vertical Warm Ambient/Rim Falloff on Pot Belly */}
        <radialGradient id="brassBellyShade" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="rgba(255, 250, 215, 0.45)" />
          <stop offset="55%" stopColor="rgba(180, 118, 22, 0)" />
          <stop offset="100%" stopColor="rgba(42, 18, 2, 0.55)" />
        </radialGradient>

        {/* 3D Brass Plate / Thali */}
        <linearGradient id="plate3D" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#523106" />
          <stop offset="28%" stopColor="#fbe89c" />
          <stop offset="55%" stopColor="#cc9622" />
          <stop offset="82%" stopColor="#f5d56c" />
          <stop offset="100%" stopColor="#422604" />
        </linearGradient>

        {/* Inner Dark Recess inside Kalasam Rim */}
        <radialGradient id="rimCavity" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#1f0d03" />
          <stop offset="75%" stopColor="#452309" />
          <stop offset="100%" stopColor="#7a4c14" />
        </radialGradient>

        {/* Natural Fibrous Sriphalam Coconut Shading */}
        <radialGradient id="coco3D" cx="34%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#ba733e" />
          <stop offset="38%" stopColor="#85451b" />
          <stop offset="75%" stopColor="#52260b" />
          <stop offset="100%" stopColor="#291003" />
        </radialGradient>

        {/* Glossy Foreground & Shaded Background Mango Leaves */}
        <linearGradient id="leafFront" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#6dc447" />
          <stop offset="45%" stopColor="#2e7d22" />
          <stop offset="100%" stopColor="#143b0c" />
        </linearGradient>
        <linearGradient id="leafBack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b7d26" />
          <stop offset="65%" stopColor="#1b4d12" />
          <stop offset="100%" stopColor="#0d2907" />
        </linearGradient>
        <linearGradient id="leafMid" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#54ad36" />
          <stop offset="55%" stopColor="#236617" />
          <stop offset="100%" stopColor="#0f3309" />
        </linearGradient>

        <filter id="kalasamDropShadow" x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#3b1206" floodOpacity="0.34" />
        </filter>
      </defs>

      {/* Natural Cast Ground Shadow under Brass Plate */}
      <ellipse cx="90" cy="193" rx="64" ry="10" fill="rgba(54, 14, 8, 0.24)" />
      <ellipse cx="90" cy="191" rx="50" ry="7" fill="rgba(42, 8, 4, 0.34)" />

      {/* 3D Embossed Brass Pedestal Thali Plate */}
      <g>
        <path d="M26 179 Q90 198 154 179 L146 190 Q90 202 34 190 Z" fill="url(#plate3D)" stroke="#4f2d06" strokeWidth="1" />
        <ellipse cx="90" cy="179" rx="64" ry="12" fill="url(#plate3D)" stroke="#fbe69e" strokeWidth="1.1" />
        <ellipse cx="90" cy="179" rx="54" ry="9" fill="#9c6b16" opacity="0.55" />
        <ellipse cx="90" cy="180" rx="34" ry="6" fill="rgba(36, 12, 2, 0.45)" />
      </g>

      {/* --- LAYER 1: Rear Shaded Mango Leaves behind Coconut --- */}
      <g>
        {/* Center Tall Rear Leaf */}
        <path d="M90 95 C80 62, 82 28, 90 8 C98 28, 100 62, 90 95 Z" fill="url(#leafBack)" stroke="#0f2e09" strokeWidth="0.6" />
        <path d="M90 88 Q89 48 90 12" stroke="#7fd158" strokeWidth="1" fill="none" opacity="0.5" />
        {/* Upper Left & Right Rear Leaves */}
        <path d="M84 96 C62 68, 44 40, 38 16 C56 32, 74 58, 88 94 Z" fill="url(#leafBack)" stroke="#0f2e09" strokeWidth="0.6" />
        <path d="M96 96 C118 68, 136 40, 142 16 C124 32, 106 58, 92 94 Z" fill="url(#leafBack)" stroke="#0f2e09" strokeWidth="0.6" />
        {/* Side Mid Leaves */}
        <path d="M78 100 C48 84, 24 66, 16 48 C36 52, 60 72, 82 98 Z" fill="url(#leafMid)" stroke="#12360a" strokeWidth="0.7" />
        <path d="M102 100 C132 84, 156 66, 164 48 C144 52, 120 72, 98 98 Z" fill="url(#leafMid)" stroke="#12360a" strokeWidth="0.7" />
      </g>

      {/* Dark Hollow Interior of Kalasam Mouth (Gives Deep 3D Volume) */}
      <ellipse cx="90" cy="103" rx="31" ry="8.5" fill="url(#rimCavity)" />

      {/* --- LAYER 2: Real Organic Fibrous Sriphalam (Sacred Coconut) --- */}
      <g filter="url(#kalasamDropShadow)">
        {/* Organic Slightly Asymmetrical Coconut Husk Body */}
        <path
          d="M90 42 C104 44, 114 60, 113 78 C112 94, 102 104, 90 105 C78 104, 68 94, 67 78 C66 60, 76 44, 90 42 Z"
          fill="url(#coco3D)"
        />
        {/* Top Fibrous Coir Crown Tuft */}
        <path d="M85 45 L88 33 L91 41 L94 31 L95 45 Z" fill="#472009" />
        <path d="M87 43 L90 29 L93 43 Z" fill="#633212" />

        {/* Subtle Natural Coir Husk Striations */}
        <path d="M81 49 Q73 72 78 97" fill="none" stroke="#361605" strokeWidth="1.2" opacity="0.65" />
        <path d="M86 46 Q81 74 84 101" fill="none" stroke="#9e5a2c" strokeWidth="1" opacity="0.45" />
        <path d="M94 46 Q99 74 96 101" fill="none" stroke="#361605" strokeWidth="1.1" opacity="0.55" />
        <path d="M101 51 Q108 73 102 97" fill="none" stroke="#291003" strokeWidth="1.2" opacity="0.65" />

        {/* Turmeric & Kumkum Blessing Mark on Coconut */}
        <ellipse cx="88" cy="70" rx="6" ry="7.5" fill="rgba(229, 169, 26, 0.35)" />
        <circle cx="88" cy="70" r="2.6" fill="#b81616" />
        <circle cx="87.2" cy="69.2" r="0.8" fill="#ff9e8a" opacity="0.7" />
      </g>

      {/* --- LAYER 3: Front Overlapping Glossy Mango Leaves Casting Rim Shadows --- */}
      <g>
        {/* Front-Left Arching Leaf with Curved Midrib & Specular Edge */}
        <path d="M74 102 C50 96, 28 84, 18 72 C36 74, 58 84, 76 101 Z" fill="url(#leafFront)" stroke="#143b0c" strokeWidth="0.7" />
        <path d="M74 100 Q46 88 22 74" stroke="#9de86b" strokeWidth="1.1" fill="none" opacity="0.75" />
        {/* Front-Right Arching Leaf */}
        <path d="M106 102 C130 96, 152 84, 162 72 C144 74, 122 84, 104 101 Z" fill="url(#leafFront)" stroke="#143b0c" strokeWidth="0.7" />
        <path d="M106 100 Q134 88 158 74" stroke="#9de86b" strokeWidth="1.1" fill="none" opacity="0.75" />
        {/* Front-Lower Left & Right Draping Leaves Overlapping Brass Rim */}
        <path d="M68 104 C48 106, 36 113, 30 120 C46 116, 62 110, 72 105 Z" fill="url(#leafMid)" stroke="#0f3309" strokeWidth="0.6" />
        <path d="M112 104 C132 106, 144 113, 150 120 C134 116, 118 110, 108 105 Z" fill="url(#leafMid)" stroke="#0f3309" strokeWidth="0.6" />
      </g>

      {/* --- LAYER 4: 3D Lathe-Turned Polished Brass Vessel (Poornakumbham) --- */}
      <g filter="url(#kalasamDropShadow)">
        {/* Flared Pedestal Foot */}
        <path d="M64 172 L116 172 L123 182 Q90 186 57 182 Z" fill="url(#brass3DCyl)" stroke="#4f2d06" strokeWidth="1" />

        {/* Main Rounded Brass Pot Belly */}
        <path
          d="M66 115 C41 124, 38 159, 63 173 L117 173 C142 159, 139 124, 114 115 Z"
          fill="url(#brass3DCyl)"
        />
        {/* Ambient Vertical Shading Overlay for Spherical Form */}
        <path
          d="M66 115 C41 124, 38 159, 63 173 L117 173 C142 159, 139 124, 114 115 Z"
          fill="url(#brassBellyShade)"
        />

        {/* Turned Brass Rim Shadow under Lip */}
        <path d="M61 105 L66 116 Q90 120 114 116 L119 105 Z" fill="url(#brass3DCyl)" />
        {/* Beveled Rounded Brass Lip */}
        <path
          d="M57 103 Q90 111 123 103 Q123 108 119 110 Q90 117 61 110 Q57 108 57 103 Z"
          fill="url(#brass3DCyl)"
          stroke="#593507"
          strokeWidth="0.8"
        />

        {/* Subtle Lathe-Turned Horizontal Grooves */}
        <path d="M52 132 Q90 139 128 132" fill="none" stroke="rgba(64, 32, 4, 0.35)" strokeWidth="1.2" />
        <path d="M51 153 Q90 160 129 153" fill="none" stroke="rgba(64, 32, 4, 0.32)" strokeWidth="1.1" />

        {/* Embossed Middle Rib Collar */}
        <path
          d="M47 140 Q90 148 133 140 L132 146 Q90 154 48 146 Z"
          fill="url(#brass3DCyl)"
          stroke="#633c07"
          strokeWidth="0.7"
        />

        {/* Sacred Red-and-Gold Kalava (Moli) Cotton Thread Tied Around Neck */}
        <path d="M64 113 Q90 119 116 113" fill="none" stroke="#9e1111" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M65 115 Q90 121 115 115" fill="none" stroke="#e8aa1e" strokeWidth="2.2" strokeDasharray="3 3" strokeLinecap="round" />
        <path d="M65 117 Q90 123 115 117" fill="none" stroke="#b81616" strokeWidth="2.4" strokeLinecap="round" />
        {/* Tied Knot Tassels on Right Side */}
        <circle cx="111" cy="117" r="2.8" fill="#b81616" stroke="#f2ca52" strokeWidth="0.7" />
        <path d="M111 119 Q116 127 114 134" fill="none" stroke="#b81616" strokeWidth="2" strokeLinecap="round" />
        <path d="M112 119 Q119 125 119 131" fill="none" stroke="#e8aa1e" strokeWidth="1.6" strokeLinecap="round" />

        {/* Sandalwood Haldi Wash & Crisp Sacred Tilak on Pot Front */}
        <path d="M84 123 L90 135 L96 123" fill="none" stroke="#fdf4d4" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M90 122 L90 134" stroke="#b81616" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="90" cy="128" r="2.2" fill="#e59a1a" />

        {/* Natural Curved Glossy Brass Reflection Highlight */}
        <path
          d="M66 122 C58 133, 57 150, 66 164 C69 164, 65 148, 70 123 Z"
          fill="rgba(255, 252, 232, 0.52)"
        />
        <ellipse cx="116" cy="154" rx="3.5" ry="9" fill="rgba(255, 240, 175, 0.28)" transform="rotate(16 116 154)" />
      </g>
    </svg>
  )
}

/* Subtle Sacred Royal Lotus Mandala Watermark Behind Welcome Card Content */
function WelcomeMandalaWatermark() {
  return (
    <svg className="welcome__bg-mandala" viewBox="0 0 300 300" aria-hidden="true">
      <g fill="none" stroke="#a8761c" strokeWidth="1">
        <circle cx="150" cy="150" r="136" strokeDasharray="3 4" />
        <circle cx="150" cy="150" r="126" strokeWidth="1.2" />
        <circle cx="150" cy="150" r="98" />
        <circle cx="150" cy="150" r="68" strokeDasharray="2 3" />
        <circle cx="150" cy="150" r="38" />
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 22.5} 150 150)`}>
            <path d="M150 24 Q162 56 150 86 Q138 56 150 24 Z" fill="rgba(184, 134, 24, 0.14)" />
            <path d="M150 86 Q158 106 150 122 Q142 106 150 86 Z" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export default function WelcomeSection() {
  return (
    <section className="section welcome-section visible" id="welcome">
      <SectionGarland />
      <div className="welcome__inner-frame" aria-hidden="true">
        <span className="welcome__corner welcome__corner--tl" />
        <span className="welcome__corner welcome__corner--tr" />
        <span className="welcome__corner welcome__corner--bl" />
        <span className="welcome__corner welcome__corner--br" />
      </div>
      <WelcomeMandalaWatermark />

      {/* Auspicious invocation */}
      <p className="welcome__invocation">శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు</p>

      {/* Real 3D-shaded Brass Poornakumbham Kalasam motif */}
      <div className="welcome__motif" aria-hidden="true">
        <div className="kalasam-glow" />
        <RealisticKalasam />
      </div>

      {/* Centered 3-line Couple Heading */}
      <h1 className="welcome__heading" aria-label="Anju & Bharath">
        <span className="welcome__name">ANJU</span>
        <span className="welcome__amp">
          <span className="welcome__amp-line" aria-hidden="true" />
          <span>&amp;</span>
          <span className="welcome__amp-line" aria-hidden="true" />
        </span>
        <span className="welcome__name">BHARATH</span>
      </h1>

      {/* Single-line Telugu names */}
      <p className="welcome__telugu-names">
        చి|| ల|| సౌ|| బాలాంజని నవ్య సుకన్యదేవి (అంజు) 🪷 చి|| భరత్ కుమార్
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
