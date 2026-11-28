import SectionGarland from './SectionGarland'

const places = [
  {
    emoji: '☀️',
    name: 'Arasavilli Sun Temple',
    desc: 'Ancient Sun God temple, one of only two in India',
  },
  {
    emoji: '🐢',
    name: 'Srikurmam Temple',
    desc: 'Lord Vishnu worshipped as Kurma (tortoise) avatar',
  },
  {
    emoji: '🏖️',
    name: 'Calingapatnam Beach',
    desc: 'Scenic beach near Srikakulam with golden sands',
  },
  {
    emoji: '🦁',
    name: 'Narasimha Swamy Temple, Simhachalam',
    desc: 'Famous hilltop temple dedicated to Lord Narasimha',
  },
  {
    emoji: '🏛️',
    name: 'Salihundam Buddhist Ruins',
    desc: 'Historical Buddhist archaeological site on River Vamsadhara',
  },
  {
    emoji: '🌊',
    name: 'Kalingapatnam Beach',
    desc: 'Pristine beach at the Andhra-Odisha border',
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
          <div className="nearby__card" key={p.name}>
            <span className="nearby__emoji" aria-hidden="true">{p.emoji}</span>
            <h3 className="nearby__name">{p.name}</h3>
            <p className="nearby__desc">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
