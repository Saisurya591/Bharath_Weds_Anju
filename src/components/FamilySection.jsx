import SectionGarland from './SectionGarland'

/* Royal scalloped temple-arch cartouche (non-rectangular, classical gold & maroon bezel) */
function OrnateArchFrame({ idPrefix, children }) {
  return (
    <div className="family__arch-wrap">
      <svg
        className="family__arch-border"
        viewBox="0 0 340 430"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff4b8" />
            <stop offset="28%" stopColor="#e6c25a" />
            <stop offset="65%" stopColor="#b8861b" />
            <stop offset="100%" stopColor="#6e4b0a" />
          </linearGradient>
          <linearGradient id={`${idPrefix}-goldSoft`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f7df85" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#8a5e10" />
          </linearGradient>
          <radialGradient id={`${idPrefix}-parchment`} cx="50%" cy="38%" r="68%">
            <stop offset="0%" stopColor="#fffdf6" />
            <stop offset="58%" stopColor="#faecd3" />
            <stop offset="100%" stopColor="#edd3a1" />
          </radialGradient>
        </defs>

        {/* Outer royal maroon bezel (scalloped Kalyana Mandapam silhouette) */}
        <path
          d="M170 20 C200 20, 212 42, 242 52 C276 62, 314 96, 314 148 L314 344 C314 388, 266 408, 216 408 C192 408, 182 420, 170 424 C158 420, 148 408, 124 408 C74 408, 26 388, 26 344 L26 148 C26 96, 64 62, 98 52 C128 42, 140 20, 170 20 Z"
          fill="#4a090e"
          stroke={`url(#${idPrefix}-gold)`}
          strokeWidth="3.5"
        />

        {/* Recessed ivory-gold parchment niche */}
        <path
          d="M170 32 C196 32, 208 52, 236 62 C266 72, 300 102, 300 150 L300 340 C300 378, 258 396, 212 396 C190 396, 180 406, 170 410 C160 406, 150 396, 128 396 C82 396, 40 378, 40 340 L40 150 C40 102, 74 72, 104 62 C132 52, 144 32, 170 32 Z"
          fill={`url(#${idPrefix}-parchment)`}
          stroke={`url(#${idPrefix}-goldSoft)`}
          strokeWidth="2"
        />

        {/* Delicate inner filigree hairline */}
        <path
          d="M170 42 C192 42, 204 60, 230 70 C258 78, 290 106, 290 152 L290 338 C290 370, 252 386, 210 386 C190 386, 180 394, 170 398 C160 394, 150 386, 130 386 C88 386, 50 370, 50 338 L50 152 C50 106, 82 78, 110 70 C136 60, 148 42, 170 42 Z"
          fill="none"
          stroke="rgba(184, 148, 46, 0.55)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />

        {/* Crown Kalash / Lotus Finial at apex */}
        <g transform="translate(170, 16)">
          <path d="M0 -12 L5 -2 L-5 -2 Z" fill={`url(#${idPrefix}-gold)`} />
          <circle cx="0" cy="4" r="7.5" fill={`url(#${idPrefix}-gold)`} />
          <circle cx="0" cy="4" r="3.5" fill="#fff9d6" />
          <path d="M-16 8 Q-8 2, 0 8 Q8 2, 16 8" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.6" />
        </g>

        {/* Shoulder ornamental dots */}
        <circle cx="52" cy="118" r="3.2" fill={`url(#${idPrefix}-gold)`} />
        <circle cx="288" cy="118" r="3.2" fill={`url(#${idPrefix}-gold)`} />

        {/* Lower lotus pedestal flourishes */}
        <g transform="translate(170, 396)">
          <path d="M-28 0 Q-14 -8, 0 -2 Q14 -8, 28 0" fill="none" stroke={`url(#${idPrefix}-goldSoft)`} strokeWidth="1.4" />
          <circle cx="0" cy="-2" r="3.5" fill={`url(#${idPrefix}-gold)`} />
          <circle cx="-28" cy="0" r="2.2" fill={`url(#${idPrefix}-gold)`} />
          <circle cx="28" cy="0" r="2.2" fill={`url(#${idPrefix}-gold)`} />
        </g>
      </svg>

      <div className="family__arch-content">{children}</div>
    </div>
  )
}

export default function FamilySection() {
  return (
    <section className="section family-section" id="family">
      <SectionGarland />
      <h2 className="section__title">
        With Blessings · <span className="telugu">ఆశీస్సులతో</span>
      </h2>

      <p className="family__invitation-text">
        With the loving blessings of our elders, we warmly invite you and your family
        to share in our joy and bless the couple as they begin their new life together
        at the wedding of
      </p>

      <div className="family__cards">
        {/* Groom Ornate Arch */}
        <OrnateArchFrame idPrefix="arch-groom">
          <span className="family__role">The Groom</span>
          <h3 className="family__name">BHARATH</h3>
          <p className="family__parents">
            Beloved second son of<br />
            <strong>Sri Yedida Venkata Rao (Chitti Babu)</strong><br />
            &amp;&nbsp;<strong>Smt. Aruna Kumari</strong>
          </p>
        </OrnateArchFrame>

        {/* Ampersand */}
        <div className="family__amp" aria-hidden="true">&amp;</div>

        {/* Bride Ornate Arch */}
        <OrnateArchFrame idPrefix="arch-bride">
          <span className="family__role">The Bride</span>
          <h3 className="family__name">ANJU</h3>
          <p className="family__parents">
            Only daughter of<br />
            <strong>Sri Puppala Ammi Raja (Raju)</strong><br />
            &amp;&nbsp;<strong>Smt. Vani Sudha</strong>
          </p>
        </OrnateArchFrame>
      </div>

      <div className="ornament-divider" aria-hidden="true"></div>
    </section>
  )
}
