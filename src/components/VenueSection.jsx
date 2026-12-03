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

function TempleCrestIcon() {
  return (
    <svg className="venue__crest" viewBox="0 0 80 80" width="60" height="60" aria-hidden="true">
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0a8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5610" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="#4a0e0e" stroke="url(#crestGold)" strokeWidth="2.5" />
      <circle cx="40" cy="40" r="31" fill="none" stroke="rgba(247, 223, 133, 0.45)" strokeWidth="1" />
      <path d="M40 13 L43 20 L37 20 Z" fill="#fff0a8" />
      <path d="M31 24 L49 24 L53 33 L27 33 Z" fill="url(#crestGold)" />
      <path d="M24 35 L56 35 L60 46 L20 46 Z" fill="url(#crestGold)" />
      <rect x="23" y="48" width="34" height="14" rx="2" fill="#2b0709" stroke="url(#crestGold)" strokeWidth="1.5" />
      <path d="M35 62 L35 53 Q40 49 45 53 L45 62 Z" fill="url(#crestGold)" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  )
}

function generateICS({ summary, location, dtStart, dtEnd }) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AnjuBharathWedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Kolkata:${dtStart}`,
    `DTEND;TZID=Asia/Kolkata:${dtEnd}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${summary}`,
    `UID:${summary.replace(/\s/g, '').toLowerCase()}@bharathanjuwedding`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  return ics
}

function downloadICS(icsContent, filename) {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const weddingICS = () =>
  generateICS({
    summary: 'Anju & Bharath Wedding Ceremony',
    location: 'Sunrise Convention, Arasavilli, Srikakulam',
    dtStart: '20261219T043800',
    dtEnd: '20261219T060000',
  })

export default function VenueSection() {
  return (
    <section className="section venue-section" id="venue">
      <SectionGarland />
      <h2 className="section__title">Venue · <span className="telugu">వేదిక</span></h2>

      <div className="venue__cards">
        {/* Wedding Ceremony Royal Tablet */}
        <div className="royal-tablet venue__tablet">
          <div className="royal-tablet__bevel">
            <RoyalFlourish className="royal-corner royal-corner--tl" />
            <RoyalFlourish className="royal-corner royal-corner--tr" />
            <RoyalFlourish className="royal-corner royal-corner--bl" />
            <RoyalFlourish className="royal-corner royal-corner--br" />

            <div className="royal-tablet__parchment">
              <TempleCrestIcon />
              <span className="royal-tablet__tag">Shubha Muhurtham</span>
              <h3 className="venue__card-title">
                Wedding Ceremony · <span className="telugu">వివాహ వేడుక</span>
              </h3>

              <div className="venue__rule" aria-hidden="true" />

              <p className="venue__date">18 December 2026</p>
              <p className="venue__time">Muhurtham at 04:38 AM (Early Saturday Morning)</p>
              <p className="venue__dinner">
                <strong className="venue__dinner-label">Dinner</strong>
                <span>Friday, Dec 18, 2026 · from 7 PM onwards</span>
              </p>

              <div className="venue__rule venue__rule--thin" aria-hidden="true" />

              <p className="venue__location">Sunrise Convention, Arasavilli, Srikakulam</p>

              <div className="venue__buttons">
                <a
                  href="https://maps.app.goo.gl/bgYaWX1FJCEPomQTA?g_st=aw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--royal-gold"
                >
                  <PinIcon /> View Location
                </a>
                <button
                  type="button"
                  className="btn btn--royal-maroon"
                  onClick={() => downloadICS(weddingICS(), 'anju-bharath-wedding.ics')}
                >
                  <CalendarIcon /> Add to Calendar
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
