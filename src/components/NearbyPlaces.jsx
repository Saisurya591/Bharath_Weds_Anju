import SectionGarland from './SectionGarland'

const places = [
  {
    emoji: '☀️',
    name: 'Arasavilli Sun Temple',
    desc: 'Ancient Sun God temple, one of only two in India',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arasavilli+Sun+Temple+Srikakulam+Andhra+Pradesh',
  },
  {
    emoji: '🐢',
    name: 'Srikurmam Temple',
    desc: 'Lord Vishnu worshipped as Kurma (tortoise) avatar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Srikurmam+Temple+Srikakulam+Andhra+Pradesh',
  },
  {
    emoji: '🏖️',
    name: 'Calingapatnam Beach',
    desc: 'Scenic beach near Srikakulam with golden sands',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kalingapatnam+Beach+Srikakulam+Andhra+Pradesh',
  },
  {
    emoji: '🦁',
    name: 'Narasimha Swamy Temple, Simhachalam',
    desc: 'Famous hilltop temple dedicated to Lord Narasimha',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Varaha+Lakshmi+Narasimha+Temple+Simhachalam+Visakhapatnam',
  },
  {
    emoji: '🏛️',
    name: 'Salihundam Buddhist Ruins',
    desc: 'Historical Buddhist archaeological site on River Vamsadhara',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Salihundam+Buddhist+Ruins+Srikakulam+Andhra+Pradesh',
  },
  {
    emoji: '🌊',
    name: 'Kalingapatnam Beach',
    desc: 'Pristine beach at the Andhra-Odisha border',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kalingapatnam+Lighthouse+Beach+Andhra+Pradesh',
  },
]

export default function NearbyPlaces() {
  return (
    <section className="section nearby-section" id="nearby">
      <SectionGarland />
      <h2 className="section__title">
        Nearby Places to Visit · <span className="telugu">సమీప ప్రదేశాలు</span>
      </h2>

      <div className="nearby__grid">
        {places.map((p) => (
          <a
            href={p.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nearby__card"
            key={p.name}
            aria-label={`Open ${p.name} location in Google Maps`}
          >
            <span className="nearby__emoji" aria-hidden="true">{p.emoji}</span>
            <h3 className="nearby__name">{p.name}</h3>
            <p className="nearby__desc">{p.desc}</p>
            <span className="nearby__map-hint">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              View Location
            </span>
          </a>
        ))}
      </div>

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
