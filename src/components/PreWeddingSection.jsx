import SectionGarland from './SectionGarland'

function BrideCrest() {
  return (
    <svg className="ceremony-banner__crest" viewBox="0 0 180 88" width="150" height="74" aria-hidden="true">
      <defs>
        <linearGradient id="pwGoldB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5610" />
        </linearGradient>
        <radialGradient id="pwMedallion" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#8e2228" />
          <stop offset="100%" stopColor="#4a090e" />
        </radialGradient>
      </defs>
      <path d="M8 48 C28 48 31 31 48 31 C57 31 61 39 68 43 M172 48 C152 48 149 31 132 31 C123 31 119 39 112 43" fill="none" stroke="url(#pwGoldB)" strokeWidth="1.6" />
      <path d="M12 57 C31 57 38 47 51 47 M168 57 C149 57 142 47 129 47" fill="none" stroke="url(#pwGoldB)" strokeWidth="1" opacity="0.8" />
      <path d="M20 39 C24 34 29 34 33 39 C29 44 24 44 20 39 Z M160 39 C156 34 151 34 147 39 C151 44 156 44 160 39 Z" fill="url(#pwGoldB)" />
      <circle cx="90" cy="42" r="31" fill="url(#pwMedallion)" stroke="url(#pwGoldB)" strokeWidth="2.2" />
      <circle cx="90" cy="42" r="25" fill="none" stroke="#f7df85" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M90 16 C97 26 97 37 90 45 C83 37 83 26 90 16 Z" fill="#d94e4e" stroke="#f7df85" strokeWidth="1" />
      <path d="M86 24 C76 23 69 31 73 41 C80 41 85 36 86 24 Z M94 24 C104 23 111 31 107 41 C100 41 95 36 94 24 Z" fill="#e56b6f" stroke="#f7df85" strokeWidth="0.9" />
      <path d="M78 39 C73 47 80 54 90 57 C100 54 107 47 102 39 C98 46 94 48 90 49 C86 48 82 46 78 39 Z" fill="url(#pwGoldB)" />
      <circle cx="90" cy="42" r="3" fill="#fff4b8" />
      <path d="M90 8 L92 12 L96 13 L92 14 L90 18 L88 14 L84 13 L88 12 Z M90 66 L92 70 L96 71 L92 72 L90 76 L88 72 L84 71 L88 70 Z" fill="url(#pwGoldB)" />
    </svg>
  )
}

/* Embossed Scalloped Golden Temple Plaque SVG Border (Distinct Chamfered Octagonal Style) */
function CeremonyPlaqueCard({ crest, events }) {
  return (
    <article className="ceremony-plaque">
      {/* Ornate Golden Top & Bottom Temple Moldings */}
      <div className="ceremony-plaque__molding ceremony-plaque__molding--top" aria-hidden="true" />

      <div className="ceremony-plaque__inner">
        {/* Royal Crimson-and-Zari Arched Header Banner */}
        <header className="ceremony-banner">
          {crest}
        </header>

        {/* Two-Stage Brass Seal Procession Timeline */}
        <div className="ceremony-timeline">
          {events.map((ev, idx) => (
            <div className="ceremony-stage" key={ev.name}>
              {idx > 0 && (
                <div className="ceremony-connector" aria-hidden="true">
                  <span className="ceremony-connector__line" />
                  <span className="ceremony-connector__lotus">❖</span>
                  <span className="ceremony-connector__line" />
                </div>
              )}
              <div className="ceremony-row">
                <div className="ceremony-seal" aria-hidden="true">
                  <span className="ceremony-seal__day">{ev.day}</span>
                  <span className="ceremony-seal__month">{ev.month}</span>
                </div>
                <div className="ceremony-details">
                  <span className="ceremony-details__name">{ev.name}</span>
                  <span className="ceremony-details__full-date">{ev.fullDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ceremony-plaque__molding ceremony-plaque__molding--bottom" aria-hidden="true" />
    </article>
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
        <CeremonyPlaqueCard
          crest={<BrideCrest />}
          events={[
            { day: '16', month: 'DEC', name: 'Pellikuthru', fullDate: 'Wednesday · 16 December 2026' },
            { day: '16', month: 'DEC', name: 'Haldi Ceremony', fullDate: 'Wednesday · 16 December 2026' },
          ]}
        />
      </div>

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
