import SectionGarland from './SectionGarland'

export default function MuhurthamSection() {
  return (
    <section className="section muhurtham-section" id="muhurtham">
      <SectionGarland />
      <h2 className="muhurtham__title">సుముహూర్తం</h2>

      <div className="muhurtham__scroll">
        <div className="muhurtham__scroll-edge muhurtham__scroll-edge--top" aria-hidden="true"></div>

        <div className="muhurtham__content">
          <p>
            స్వస్తిశ్రీ చాంద్రమాన శ్రీ పరాభవనామ సంవత్సర మార్గశిర శుద్ధ దశమి అనగా
            తేది 18-12-2026 శుక్రవారం రాత్రి గం॥ 04-38 ని॥లకు (తెల్లవారితే స్థిరవారం)
            రేవతి నక్షత్రయుత, వృశ్చిక లగ్నమందు
          </p>
          <p>
            శ్రీకాకుళం వాస్తవ్యులు శ్రీ అమ్మిరాజు (రాజా), శ్రీమతి వాణిసుధ దంపతుల
            ఏకైక పుత్రిక
          </p>
          <p className="muhurtham__highlight">
            చి|| ల|| సౌ|| బాలాంజని నవ్య సుకన్యదేవి (అంజు) ని
          </p>
          <p>
            రామచంద్రపురం వాస్తవ్యులు శ్రీ యేడిద వెంకట్రావు (చిట్టిబాబు), శ్రీమతి అరుణ
            కుమారి దంపతుల ద్వితీయ పుత్రుడు
          </p>
          <p className="muhurtham__highlight">
            చి|| భరత్ కుమార్ కు
          </p>
          <p>
            ఇచ్చి వివాహము జరిపించుటకు పెద్దలు నిశ్చయించినారు.
          </p>
        </div>

        <div className="muhurtham__scroll-edge muhurtham__scroll-edge--bottom" aria-hidden="true"></div>
      </div>

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
