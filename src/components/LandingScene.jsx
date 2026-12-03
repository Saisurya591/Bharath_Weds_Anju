import { useEffect, useRef, useState } from 'react'
import '../styles/landing.css'

const SPARKLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  top: `${6 + ((i * 19) % 36)}%`,
  left: `${6 + ((i * 23) % 88)}%`,
  delay: `${(i % 7) * 0.45}s`,
}))

/* Grand 6-Tier Tamil Nadu Dravidian Rajagopuram — Warm Burnished Sandstone, Antique Gold & Sacred Crimson */
function TamilNaduGopuram() {
  const tierConfigs = [
    { y: 74, tw: 42, bw: 54, h: 46, cols: 3 },
    { y: 120, tw: 56, bw: 70, h: 50, cols: 3 },
    { y: 170, tw: 72, bw: 88, h: 52, cols: 5 },
    { y: 222, tw: 90, bw: 108, h: 56, cols: 5 },
    { y: 278, tw: 110, bw: 130, h: 58, cols: 5 },
    { y: 336, tw: 132, bw: 154, h: 62, cols: 7 },
  ]

  return (
    <svg className="gopuram-svg" viewBox="0 0 340 416" aria-hidden="true">
      <defs>
        <linearGradient id="gopGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbe69e" />
          <stop offset="38%" stopColor="#dba93b" />
          <stop offset="76%" stopColor="#a87314" />
          <stop offset="100%" stopColor="#5e3a06" />
        </linearGradient>
        <linearGradient id="gopSandstone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8b468" />
          <stop offset="52%" stopColor="#c47e31" />
          <stop offset="100%" stopColor="#804714" />
        </linearGradient>
        <linearGradient id="gopCrimson" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7d161b" />
          <stop offset="100%" stopColor="#3d070a" />
        </linearGradient>
        <linearGradient id="gopOchre" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0c373" />
          <stop offset="100%" stopColor="#a6641d" />
        </linearGradient>
      </defs>

      {/* Warm Golden Sunrise Aura behind Gopuram */}
      <ellipse cx="170" cy="185" rx="152" ry="168" fill="rgba(255, 232, 165, 0.28)" />

      {/* 7 Sacred Golden Kalasam Pinnacles */}
      {[-30, -20, -10, 0, 10, 20, 30].map((dx, i) => {
        const cx = 170 + dx
        const isCenter = i === 3
        const base = isCenter ? 31 : 34 + Math.abs(dx) * 0.06
        return (
          <g key={dx}>
            <line x1={cx} y1={base - 14} x2={cx} y2={base - 4} stroke="#fbe69e" strokeWidth={isCenter ? '2' : '1.5'} />
            <path d={`M${cx - 3.2} ${base - 4} L${cx} ${base - 12} L${cx + 3.2} ${base - 4} Z`} fill="url(#gopGold)" />
            <ellipse cx={cx} cy={base} rx={isCenter ? 4.4 : 3.2} ry={isCenter ? 4.2 : 3.2} fill="url(#gopGold)" />
            <rect x={cx - 4} y={base + 4} width="8" height="3" rx="1" fill="#7a4c09" />
          </g>
        )
      })}

      {/* Sculpted Barrel-Vaulted Sala Shikhara */}
      <path
        d="M126 52 C130 31, 148 27, 170 27 C192 27, 210 31, 214 52 L222 68 L118 68 Z"
        fill="url(#gopGold)"
        stroke="#4f2907"
        strokeWidth="1.4"
      />
      <circle cx="128" cy="54" r="8" fill="url(#gopCrimson)" stroke="#e8c15a" strokeWidth="1.5" />
      <circle cx="128" cy="54" r="3.5" fill="#fbe69e" />
      <circle cx="212" cy="54" r="8" fill="url(#gopCrimson)" stroke="#e8c15a" strokeWidth="1.5" />
      <circle cx="212" cy="54" r="3.5" fill="#fbe69e" />
      <path d="M156 68 L156 48 Q170 34 184 48 L184 68 Z" fill="url(#gopCrimson)" stroke="#fbe69e" strokeWidth="1.5" />
      <circle cx="170" cy="52" r="4.2" fill="#fbe69e" />
      <rect x="116" y="67" width="108" height="7" rx="2" fill="url(#gopOchre)" stroke="#4f2907" strokeWidth="1" />

      {/* 6 Classical Sculpted Dravidian Tiers */}
      {tierConfigs.map((t, idx) => {
        const x1 = 170 - t.tw
        const x2 = 170 + t.tw
        const x3 = 170 + t.bw
        const x4 = 170 - t.bw
        const yBot = t.y + t.h
        const span = t.tw * 2 - 18
        const step = span / t.cols
        const lampCount = idx + 3

        return (
          <g key={t.y}>
            {/* Warm Carved Sandstone Tier Body */}
            <polygon
              points={`${x1},${t.y} ${x2},${t.y} ${x3},${yBot} ${x4},${yBot}`}
              fill="url(#gopSandstone)"
              stroke="#4f2907"
              strokeWidth="1.3"
            />
            {/* Deep Sacred Maroon Recessed Shrine Wall */}
            <polygon
              points={`${x1 + 5},${t.y + 6} ${x2 - 5},${t.y + 6} ${x3 - 7},${yBot - 8} ${x4 + 7},${yBot - 8}`}
              fill="url(#gopCrimson)"
            />

            {/* Corner Kuta Miniature Pavilions */}
            <path
              d={`M${x1 + 1} ${t.y + 3} Q${x1 + 9} ${t.y - 8} ${x1 + 17} ${t.y + 3} L${x1 + 17} ${yBot - 6} L${x1 + 1} ${yBot - 6} Z`}
              fill="url(#gopOchre)"
              stroke="#4f2907"
              strokeWidth="1"
            />
            <path
              d={`M${x2 - 17} ${t.y + 3} Q${x2 - 9} ${t.y - 8} ${x2 - 1} ${t.y + 3} L${x2 - 1} ${yBot - 6} L${x2 - 17} ${yBot - 6} Z`}
              fill="url(#gopOchre)"
              stroke="#4f2907"
              strokeWidth="1"
            />

            {/* Sculpted Temple Niche Shrines & Sacred Reliefs */}
            {Array.from({ length: t.cols }).map((_, cIdx) => {
              const cx = 170 - span / 2 + step * (cIdx + 0.5)
              const isCenter = cIdx === Math.floor(t.cols / 2)
              const nw = isCenter ? 13 : 8
              const nh = isCenter ? t.h - 13 : t.h - 16
              return (
                <g key={cIdx}>
                  <rect
                    x={cx - nw}
                    y={t.y + 9}
                    width={nw * 2}
                    height={nh}
                    rx="2.5"
                    fill={isCenter ? '#360609' : 'url(#gopOchre)'}
                    stroke="#e8c15a"
                    strokeWidth={isCenter ? '1.3' : '0.9'}
                  />
                  {/* Sculpted Kudu Horseshoe Crown */}
                  <path
                    d={`M${cx - nw - 1.5} ${t.y + 9} Q${cx} ${t.y - 2.5} ${cx + nw + 1.5} ${t.y + 9} Z`}
                    fill="url(#gopGold)"
                  />
                  {isCenter ? (
                    <g>
                      <circle cx={cx} cy={t.y + 18} r="3.4" fill="#fbe69e" />
                      <path d={`M${cx - 5} ${yBot - 9} L${cx - 3.2} ${t.y + 22} L${cx + 3.2} ${t.y + 22} L${cx + 5} ${yBot - 9} Z`} fill="#dba93b" />
                      <circle cx={cx} cy={t.y + 12} r="1.3" fill="#ff9f1c" />
                    </g>
                  ) : (
                    <g>
                      <rect x={cx - 3} y={t.y + 14} width="6" height={nh - 9} rx="1.5" fill="#4f0a0e" />
                      <circle cx={cx} cy={t.y + 20} r="1.9" fill="#f2ca52" />
                    </g>
                  )}
                </g>
              )
            })}

            {/* Tier Carved Gold Cornice Molding */}
            <rect
              x={x4 - 4}
              y={yBot - 7}
              width={(t.bw + 4) * 2}
              height="8"
              rx="2.5"
              fill="url(#gopGold)"
              stroke="#4f2907"
              strokeWidth="1.1"
            />
            {/* Refined Temple Deepam Glow Accents along Cornice (Zero Clutter) */}
            {Array.from({ length: lampCount }).map((_, lIdx) => {
              const lx = x4 + 12 + ((t.bw * 2 - 24) / (lampCount - 1)) * lIdx
              return (
                <g key={lIdx}>
                  <circle cx={lx} cy={yBot - 3} r="2.6" fill="#540c10" stroke="#fbe69e" strokeWidth="0.7" />
                  <circle cx={lx} cy={yBot - 3} r="1.3" fill="#ffca42" className="gopuram-fairy-light" />
                </g>
              )
            })}
          </g>
        )
      })}

      {/* Grand Carved Base Pediment + Subtle Gold & Mango-Leaf Entrance Festoon */}
      <rect x="8" y="398" width="324" height="12" rx="3" fill="url(#gopGold)" stroke="#4f2907" strokeWidth="1.2" />
      {[36, 80, 125, 170, 215, 260, 304].map((fx, idx) => (
        <g key={fx}>
          <path d={`M${fx - 18} 410 Q${fx} 418 ${fx + 18} 410`} fill="none" stroke="#1b4d1f" strokeWidth="2.4" />
          <circle cx={fx} cy="413" r="3" fill={idx % 2 === 0 ? '#d97706' : '#991b1b'} stroke="#f2ca52" strokeWidth="0.7" />
        </g>
      ))}
    </svg>
  )
}

/* Sacred Temple Prabhavali Arch Crest above Mandapam Doors */
function MandapamArchCrest() {
  return (
    <svg className="mandapam-crest-svg" viewBox="0 0 180 34" aria-hidden="true">
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#85550c" />
          <stop offset="50%" stopColor="#f7dc84" />
          <stop offset="100%" stopColor="#85550c" />
        </linearGradient>
      </defs>
      <path
        d="M10 32 Q50 24 90 6 Q130 24 170 32 Z"
        fill="#590a0e"
        stroke="url(#crestGold)"
        strokeWidth="2.4"
      />
      <circle cx="90" cy="20" r="9.5" fill="rgba(245, 200, 90, 0.22)" />
      <path d="M90 10 C94 15, 94 21, 90 25 C86 21, 86 15, 90 10 Z" fill="#f7dc84" />
      <path d="M88 15 C81 17, 79 23, 88 25 Z" fill="#d49e2a" />
      <path d="M92 15 C99 17, 101 23, 92 25 Z" fill="#d49e2a" />
      <circle cx="90" cy="22" r="2" fill="#b81620" />
      <circle cx="48" cy="26" r="2.3" fill="#dba93b" />
      <circle cx="132" cy="26" r="2.3" fill="#dba93b" />
    </svg>
  )
}

/* Classical Carved Temple Pillar Wrapped in Rich Marigold, Rose & Mango-Leaf Garland (Zero White!) */
function TemplePillarGarland() {
  return (
    <svg className="pillar-garland-svg" viewBox="0 0 24 100" preserveAspectRatio="none" aria-hidden="true">
      {/* Deep Green Mango-Leaf Accent Sprigs */}
      {[18, 36, 54, 72].map((y) => (
        <g key={y}>
          <path d={`M3 ${y} Q12 ${y + 6} 21 ${y + 10}`} fill="none" stroke="#1b4d1f" strokeWidth="4.2" strokeLinecap="round" />
          <path d={`M3 ${y + 1} Q12 ${y + 7} 21 ${y + 11}`} fill="none" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="12" cy={y + 6} r="2.4" fill="#991b1b" />
          <circle cx="7" cy={y + 3} r="1.8" fill="#f59e0b" />
          <circle cx="17" cy={y + 8} r="1.8" fill="#f59e0b" />
        </g>
      ))}
    </svg>
  )
}

/* Ornate Standing Brass Kuthuvilakku flanking Sanctum Entrance */
function StandingBrassDeepam({ className, idPrefix }) {
  return (
    <svg className={className} viewBox="0 0 40 90" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6e4508" />
          <stop offset="45%" stopColor="#fae18c" />
          <stop offset="100%" stopColor="#7a4e0b" />
        </linearGradient>
      </defs>
      {/* Flame Glow */}
      <circle cx="20" cy="14" r="12" fill="rgba(255, 200, 65, 0.45)" />
      {/* Flames */}
      <path d="M20 4 C23 10, 23 16, 20 19 C17 16, 17 10, 20 4 Z" fill="#ff9f1c" className="deepam-svg-flame" />
      <path d="M20 9 C21.5 13, 21.5 16, 20 18 C18.5 16, 18.5 13, 20 9 Z" fill="#fff7c2" />
      {/* Kalasam Finial & Oil Bowl */}
      <path d="M9 21 Q20 27 31 21 L27 28 L13 28 Z" fill={`url(#${idPrefix}-brass)`} stroke="#4a2606" strokeWidth="0.9" />
      {/* Fluted Brass Stem */}
      <rect x="17.5" y="28" width="5" height="44" fill={`url(#${idPrefix}-brass)`} />
      <ellipse cx="20" cy="40" rx="5" ry="2.2" fill="#f7dc84" />
      <ellipse cx="20" cy="56" rx="5" ry="2.2" fill="#f7dc84" />
      {/* Stepped Base */}
      <path d="M12 72 L28 72 L33 84 L7 84 Z" fill={`url(#${idPrefix}-brass)`} stroke="#4a2606" strokeWidth="1" />
    </svg>
  )
}

/* Ornate Carved Rosewood & Embossed Brass Temple Door Leaf (Left or Right) */
function CarvedTempleDoor({ side }) {
  const isLeft = side === 'left'
  return (
    <svg viewBox="0 0 100 220" preserveAspectRatio="none" className="door-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`doorWood-${side}`} x1={isLeft ? '0' : '1'} y1="0" x2={isLeft ? '1' : '0'} y2="1">
          <stop offset="0%" stopColor="#7a381c" />
          <stop offset="48%" stopColor="#4f1e0c" />
          <stop offset="100%" stopColor="#2e0d05" />
        </linearGradient>
        <linearGradient id={`doorGold-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fae18c" />
          <stop offset="35%" stopColor="#e5b842" />
          <stop offset="70%" stopColor="#b07b14" />
          <stop offset="100%" stopColor="#634008" />
        </linearGradient>
        <radialGradient id={`doorStud-${side}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fae69e" />
          <stop offset="55%" stopColor="#d9aa35" />
          <stop offset="100%" stopColor="#694307" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="100" height="220" fill={`url(#doorWood-${side})`} />
      <rect x="2" y="2" width="96" height="216" fill="none" stroke={`url(#doorGold-${side})`} strokeWidth="4" />
      <rect x="7" y="7" width="86" height="206" fill="none" stroke="rgba(245, 212, 112, 0.55)" strokeWidth="1" />

      <rect x="13" y="14" width="74" height="58" rx="4" fill="#361107" stroke={`url(#doorGold-${side})`} strokeWidth="2.2" />
      <path
        d="M20 66 L20 38 Q50 18 80 38 L80 66 Z"
        fill="rgba(229, 189, 72, 0.16)"
        stroke={`url(#doorGold-${side})`}
        strokeWidth="1.5"
      />
      <circle cx="50" cy="44" r="9" fill={`url(#doorGold-${side})`} opacity="0.92" />
      <circle cx="50" cy="44" r="4.5" fill="#4f1e0c" />
      <circle cx="50" cy="44" r="2.2" fill="#f7dc84" />
      <path d="M32 60 Q50 50 68 60" fill="none" stroke={`url(#doorGold-${side})`} strokeWidth="1.2" />

      <g transform={`translate(${isLeft ? 100 : 0}, 110)`}>
        <circle cx="0" cy="0" r="26" fill="#320e06" stroke={`url(#doorGold-${side})`} strokeWidth="2.5" />
        <circle cx="0" cy="0" r="19" fill="none" stroke="#e8c15a" strokeWidth="1.2" strokeDasharray="3 2" />
        <circle cx="0" cy="0" r="11" fill={`url(#doorGold-${side})`} />
        <circle cx="0" cy="0" r="5" fill="#fae69e" />
      </g>

      <g transform={`translate(${isLeft ? 64 : 36}, 110)`}>
        <circle cx="0" cy="-6" r="5" fill={`url(#doorGold-${side})`} />
        <circle cx="0" cy="3" r="8" fill="none" stroke={`url(#doorGold-${side})`} strokeWidth="3.2" />
        <circle cx="0" cy="3" r="4" fill="#290b03" />
      </g>

      <rect x="13" y="142" width="74" height="64" rx="4" fill="#361107" stroke={`url(#doorGold-${side})`} strokeWidth="2.2" />
      <rect x="18" y="147" width="64" height="54" rx="2" fill="none" stroke="rgba(247, 223, 133, 0.45)" strokeWidth="1" />
      {[158, 174, 190].map((ry) =>
        [28, 50, 72].map((rx) => (
          <circle key={`${rx}-${ry}`} cx={rx} cy={ry} r="4.3" fill={`url(#doorStud-${side})`} />
        ))
      )}

      <circle cx="15" cy="14" r="3" fill={`url(#doorStud-${side})`} />
      <circle cx="85" cy="14" r="3" fill={`url(#doorStud-${side})`} />
      <circle cx="15" cy="206" r="3" fill={`url(#doorStud-${side})`} />
      <circle cx="85" cy="206" r="3" fill={`url(#doorStud-${side})`} />
    </svg>
  )
}

/* Classical South Indian Terracotta-Brick Temple Compound Wall (Madil Suvar) with Stone Coping & Lamp Niches */
function TempleBrickWall({ className, idPrefix }) {
  const brickPatId = `${idPrefix}-bricks`
  const pilasterXs = [18, 102, 186, 270]
  const bayCenters = [60, 144, 228]

  return (
    <svg className={className} viewBox="0 0 300 135" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {/* Running-Bond Terracotta Temple Brick Masonry Pattern */}
        <pattern id={brickPatId} width="28" height="14" patternUnits="userSpaceOnUse">
          <rect width="28" height="14" fill="#c99b68" />
          {/* Top Brick Course */}
          <rect x="0.8" y="0.8" width="12.4" height="5.6" rx="0.6" fill="#a84928" />
          <rect x="14.8" y="0.8" width="12.4" height="5.6" rx="0.6" fill="#963d1f" />
          {/* Staggered Bottom Brick Course */}
          <rect x="-6.2" y="7.8" width="12.4" height="5.6" rx="0.6" fill="#b35430" />
          <rect x="7.8" y="7.8" width="12.4" height="5.6" rx="0.6" fill="#9c4123" />
          <rect x="21.8" y="7.8" width="12.4" height="5.6" rx="0.6" fill="#b35430" />
        </pattern>

        <linearGradient id={`${idPrefix}-stone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2c978" />
          <stop offset="55%" stopColor="#c48636" />
          <stop offset="100%" stopColor="#7a4814" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#85560c" />
          <stop offset="45%" stopColor="#f7dc84" />
          <stop offset="100%" stopColor="#7a4c09" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-lampHalo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 224, 120, 0.9)" />
          <stop offset="60%" stopColor="rgba(255, 148, 32, 0.35)" />
          <stop offset="100%" stopColor="rgba(255, 120, 0, 0)" />
        </radialGradient>
      </defs>

      {/* Main Terracotta Brick Wall Body */}
      <rect x="0" y="34" width="300" height="86" fill={`url(#${brickPatId})`} stroke="#54270a" strokeWidth="1.2" />
      {/* Warm Sunlit Depth Overlay */}
      <rect x="0" y="34" width="300" height="86" fill="rgba(110, 42, 12, 0.14)" />

      {/* Traditional Temple Frieze Band under Stone Coping */}
      <rect x="0" y="34" width="300" height="10" fill="#822219" stroke="#e5b842" strokeWidth="0.9" />

      {/* Curved Dravidian Moulded Sandstone Coping Top (Kapota) */}
      <path d="M0 24 L300 24 L300 34 L0 34 Z" fill={`url(#${idPrefix}-stone)`} stroke="#54270a" strokeWidth="1.2" />
      <rect x="0" y="21" width="300" height="4" fill={`url(#${idPrefix}-gold)`} />

      {/* Sculpted Stone Pilasters + Sacred Lotus Finials (Not Fort Battlements!) */}
      {pilasterXs.map((px) => (
        <g key={px}>
          {/* Subtle Brass Kalasam Finial Above Pilaster */}
          <ellipse cx={px} cy="15" rx="3.2" ry="3.6" fill={`url(#${idPrefix}-gold)`} stroke="#54270a" strokeWidth="0.8" />
          <path d={`M${px - 2.5} 12 L${px} 6 L${px + 2.5} 12 Z`} fill="#f7dc84" />
          <rect x={px - 5} y="18" width="10" height="3.5" rx="1" fill="#85560c" />

          {/* Carved Sandstone Pilaster Column embedded in Brick Wall */}
          <rect x={px - 6} y="34" width="12" height="86" fill={`url(#${idPrefix}-stone)`} stroke="#54270a" strokeWidth="1" />
          <rect x={px - 8} y="34" width="16" height="6" fill="#f2c978" stroke="#54270a" strokeWidth="0.8" />
          <rect x={px - 8} y="112" width="16" height="8" fill="#b3782c" stroke="#54270a" strokeWidth="0.8" />
        </g>
      ))}

      {/* Arched Carved Stone Lamp Niches & Glowing Deepams + Classical Toranam */}
      {bayCenters.map((bx) => (
        <g key={bx}>
          {/* Arched Terracotta-Maroon Lamp Niche */}
          <path
            d={`M${bx - 16} 106 L${bx - 16} 76 Q${bx} 58 ${bx + 16} 76 L${bx + 16} 106 Z`}
            fill="#47090c"
            stroke={`url(#${idPrefix}-gold)`}
            strokeWidth="1.6"
          />
          <circle cx={bx} cy="86" r="14" fill={`url(#${idPrefix}-lampHalo)`} />
          <path d={`M${bx} 77 C${bx + 2.8} 82, ${bx + 2.8} 87, ${bx} 89 C${bx - 2.8} 87, ${bx - 2.8} 82, ${bx} 77 Z`} fill="#ffe270" />
          <path d={`M${bx - 7} 90 Q${bx} 94 ${bx + 7} 90 L${bx + 5} 95 L${bx - 5} 95 Z`} fill={`url(#${idPrefix}-gold)`} />

          {/* Subtle Mango-Leaf & Saffron Marigold Festoon between Pilasters (Zero White!) */}
          <path d={`M${bx - 34} 44 Q${bx} 57 ${bx + 34} 44`} fill="none" stroke="#1b4d1f" strokeWidth="2.8" />
          <circle cx={bx - 16} cy="49" r="2.6" fill="#d97706" />
          <circle cx={bx} cy="51.5" r="3.1" fill="#991b1b" stroke="#e5b842" strokeWidth="0.7" />
          <circle cx={bx + 16} cy="49" r="2.6" fill="#d97706" />
        </g>
      ))}

      {/* Carved Sandstone Temple Plinth Base (Adhishthana) */}
      <rect x="0" y="119" width="300" height="16" fill="#824c1c" stroke="#e5b842" strokeWidth="1.1" />
    </svg>
  )
}

/* Royal Carved Brass Lotus Urli on Stone Pedestal */
function BrassLotusUrli({ className, idPrefix }) {
  return (
    <svg className={className} viewBox="0 0 110 120" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7a520c" />
          <stop offset="38%" stopColor="#f7dc84" />
          <stop offset="72%" stopColor="#c99524" />
          <stop offset="100%" stopColor="#5e3b08" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-stone`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94622b" />
          <stop offset="50%" stopColor="#d9a559" />
          <stop offset="100%" stopColor="#6e4318" />
        </linearGradient>
      </defs>

      <ellipse cx="55" cy="113" rx="34" ry="5" fill="rgba(45, 16, 8, 0.36)" />
      <rect x="26" y="102" width="58" height="10" rx="2" fill={`url(#${idPrefix}-stone)`} stroke="#4a2606" strokeWidth="1" />
      <rect x="34" y="64" width="42" height="38" fill={`url(#${idPrefix}-stone)`} stroke="#4a2606" strokeWidth="1" />
      <rect x="28" y="58" width="54" height="8" rx="2" fill={`url(#${idPrefix}-brass)`} stroke="#4a2606" strokeWidth="1" />

      <path d="M14 34 Q55 68 96 34 L86 58 L24 58 Z" fill={`url(#${idPrefix}-brass)`} stroke="#5e3b08" strokeWidth="1.2" />
      <ellipse cx="55" cy="34" rx="41" ry="8" fill="#6b3e12" stroke="#f7dc84" strokeWidth="1.8" />

      <g transform="translate(55, 31)">
        <path d="M0 -13 C5 -6, 5 2, 0 5 C-5 2, -5 -6, 0 -13 Z" fill="#e65370" />
        <path d="M-2 -9 C-11 -7, -12 1, -2 4 Z" fill="#c93855" />
        <path d="M2 -9 C11 -7, 12 1, 2 4 Z" fill="#c93855" />
        <circle cx="-18" cy="2" r="4.5" fill="#d97706" />
        <circle cx="18" cy="2" r="4.5" fill="#d97706" />
        <circle cx="-10" cy="4" r="3" fill="#f7dc84" />
        <circle cx="10" cy="4" r="3" fill="#f7dc84" />
      </g>
    </svg>
  )
}

/* Rich Royal Caparisoned Temple Elephant */
function RoyalTempleElephant({ className, idPrefix }) {
  return (
    <svg className={className} viewBox="0 0 180 155" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6b5e59" />
          <stop offset="55%" stopColor="#423733" />
          <stop offset="100%" stopColor="#211917" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cloth`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#cc1b26" />
          <stop offset="55%" stopColor="#850c14" />
          <stop offset="100%" stopColor="#4a0509" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a87716" />
          <stop offset="45%" stopColor="#f7dc84" />
          <stop offset="100%" stopColor="#946510" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-emerald`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2e8b48" />
          <stop offset="100%" stopColor="#124a24" />
        </linearGradient>
      </defs>

      <ellipse cx="88" cy="145" rx="64" ry="8" fill="rgba(45, 16, 8, 0.44)" />

      <path d="M44 98 L61 98 L59 138 Q51 143 44 138 Z" fill="#2c2320" />
      <path d="M100 98 L116 98 L114 138 Q106 143 99 138 Z" fill="#2c2320" />

      <path
        d="M30 78 C28 40, 64 28, 106 34 C130 38, 141 62, 131 98 L35 102 Z"
        fill={`url(#${idPrefix}-skin)`}
      />

      <path d="M31 68 Q20 82 23 103" fill="none" stroke="#2d2422" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="23" cy="105" r="3" fill={`url(#${idPrefix}-gold)`} />

      <path d="M54 94 L73 94 L71 139 Q63 144 53 139 Z" fill={`url(#${idPrefix}-skin)`} />
      <path d="M108 94 L127 94 L125 139 Q116 144 107 139 Z" fill={`url(#${idPrefix}-skin)`} />

      <rect x="52" y="129" width="21" height="5.5" rx="2.5" fill={`url(#${idPrefix}-gold)`} />
      <rect x="106" y="129" width="21" height="5.5" rx="2.5" fill={`url(#${idPrefix}-gold)`} />

      <path
        d="M44 45 Q82 32 116 45 L110 95 Q80 105 46 93 Z"
        fill={`url(#${idPrefix}-cloth)`}
        stroke={`url(#${idPrefix}-gold)`}
        strokeWidth="3.2"
      />
      <path d="M48 86 Q80 97 108 88" fill="none" stroke={`url(#${idPrefix}-emerald)`} strokeWidth="5.5" />
      <path d="M48 86 Q80 97 108 88" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.5" />
      {[52, 62, 72, 82, 92, 102].map((tx) => (
        <circle key={tx} cx={tx} cy="96" r="2.5" fill="#ffe885" />
      ))}

      <circle cx="79" cy="65" r="13.5" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.9" />
      <circle cx="79" cy="65" r="8" fill="rgba(255, 224, 112, 0.3)" stroke="#f7dc84" strokeWidth="1" />
      <circle cx="79" cy="65" r="3.4" fill="#fae69e" />

      <path d="M61 38 Q82 26 101 38 L97 44 L65 44 Z" fill={`url(#${idPrefix}-gold)`} stroke="#700b12" strokeWidth="1.2" />

      <ellipse cx="127" cy="54" rx="22" ry="20" fill={`url(#${idPrefix}-skin)`} />
      <path
        d="M110 42 C98 42, 96 70, 110 74 C118 74, 120 52, 110 42 Z"
        fill="#473b37"
        stroke={`url(#${idPrefix}-gold)`}
        strokeWidth="1.8"
      />

      {/* Rich Gold & Saffron Marigold Collar Garland (Soft Warm Silk instead of Stark White) */}
      <path d="M112 72 Q127 87 137 70" fill="none" stroke="#e89e18" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M112 72 Q127 87 137 70" fill="none" stroke="#fae18c" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2 5" />
      <circle cx="126" cy="83" r="3.5" fill={`url(#${idPrefix}-gold)`} />

      <path
        d="M126 33 Q142 38 144 56 Q131 54 126 33 Z"
        fill={`url(#${idPrefix}-gold)`}
        stroke="#5c390b"
        strokeWidth="1"
      />
      <circle cx="134" cy="43" r="2.5" fill="#cc1b26" />
      <circle cx="137" cy="50" r="2" fill="#2e8b48" />

      <path
        d="M141 56 C158 58, 166 40, 158 21 C154 14, 145 18, 149 26 C153 36, 146 45, 137 48"
        fill="none"
        stroke={`url(#${idPrefix}-skin)`}
        strokeWidth="11.5"
        strokeLinecap="round"
      />
      <path d="M151 45 L159 43" stroke={`url(#${idPrefix}-gold)`} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M154 31 L162 31" stroke={`url(#${idPrefix}-gold)`} strokeWidth="3.2" strokeLinecap="round" />
      <g transform="translate(152, 16)">
        <path d="M0 -11 C4.5 -5, 4.5 2, 0 5 C-4.5 2, -4.5 -5, 0 -11 Z" fill="#e65370" />
        <path d="M-2 -8 C-9 -6, -10 1, -2 4 Z" fill="#c93855" />
        <path d="M2 -8 C9 -6, 10 1, 2 4 Z" fill="#c93855" />
      </g>

      <path d="M137 67 Q152 69 156 58" fill="none" stroke="#f5e6c4" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M144 67 L149 65" stroke={`url(#${idPrefix}-gold)`} strokeWidth="5.2" strokeLinecap="round" />

      <circle cx="134" cy="50" r="2.1" fill="#ffe680" />
      <circle cx="134.5" cy="49.7" r="0.9" fill="#1a0905" />
    </svg>
  )
}

/* === FESTIVE SOUTH INDIAN WEDDING CELEBRATION CROWD (Warm Silk & Gold Palette) === */

function CelebrationMusicians({ className }) {
  return (
    <svg className={className} viewBox="0 0 96 84" aria-hidden="true">
      <ellipse cx="48" cy="80" rx="38" ry="3.5" fill="rgba(45, 16, 8, 0.36)" />

      {/* Nadaswaram Player */}
      <g>
        <path d="M19 44 L35 44 L36 77 L18 77 Z" fill="#f3dfc1" stroke="#c9972c" strokeWidth="1.2" />
        <line x1="18" y1="73" x2="36" y2="73" stroke="#991b1b" strokeWidth="2.5" />
        <path d="M18 25 Q27 23 36 25 L37 46 L17 46 Z" fill="#d97706" />
        <path d="M19 25 L32 45" stroke="#991b1b" strokeWidth="4" strokeLinecap="round" />
        <circle cx="27" cy="16" r="6.5" fill="#9c6244" />
        <path d="M20 14 Q27 6 34 14 Z" fill="#ebd1a8" stroke="#c9972c" strokeWidth="1" />
        <path d="M33 29 L43 24" stroke="#9c6244" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M32 19 L55 12 L57 17 L32 20 Z" fill="#e5b842" stroke="#6e4b0a" strokeWidth="0.8" />
        <circle cx="60" cy="8" r="1.6" fill="#f7dc84" />
        <circle cx="65" cy="13" r="1.3" fill="#e59a1a" />
      </g>

      {/* Thavil Drummer */}
      <g className="celebration-sway">
        <path d="M59 45 L77 45 L78 78 L58 78 Z" fill="#f3dfc1" stroke="#c9972c" strokeWidth="1.2" />
        <line x1="58" y1="74" x2="78" y2="74" stroke="#1b5e2e" strokeWidth="2.5" />
        <path d="M58 26 Q68 24 78 26 L79 47 L57 47 Z" fill="#991b1b" />
        <circle cx="68" cy="17" r="6.5" fill="#8f5538" />
        <path d="M61 14 Q68 8 75 14 Z" fill="#2c160e" />
        <ellipse cx="66" cy="40" rx="11" ry="7.5" fill="#753412" stroke="#e8c15a" strokeWidth="1.5" />
        <line x1="58" y1="35" x2="74" y2="45" stroke="#e5b842" strokeWidth="1.2" />
        <line x1="58" y1="45" x2="74" y2="35" stroke="#e5b842" strokeWidth="1.2" />
        <path d="M58 30 L55 39" stroke="#8f5538" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M77 30 L76 38" stroke="#8f5538" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function CelebrationWelcomeLadies({ className }) {
  return (
    <svg className={className} viewBox="0 0 92 84" aria-hidden="true">
      <ellipse cx="46" cy="80" rx="36" ry="3.5" fill="rgba(45, 16, 8, 0.36)" />

      {/* Lady 1: Peacock Teal Silk Saree holding Brass Aarti Plate */}
      <g>
        <path d="M16 42 L34 42 L38 78 L12 78 Z" fill="#0d6e6e" stroke="#e5b842" strokeWidth="1.2" />
        <path d="M14 72 L37 72" stroke="#e5b842" strokeWidth="3" />
        <path d="M17 25 L33 25 L35 43 L15 43 Z" fill="#9e1b32" />
        <path d="M17 26 L34 43" stroke="#0d6e6e" strokeWidth="6" />
        <path d="M16 26 L35 44" stroke="#e8c15a" strokeWidth="1.4" />
        <circle cx="25" cy="17" r="6" fill="#a86e4f" />
        <circle cx="21" cy="15" r="4" fill="#23120b" />
        <path d="M17 14 Q19 19 23 19" fill="none" stroke="#f5d061" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M32 30 L43 34" stroke="#a86e4f" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="45" cy="34" rx="7" ry="2.2" fill="#e8c15a" stroke="#7a4c09" strokeWidth="0.8" />
        <circle cx="45" cy="31" r="2.2" fill="#ff9f1c" />
        <circle cx="45" cy="30" r="1" fill="#fae69e" />
      </g>

      {/* Lady 2: Saffron & Magenta Silk Saree */}
      <g className="celebration-sway">
        <path d="M55 42 L73 42 L77 78 L51 78 Z" fill="#c97208" stroke="#f7dc84" strokeWidth="1.2" />
        <path d="M52 72 L76 72" stroke="#801438" strokeWidth="3" />
        <path d="M56 25 L72 25 L74 43 L54 43 Z" fill="#801438" />
        <path d="M56 26 L73 43" stroke="#d9820b" strokeWidth="5.5" />
        <path d="M55 26 L74 44" stroke="#e8c15a" strokeWidth="1.3" />
        <circle cx="64" cy="17" r="6" fill="#9c6244" />
        <circle cx="68" cy="15" r="4" fill="#23120b" />
        <path d="M65 19 Q69 19 71 14" fill="none" stroke="#f5d061" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M57 29 L48 16" stroke="#9c6244" strokeWidth="3" strokeLinecap="round" />
        <circle cx="45" cy="10" r="1.8" fill="#c92a4a" />
        <circle cx="50" cy="6" r="1.8" fill="#e59412" />
        <circle cx="41" cy="14" r="1.5" fill="#f7dc84" />
      </g>
    </svg>
  )
}

function CelebrationParasolAttendant({ className }) {
  return (
    <svg className={className} viewBox="0 0 74 114" aria-hidden="true">
      <ellipse cx="37" cy="110" rx="22" ry="3.5" fill="rgba(45, 16, 8, 0.36)" />
      <line x1="54" y1="22" x2="54" y2="108" stroke="#dba93b" strokeWidth="2.4" />
      <circle cx="54" cy="10" r="2.8" fill="#f7dc84" />
      <path d="M52 10 L54 2 L56 10 Z" fill="#dba93b" />
      <path d="M26 26 Q54 7 72 26 Z" fill="#991b1b" stroke="#e8c15a" strokeWidth="1.6" />
      <path d="M26 26 L72 26" stroke="#f2ca52" strokeWidth="2.4" strokeDasharray="2 3" />
      <path d="M36 26 Q54 12 68 26" fill="none" stroke="#e5b842" strokeWidth="1.2" />

      <path d="M21 72 L39 72 L40 107 L20 107 Z" fill="#f3dfc1" stroke="#c9972c" strokeWidth="1.2" />
      <path d="M20 53 L40 53 L41 73 L19 73 Z" fill="#ebd1a8" />
      <path d="M21 53 L39 72" stroke="#991b1b" strokeWidth="4" />
      <circle cx="30" cy="44" r="6" fill="#9c6244" />
      <path d="M23 42 Q30 33 37 42 Z" fill="#991b1b" stroke="#e8c15a" strokeWidth="1" />
      <path d="M38 58 L54 54" stroke="#9c6244" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

function BackgroundCelebrationCrowd({ className }) {
  return (
    <svg className={className} viewBox="0 0 150 64" aria-hidden="true">
      <ellipse cx="75" cy="60" rx="68" ry="3.2" fill="rgba(45, 16, 8, 0.25)" />
      {[
        { x: 16, top: '#b8252d', bot: '#eed8b6', head: '#8f5538', raised: true },
        { x: 44, top: '#d97706', bot: '#801438', head: '#a3684a', sari: true },
        { x: 74, top: '#1e7a6d', bot: '#eed8b6', head: '#8f5538', raised: false },
        { x: 104, top: '#991b1b', bot: '#d4a346', head: '#9c6244', sari: true, raised: true },
        { x: 132, top: '#d4a346', bot: '#eed8b6', head: '#a66c4e', raised: false },
      ].map((p, idx) => (
        <g key={idx}>
          <path d={`M${p.x - 7} 32 L${p.x + 7} 32 L${p.x + 9} 59 L${p.x - 9} 59 Z`} fill={p.bot} stroke="#e8c15a" strokeWidth="0.7" />
          <path d={`M${p.x - 8} 19 L${p.x + 8} 19 L${p.x + 8} 33 L${p.x - 8} 33 Z`} fill={p.top} />
          <circle cx={p.x} cy="12" r="5" fill={p.head} />
          <circle cx={p.x + (p.sari ? 3 : 0)} cy="10" r="3.8" fill="#23120b" />
          {p.raised ? (
            <path d={`M${p.x - 7} 22 L${p.x - 13} 10 M${p.x + 7} 22 L${p.x + 13} 10`} stroke={p.head} strokeWidth="2.4" strokeLinecap="round" />
          ) : (
            <path d={`M${p.x - 7} 22 L${p.x - 10} 32 M${p.x + 7} 22 L${p.x + 10} 32`} stroke={p.head} strokeWidth="2.4" strokeLinecap="round" />
          )}
        </g>
      ))}
    </svg>
  )
}

/* Auspicious Golden Kalasam on Pedestal */
function GoldenKalasam({ className, idPrefix }) {
  return (
    <svg className={className} viewBox="0 0 64 90" aria-hidden="true">
      <defs>
        <radialGradient id={`${idPrefix}-pot`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f7dc84" />
          <stop offset="45%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#6e4b0a" />
        </radialGradient>
      </defs>
      <path d="M32 34 C18 24, 10 12, 12 4 C22 10, 28 22, 32 34 Z" fill="#26691c" />
      <path d="M32 34 C46 24, 54 12, 52 4 C42 10, 36 22, 32 34 Z" fill="#26691c" />
      <path d="M32 34 C26 18, 28 6, 32 1 C36 6, 38 18, 32 34 Z" fill="#3a8a2b" />
      <ellipse cx="32" cy="32" rx="10" ry="11" fill="#63320e" />
      <ellipse cx="32" cy="41" rx="12" ry="3.5" fill="#e8c15a" />
      <path d="M22 42 C10 48, 10 68, 22 75 L42 75 C54 68, 54 48, 42 42 Z" fill={`url(#${idPrefix}-pot)`} />
      <circle cx="32" cy="56" r="2.2" fill="#991b1b" />
      <path d="M18 75 L46 75 L50 84 L14 84 Z" fill="#8c5f0f" stroke="#e8c15a" strokeWidth="1" />
    </svg>
  )
}

/* Bold, High-Contrast Ornate Brass Carpet Diya with Luminous Flame Halo */
function FloorDiya({ className }) {
  return (
    <div className={`prop-diya ${className}`} aria-hidden="true">
      <div className="diya-glow" />
      <svg viewBox="0 0 46 42" className="diya-svg">
        {/* Warm Ground Reflection Pool */}
        <ellipse cx="23" cy="36" rx="17" ry="4.5" fill="rgba(255, 196, 64, 0.38)" />
        {/* Outer Flame Aura */}
        <path d="M23 1 C29 10, 30 18, 23 23 C16 18, 17 10, 23 1 Z" fill="#ff7b00" opacity="0.55" />
        {/* Main Bright Golden Flame */}
        <path d="M23 3 C27 11, 28 17, 23 22 C18 17, 19 11, 23 3 Z" fill="#ffb703" className="deepam-svg-flame" />
        {/* Incandescent Core */}
        <path d="M23 9 C25 14, 25.5 18, 23 21 C20.5 18, 21 14, 23 9 Z" fill="#fff7c2" />
        {/* Rich Brass & Terracotta Sculpted Diya Bowl */}
        <path d="M6 23 Q23 30 40 23 L34 34 Q23 38 12 34 Z" fill="#5e160e" stroke="#f7dc84" strokeWidth="1.8" />
        <ellipse cx="23" cy="23" rx="16.5" ry="3.2" fill="#d97706" stroke="#fae69e" strokeWidth="1.2" />
        {/* Gold Pedestal Foot */}
        <path d="M15 35 L31 35 L33 39 L13 39 Z" fill="#d4af37" stroke="#4a2606" strokeWidth="0.9" />
      </svg>
    </div>
  )
}

/* Warm Golden Serial Fairy Lights draped across top sky */
function SerialLights() {
  const bulbs = [
    { x: 18, y: 12 }, { x: 46, y: 22 }, { x: 76, y: 28 }, { x: 108, y: 29 }, { x: 140, y: 24 }, { x: 170, y: 14 },
    { x: 204, y: 22 }, { x: 238, y: 29 }, { x: 272, y: 31 }, { x: 306, y: 28 }, { x: 340, y: 21 }, { x: 370, y: 13 },
    { x: 404, y: 22 }, { x: 438, y: 29 }, { x: 472, y: 28 }, { x: 504, y: 22 }, { x: 534, y: 12 },
  ]
  return (
    <div className="serial-lights" aria-hidden="true">
      <svg viewBox="0 0 550 48" preserveAspectRatio="none" className="serial-lights-svg">
        <path
          d="M0,4 Q90,42 180,10 Q275,44 370,10 Q460,42 550,4"
          fill="none"
          stroke="rgba(120, 72, 16, 0.75)"
          strokeWidth="1.5"
        />
        {bulbs.map((b, i) => (
          <g key={i} className={`serial-bulb serial-bulb--${i % 3}`}>
            <circle cx={b.x} cy={b.y} r="7" fill="rgba(255, 224, 112, 0.35)" />
            <circle cx={b.x} cy={b.y} r="3" fill="#ffe899" />
          </g>
        ))}
      </svg>
    </div>
  )
}

/* Classical Temple Toranam: Layered Mango Leaves, Golden Marigolds & Deep Crimson Roses (Zero White!) */
function TempleToranam() {
  return (
    <svg className="toranam-svg" viewBox="0 0 360 64" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="tLeaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e7d22" />
          <stop offset="100%" stopColor="#12380b" />
        </linearGradient>
      </defs>
      <path d="M0 6 Q90 34 180 12 Q270 34 360 6" fill="none" stroke="#c99524" strokeWidth="3.5" />
      {[18, 42, 66, 90, 114, 138, 162, 180, 198, 222, 246, 270, 294, 318, 342].map((x, idx) => {
        const arc = x < 180 ? Math.sin((x / 180) * Math.PI) * 16 : Math.sin(((x - 180) / 180) * Math.PI) * 16
        const y = 7 + arc
        return (
          <path
            key={x}
            d={`M${x} ${y} C${x - 7} ${y + 9} ${x - 5} ${y + 22} ${x} ${y + 26} C${x + 5} ${y + 22} ${x + 7} ${y + 9} ${x} ${y} Z`}
            fill="url(#tLeaf)"
            transform={`rotate(${idx % 2 === 0 ? -8 : 8} ${x} ${y})`}
          />
        )
      })}
      {[30, 54, 78, 102, 126, 150, 180, 210, 234, 258, 282, 306, 330].map((x, idx) => {
        const arc = x < 180 ? Math.sin((x / 180) * Math.PI) * 16 : Math.sin(((x - 180) / 180) * Math.PI) * 16
        const y = 9 + arc
        const color = idx % 3 === 0 ? '#991b1b' : idx % 3 === 1 ? '#d97706' : '#e5a922'
        return (
          <g key={x}>
            <circle cx={x} cy={y} r="6.8" fill={color} stroke="#5c2d06" strokeWidth="0.6" />
            <circle cx={x} cy={y} r="2.3" fill="#f7dc84" />
          </g>
        )
      })}
      {/* Vertical Gold-and-Marigold Side Drops */}
      {[16, 344].map((vx) => (
        <g key={vx}>
          <line x1={vx} y1="10" x2={vx} y2="54" stroke="#d97706" strokeWidth="4" strokeDasharray="3 4" strokeLinecap="round" />
          <circle cx={vx} cy="56" r="4" fill="#991b1b" stroke="#e8c15a" strokeWidth="0.8" />
        </g>
      ))}
    </svg>
  )
}

export default function LandingScene({ onEnter, onTransitionComplete, transitioning }) {
  const canvasRef = useRef(null)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  // Subtle 3D parallax on mouse move / device tilt
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      setParallax({ x: nx * 7, y: ny * 4 })
    }

    const handleOrientation = (e) => {
      if (e.gamma == null || e.beta == null) return
      const nx = Math.max(-1, Math.min(1, e.gamma / 30))
      const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 30))
      setParallax({ x: nx * 7, y: ny * 4 })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('deviceorientation', handleOrientation, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [])

  // Ambient falling rose/marigold petals, spinning gold coins, warm embers & soft fireworks
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = canvas.getContext('2d')
    let animationId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const petalPalette = [
      { fill: '#d92b4b', shade: '#8f1128' },
      { fill: '#f26419', shade: '#b53f06' },
      { fill: '#f6ae2d', shade: '#c48108' },
      { fill: '#ff8fa3', shade: '#c9435f' },
      { fill: '#f5e2ba', shade: '#cfa86e' },
    ]

    const petals = Array.from({ length: 24 }, () => {
      const c = petalPalette[Math.floor(Math.random() * petalPalette.length)]
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5.5 + Math.random() * 5.5,
        speedY: 0.75 + Math.random() * 0.85,
        swayAmp: 0.55 + Math.random() * 0.75,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.032,
        flutter: Math.random() * Math.PI * 2,
        color: c,
      }
    })

    const coins = Array.from({ length: 11 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 4.5 + Math.random() * 3.5,
      speedY: 0.85 + Math.random() * 0.8,
      swayAmp: 0.35 + Math.random() * 0.45,
      flip: Math.random() * Math.PI * 2,
      flipSpeed: 0.045 + Math.random() * 0.035,
      phase: Math.random() * Math.PI * 2,
    }))

    const embers = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2 + Math.random() * 3,
      speedY: 0.3 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }))

    const bursts = []
    let timer = 0

    const spawnFirework = () => {
      const cx = width * (0.14 + Math.random() * 0.72)
      const cy = height * (0.08 + Math.random() * 0.22)
      const hue = Math.random() > 0.35 ? '#fff3b0' : '#ff9e7d'
      for (let i = 0; i < 20; i++) {
        const ang = (Math.PI * 2 * i) / 20
        const spd = 0.65 + Math.random() * 1.15
        bursts.push({ x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, hue })
      }
    }

    const drawPetal = (p) => {
      const s = p.size
      const scaleY = 0.45 + 0.55 * Math.abs(Math.cos(p.flutter))
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle)
      ctx.scale(1, scaleY)
      ctx.globalAlpha = 0.88

      const grad = ctx.createLinearGradient(-s, -s, s, s)
      grad.addColorStop(0, p.color.fill)
      grad.addColorStop(1, p.color.shade)
      ctx.fillStyle = grad

      ctx.beginPath()
      ctx.moveTo(0, -s * 0.6)
      ctx.bezierCurveTo(s * 0.9, -s, s * 1.1, s * 0.4, 0, s * 0.8)
      ctx.bezierCurveTo(-s * 1.1, s * 0.4, -s * 0.9, -s, 0, -s * 0.6)
      ctx.fill()
      ctx.restore()
    }

    const drawCoin = (c) => {
      const wScale = 0.22 + 0.78 * Math.abs(Math.cos(c.flip))
      ctx.save()
      ctx.translate(c.x, c.y)
      ctx.scale(wScale, 1)
      ctx.globalAlpha = 0.88

      const g = ctx.createRadialGradient(-c.r * 0.3, -c.r * 0.3, 0.5, 0, 0, c.r)
      g.addColorStop(0, '#fff7c2')
      g.addColorStop(0.55, '#e2b53b')
      g.addColorStop(1, '#8c5e08')

      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(0, 0, c.r, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = '#fff0a8'
      ctx.lineWidth = 0.8
      ctx.beginPath()
      ctx.arc(0, 0, c.r * 0.72, 0, Math.PI * 2)
      ctx.stroke()

      ctx.restore()
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      timer++
      if (timer % 135 === 0 && bursts.length < 44) {
        spawnFirework()
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i]
        b.x += b.vx
        b.y += b.vy
        b.vy += 0.012
        b.life -= 0.014
        if (b.life <= 0) {
          bursts.splice(i, 1)
          continue
        }
        ctx.globalAlpha = b.life * 0.75
        ctx.fillStyle = b.hue
        ctx.beginPath()
        ctx.arc(b.x, b.y, 1.8, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const e of embers) {
        e.y += e.speedY
        e.phase += 0.03
        if (e.y > height + 10) {
          e.y = -10
          e.x = Math.random() * width
        }
        const alpha = 0.3 + 0.35 * Math.sin(e.phase)
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 2.2)
        g.addColorStop(0, `rgba(255, 240, 175, ${alpha})`)
        g.addColorStop(1, 'rgba(255, 200, 70, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(e.x, e.y, e.r * 2.2, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const c of coins) {
        c.y += c.speedY
        c.phase += 0.03
        c.x += Math.sin(c.phase) * c.swayAmp
        c.flip += c.flipSpeed
        if (c.y > height + 16) {
          c.y = -16
          c.x = Math.random() * width
        }
        drawCoin(c)
      }

      for (const p of petals) {
        p.y += p.speedY
        p.x += Math.sin(p.flutter) * p.swayAmp
        p.angle += p.spin
        p.flutter += 0.04
        if (p.y > height + 16) {
          p.y = -16
          p.x = Math.random() * width
        }
        drawPetal(p)
      }

      ctx.globalAlpha = 1
      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const layerStyle = (depth) => ({
    transform: `translate3d(${parallax.x * depth}px, ${parallax.y * depth}px, 0)`,
  })

  return (
    <div className={`landing-scene ${transitioning ? 'is-transitioning' : ''}`}>
      {/* 3D Camera Rig */}
      <div
        className={`scene-camera ${transitioning ? 'camera-enter-temple' : 'camera-intro-sweep'}`}
        onAnimationEnd={(event) => {
          if (event.animationName === 'enterTempleGlide') onTransitionComplete()
        }}
      >
        {/* Warm Luminous Sunrise Sky */}
        <div className="sky">
          <div className="dawn-sun" />
        </div>

        {/* Golden Serial Lights across Top Sky */}
        <SerialLights />

        {/* Distant Atmospheric Landscape Hills */}
        <div className="hills" style={layerStyle(0.32)} aria-hidden="true">
          <div className="hill hill-1" />
          <div className="hill hill-2" />
          <div className="hill hill-3" />
        </div>

        {/* Classical Terracotta-Brick Temple Compound Walls & Brass Lotus Urlis flanking Temple */}
        <div className="temple-wings temple-wings--left" style={layerStyle(0.45)} aria-hidden="true">
          <TempleBrickWall className="wing-wall" idPrefix="bw-l" />
          <BrassLotusUrli className="wing-urli" idPrefix="ur-l" />
        </div>

        <div className="temple-wings temple-wings--right" style={layerStyle(0.45)} aria-hidden="true">
          <TempleBrickWall className="wing-wall" idPrefix="bw-r" />
          <BrassLotusUrli className="wing-urli" idPrefix="ur-r" />
        </div>

        {/* Flying Birds */}
        <div className="bird bird-1" aria-hidden="true">〰</div>
        <div className="bird bird-2" aria-hidden="true">〰</div>
        <div className="bird bird-3" aria-hidden="true">〰</div>

        {/* Sparkles */}
        <div className="sparkle-container" aria-hidden="true">
          {SPARKLES.map((sp) => (
            <span
              key={sp.id}
              className="sparkle-dot"
              style={{ top: sp.top, left: sp.left, animationDelay: sp.delay }}
            />
          ))}
        </div>

        {/* Warm Sunlit Sandstone Temple Courtyard Floor */}
        <div className="courtyard-floor" />

        {/* Lively Background Courtyard Wedding Guests */}
        <BackgroundCelebrationCrowd className="crowd-bg crowd-bg-left" />
        <BackgroundCelebrationCrowd className="crowd-bg crowd-bg-right" />

        {/* Grand 3D Perspective Crimson, Emerald & Zari Carpet */}
        <div className="carpet-perspective" aria-hidden="true">
          <div className="carpet-runner">
            <div className="carpet-emerald-trim" />
            <div className="carpet-pattern" />
          </div>
        </div>

        {/* Glowing Brass & Terracotta Diya Series Along Carpet Borders (Clear of Telugu Text) */}
        <div className="carpet-diyas-overlay" aria-hidden="true">
          <FloorDiya className="diya-l1" />
          <FloorDiya className="diya-l2" />
          <FloorDiya className="diya-l3" />
          <FloorDiya className="diya-l4" />
          <FloorDiya className="diya-l5" />
          <FloorDiya className="diya-l6" />
          <FloorDiya className="diya-r1" />
          <FloorDiya className="diya-r2" />
          <FloorDiya className="diya-r3" />
          <FloorDiya className="diya-r4" />
          <FloorDiya className="diya-r5" />
          <FloorDiya className="diya-r6" />
        </div>

        {/* Grand Classical Decorated Tamil Nadu Temple Mandapam */}
        <div
          className="temple-wrapper"
          style={{
            transform: `translateX(calc(-50% + ${parallax.x * 0.5}px)) translateY(${parallax.y * 0.3}px)`,
          }}
        >
          {/* Tall 6-Tier Sandstone & Gold Tamil Nadu Rajagopuram */}
          <TamilNaduGopuram />

          {/* Classical Brick-and-Sandstone Mandapam Sanctum Entrance */}
          <div className="mandapam-body">
            <MandapamArchCrest />

            <div className="toranam-garland" aria-hidden="true">
              <TempleToranam />
            </div>

            <div className="mandapam-pillar mandapam-pillar-left" aria-hidden="true">
              <TemplePillarGarland />
              <div className="pillar-bell-wrap">
                <svg viewBox="0 0 24 30" width="18" height="24">
                  <line x1="12" y1="0" x2="12" y2="7" stroke="#e8c15a" strokeWidth="1.5" />
                  <path d="M5 20 Q6 8, 12 7 Q18 8, 19 20 L22 24 L2 24 Z" fill="#e5b842" stroke="#6e4b0a" strokeWidth="1" />
                  <circle cx="12" cy="26" r="2.3" fill="#f7dc84" />
                </svg>
              </div>
            </div>
            <div className="mandapam-pillar mandapam-pillar-right" aria-hidden="true">
              <TemplePillarGarland />
              <div className="pillar-bell-wrap">
                <svg viewBox="0 0 24 30" width="18" height="24">
                  <line x1="12" y1="0" x2="12" y2="7" stroke="#e8c15a" strokeWidth="1.5" />
                  <path d="M5 20 Q6 8, 12 7 Q18 8, 19 20 L22 24 L2 24 Z" fill="#e5b842" stroke="#6e4b0a" strokeWidth="1" />
                  <circle cx="12" cy="26" r="2.3" fill="#f7dc84" />
                </svg>
              </div>
            </div>

            {/* Ornate Standing Brass Kuthuvilakku Lamps flanking Sanctum Doors */}
            <StandingBrassDeepam className="mandapam-lamp mandapam-lamp-left" idPrefix="ml-l" />
            <StandingBrassDeepam className="mandapam-lamp mandapam-lamp-right" idPrefix="ml-r" />

            {/* Intricately Carved Wooden & Brass Sanctum Doors */}
            <div className={`sanctum-doors ${transitioning ? 'doors-open' : ''}`}>
              <div className="sanctum-inner-light" />
              <div className="sanctum-glow" />

              <div className="sanctum-door sanctum-door-left">
                <CarvedTempleDoor side="left" />
              </div>

              <div className="sanctum-door sanctum-door-right">
                <CarvedTempleDoor side="right" />
              </div>
            </div>

            <div className="mandapam-steps" aria-hidden="true" />
          </div>
        </div>

        {/* Auspicious Golden Kalasams flanking Temple Entrance */}
        <GoldenKalasam className="prop-kalasam prop-kalasam-left" idPrefix="kl-l" />
        <GoldenKalasam className="prop-kalasam prop-kalasam-right" idPrefix="kl-r" />

        {/* Celebratory Musicians & Attendants Surrounding Elephants */}
        <CelebrationParasolAttendant className="prop-person prop-parasol-t1-l" />
        <CelebrationParasolAttendant className="prop-person prop-parasol-t1-r" />
        <CelebrationMusicians className="prop-person prop-musicians-t2-l" />
        <CelebrationWelcomeLadies className="prop-person prop-ladies-t2-r" />

        {/* Royal Temple Elephant Procession */}
        <RoyalTempleElephant className="prop-elephant prop-elephant-t1 prop-elephant-left-1" idPrefix="el-l1" />
        <RoyalTempleElephant className="prop-elephant prop-elephant-t1 prop-elephant-right-1" idPrefix="el-r1" />
        <RoyalTempleElephant className="prop-elephant prop-elephant-t2 prop-elephant-left-2" idPrefix="el-l2" />
        <RoyalTempleElephant className="prop-elephant prop-elephant-t2 prop-elephant-right-2" idPrefix="el-r2" />
        <RoyalTempleElephant className="prop-elephant prop-elephant-t3 prop-elephant-left-3" idPrefix="el-l3" />
        <RoyalTempleElephant className="prop-elephant prop-elephant-t3 prop-elephant-right-3" idPrefix="el-r3" />
        <RoyalTempleElephant className="prop-elephant prop-elephant-t4 prop-elephant-left-4" idPrefix="el-l4" />
        <RoyalTempleElephant className="prop-elephant prop-elephant-t4 prop-elephant-right-4" idPrefix="el-r4" />

        {/* Foreground Celebration Crowd beside Mid/Inner Elephants (Clear of Bottom Names) */}
        <CelebrationParasolAttendant className="prop-person prop-parasol-t3-l" />
        <CelebrationParasolAttendant className="prop-person prop-parasol-t3-r" />
        <CelebrationWelcomeLadies className="prop-person prop-ladies-t3-l" />
        <CelebrationMusicians className="prop-person prop-musicians-t3-r" />
      </div>

      {/* Ambient Falling Flowers, Spinning Gold Coins & Sparkles */}
      <canvas ref={canvasRef} className="particles-canvas" aria-hidden="true" />

      {/* Warm Golden Light Veil at End of Door Transition */}
      <div className="sanctum-transition-veil" aria-hidden="true" />

      {/* Bottom Invitation Panel */}
      <div className="landing-panel">
        <p className="landing-telugu">వివాహ మహోత్సవ ఆహ్వానం</p>
        <h1 className="landing-couple gold-foil">Anju &amp; Bharath</h1>
        <p className="landing-date">18 · 12 · 2026</p>
        <button
          type="button"
          className="landing-enter-btn"
          onClick={onEnter}
          disabled={transitioning}
        >
          <span>Open Invitation · ఆహ్వానం</span>
        </button>
      </div>
    </div>
  )
}
