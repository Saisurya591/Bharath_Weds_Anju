import SectionGarland from './SectionGarland'

function GroomCrest() {
  return (
    <svg className="ceremony-banner__crest" viewBox="0 0 72 52" width="46" height="34" aria-hidden="true">
      <defs>
        <linearGradient id="pwGoldG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5610" />
        </linearGradient>
      </defs>
      <path d="M8 30 Q20 18 30 28" fill="none" stroke="url(#pwGoldG)" strokeWidth="1.6" />
      <path d="M64 30 Q52 18 42 28" fill="none" stroke="url(#pwGoldG)" strokeWidth="1.6" />
      <path d="M36 17 C29 12, 26 6, 28 3 C33 6, 35 12, 36 17 Z" fill="#3a8a2b" />
      <path d="M36 17 C43 12, 46 6, 44 3 C39 6, 37 12, 36 17 Z" fill="#3a8a2b" />
      <ellipse cx="36" cy="18" rx="6" ry="5.5" fill="#7a3e19" />
      <path d="M28 22 C21 26, 21 38, 29 42 L43 42 C51 38, 51 26, 44 22 Z" fill="url(#pwGoldG)" />
      <path d="M26 42 L46 42 L48 47 L24 47 Z" fill="#8c5f0f" stroke="#f7df85" strokeWidth="0.9" />
    </svg>
  )
}

function BrideCrest() {
  return (
    <svg className="ceremony-banner__crest" viewBox="0 0 72 52" width="46" height="34" aria-hidden="true">
      <defs>
        <linearGradient id="pwGoldB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5610" />
        </linearGradient>
      </defs>
      <path d="M8 32 Q20 20 28 30" fill="none" stroke="url(#pwGoldB)" strokeWidth="1.6" />
      <path d="M64 32 Q52 20 44 30" fill="none" stroke="url(#pwGoldB)" strokeWidth="1.6" />
      <path d="M36 6 C42 16, 42 28, 36 36 C30 28, 30 16, 36 6 Z" fill="#d94e4e" stroke="#f7df85" strokeWidth="1" />
      <path d="M34 12 C22 14, 18 28, 32 36 C33 28, 34 20, 34 12 Z" fill="#e56b6f" stroke="#f7df85" strokeWidth="0.9" />
      <path d="M38 12 C50 14, 54 28, 40 36 C39 28, 38 20, 38 12 Z" fill="#e56b6f" stroke="#f7df85" strokeWidth="0.9" />
      <path d="M22 37 Q36 44 50 37 L46 44 Q36 48 26 44 Z" fill="url(#pwGoldB)" />
    </svg>
  )
}

/* Embossed Scalloped Golden Temple Plaque SVG Border (Distinct Chamfered Octagonal Style) */
function CeremonyPlaqueCard({ crest, sideLabel, title, teluguTitle, events }) {
  return (
    <article className="ceremony-plaque">
      {/* Ornate Golden Top & Bottom Temple Moldings */}
      <div className="ceremony-plaque__molding ceremony-plaque__molding--top" aria-hidden="true" />

      <div className="ceremony-plaque__inner">
        {/* Royal Crimson-and-Zari Arched Header Banner */}
        <header className="ceremony-banner">
          {crest}
          <span className="ceremony-banner__side">{sideLabel}</span>
          <h3 className="ceremony-banner__title">
            {title} · <span className="telugu">{teluguTitle}</span>
          </h3>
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
          crest={<GroomCrest />}
          sideLabel="Groom's Side"
          title="Pellikoduku"
          teluguTitle="పెళ్ళికొడుకు"
          events={[
            { day: '16', month: 'DEC', name: 'Pellikoduku', fullDate: 'Wednesday · 16 December 2026' },
            { day: '17', month: 'DEC', name: 'Haldi Ceremony', fullDate: 'Thursday · 17 December 2026' },
          ]}
        />

        <CeremonyPlaqueCard
          crest={<BrideCrest />}
          sideLabel="Bride's Side"
          title="Pellikuthuru"
          teluguTitle="పెళ్ళికూతురు"
          events={[
            { day: '16', month: 'DEC', name: 'Pellikuthuru', fullDate: 'Wednesday · 16 December 2026' },
            { day: '16', month: 'DEC', name: 'Haldi Ceremony', fullDate: 'Wednesday · 16 December 2026' },
          ]}
        />
      </div>

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
