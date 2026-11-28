import SectionGarland from './SectionGarland'

function RoyalFlourish({ className }) {
  return (
    <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
      <path d="M4 40 L4 14 Q4 4 14 4 L40 4" fill="none" stroke="#f7df85" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 34 L10 17 Q10 10 17 10 L34 10" fill="none" stroke="#d4af37" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="9.5" cy="9.5" r="2.8" fill="#fff0a8" />
    </svg>
  )
}

function GroomCrest() {
  return (
    <svg className="royal-tablet__crest" viewBox="0 0 72 52" width="56" height="40" aria-hidden="true">
      <defs>
        <linearGradient id="pwGoldG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5610" />
        </linearGradient>
      </defs>
      {/* Flanking paisley/leaf scrolls */}
      <path d="M8 30 Q20 18 30 28" fill="none" stroke="url(#pwGoldG)" strokeWidth="1.6" />
      <path d="M64 30 Q52 18 42 28" fill="none" stroke="url(#pwGoldG)" strokeWidth="1.6" />
      {/* Kalasam emblem */}
      <path d="M36 17 C29 12, 26 6, 28 3 C33 6, 35 12, 36 17 Z" fill="#2e7a24" />
      <path d="M36 17 C43 12, 46 6, 44 3 C39 6, 37 12, 36 17 Z" fill="#2e7a24" />
      <ellipse cx="36" cy="18" rx="6" ry="5.5" fill="#6e3614" />
      <path d="M28 22 C21 26, 21 38, 29 42 L43 42 C51 38, 51 26, 44 22 Z" fill="url(#pwGoldG)" />
      <path d="M26 42 L46 42 L48 47 L24 47 Z" fill="#8c5f0f" stroke="#f7df85" strokeWidth="0.9" />
    </svg>
  )
}

function BrideCrest() {
  return (
    <svg className="royal-tablet__crest" viewBox="0 0 72 52" width="56" height="40" aria-hidden="true">
      <defs>
        <linearGradient id="pwGoldB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5610" />
        </linearGradient>
      </defs>
      {/* Flanking scrolls */}
      <path d="M8 32 Q20 20 28 30" fill="none" stroke="url(#pwGoldB)" strokeWidth="1.6" />
      <path d="M64 32 Q52 20 44 30" fill="none" stroke="url(#pwGoldB)" strokeWidth="1.6" />
      {/* Sacred Lotus Blossom */}
      <path d="M36 6 C42 16, 42 28, 36 36 C30 28, 30 16, 36 6 Z" fill="#c0392b" stroke="#f7df85" strokeWidth="1" />
      <path d="M34 12 C22 14, 18 28, 32 36 C33 28, 34 20, 34 12 Z" fill="#d94e4e" stroke="#f7df85" strokeWidth="0.9" />
      <path d="M38 12 C50 14, 54 28, 40 36 C39 28, 38 20, 38 12 Z" fill="#d94e4e" stroke="#f7df85" strokeWidth="0.9" />
      <path d="M22 37 Q36 44 50 37 L46 44 Q36 48 26 44 Z" fill="url(#pwGoldB)" />
    </svg>
  )
}

export default function PreWeddingSection() {
  return (
    <section className="section prewedding-section" id="prewedding">
      <SectionGarland />
      <h2 className="section__title">
        Pre-Wedding Events · <span className="telugu">పెళ్ళి వేడుకలు</span>
      </h2>

      <div className="prewedding__cards">
        {/* Groom's side */}
        <div className="royal-tablet prewedding__tablet">
          <div className="royal-tablet__bevel">
            <RoyalFlourish className="royal-corner royal-corner--tl" />
            <RoyalFlourish className="royal-corner royal-corner--tr" />
            <RoyalFlourish className="royal-corner royal-corner--bl" />
            <RoyalFlourish className="royal-corner royal-corner--br" />

            <div className="royal-tablet__parchment">
              <GroomCrest />
              <span className="royal-tablet__tag">Groom&apos;s Side</span>
              <h3 className="prewedding__card-title">
                Pellikoduku · <span className="telugu">పెళ్ళికొడుకు</span>
              </h3>

              <div className="prewedding__rule" aria-hidden="true" />

              <div className="prewedding__timeline">
                <div className="prewedding__item">
                  <span className="prewedding__event-name">Pellikoduku</span>
                  <span className="prewedding__event-date">16 December 2026</span>
                </div>
                <div className="prewedding__sep" aria-hidden="true">✦</div>
                <div className="prewedding__item">
                  <span className="prewedding__event-name">Haldi</span>
                  <span className="prewedding__event-date">17 December 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bride's side */}
        <div className="royal-tablet prewedding__tablet">
          <div className="royal-tablet__bevel">
            <RoyalFlourish className="royal-corner royal-corner--tl" />
            <RoyalFlourish className="royal-corner royal-corner--tr" />
            <RoyalFlourish className="royal-corner royal-corner--bl" />
            <RoyalFlourish className="royal-corner royal-corner--br" />

            <div className="royal-tablet__parchment">
              <BrideCrest />
              <span className="royal-tablet__tag">Bride&apos;s Side</span>
              <h3 className="prewedding__card-title">
                Pellikuthuru · <span className="telugu">పెళ్ళికూతురు</span>
              </h3>

              <div className="prewedding__rule" aria-hidden="true" />

              <div className="prewedding__timeline">
                <div className="prewedding__item">
                  <span className="prewedding__event-name">Pellikuthuru</span>
                  <span className="prewedding__event-date">16 December 2026</span>
                </div>
                <div className="prewedding__sep" aria-hidden="true">✦</div>
                <div className="prewedding__item">
                  <span className="prewedding__event-name">Haldi</span>
                  <span className="prewedding__event-date">16 December 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
