import { motion } from 'framer-motion'
import { ease, reveal } from './ease.js'

function BrassLantern({ className = '', idSuffix = 'l' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`lanternGlow-${idSuffix}`} cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFF7C8" stopOpacity="1" />
          <stop offset="32%" stopColor="#FFBE44" stopOpacity="0.85" />
          <stop offset="68%" stopColor="#E6861E" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#E6861E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`brassGrad-${idSuffix}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBE08B" />
          <stop offset="50%" stopColor="#C98D32" />
          <stop offset="100%" stopColor="#7C4E12" />
        </linearGradient>
      </defs>

      {/* Ambient warm glow */}
      <circle cx="40" cy="112" r="38" fill={`url(#lanternGlow-${idSuffix})`} />

      {/* Hanging chain */}
      <line x1="40" y1="0" x2="40" y2="54" stroke="#E2B45A" strokeWidth="1.6" strokeDasharray="3 2" />
      <circle cx="40" cy="57" r="4" stroke="#E9C06A" strokeWidth="1.8" fill="none" />

      {/* Top dome */}
      <path
        d="M36 62 C36 62 38 66 40 66 C42 66 44 62 44 62 L47 68 C54 71 58 78 58 83 H22 C22 78 26 71 33 68 Z"
        fill={`url(#brassGrad-${idSuffix})`}
        stroke="#5A360B"
        strokeWidth="1"
      />
      <rect x="20" y="83" width="40" height="4" rx="2" fill={`url(#brassGrad-${idSuffix})`} stroke="#5A360B" strokeWidth="0.9" />

      {/* Glowing glass chamber */}
      <path d="M24 87 H56 L53 130 H27 Z" fill="#FFF3B8" fillOpacity="0.88" />
      <ellipse cx="40" cy="110" rx="11" ry="15" fill="#FFE680" />
      <path d="M40 97 C44 103 45 109 40 117 C35 109 36 103 40 97 Z" fill="#FFFFFF" />

      {/* Glass frame ribs */}
      <path d="M24 87 L27 130 M56 87 L53 130 M33 87 L34.5 130 M47 87 L45.5 130" stroke="#7A4C12" strokeWidth="1.5" />
      <path d="M25.5 102 H54.5 M26.5 117 H53.5" stroke="#9C651D" strokeWidth="0.9" opacity="0.7" />

      {/* Bottom base & finial */}
      <rect x="23" y="130" width="34" height="4" rx="1.8" fill={`url(#brassGrad-${idSuffix})`} stroke="#5A360B" strokeWidth="0.9" />
      <path d="M27 134 H53 L46 142 H34 Z" fill={`url(#brassGrad-${idSuffix})`} stroke="#5A360B" strokeWidth="0.9" />
      <path d="M38 142 H42 L40 151 Z" fill="#E9BE64" />
    </svg>
  )
}

export default function Hero2() {
  const scrollToCraft = () => {
    const el = document.getElementById('craft')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToStory = () => {
    const el = document.getElementById('story')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero2-section" id="legend">
      {/* Top-Left Scalloped Festive Awning */}
      <svg
        className="hero2-awning-tl"
        viewBox="0 0 210 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g transform="rotate(-14 0 0)">
          {/* Alternating striped wedges */}
          <path d="M-20 -10 L30 -10 L20 48 L-20 42 Z" fill="#F5A623" />
          <path d="M30 -10 L68 -10 L56 54 L20 48 Z" fill="#D94826" />
          <path d="M68 -10 L108 -10 L92 56 L56 54 Z" fill="#FFF1D0" />
          <path d="M108 -10 L146 -10 L126 52 L92 56 Z" fill="#F5A623" />
          <path d="M146 -10 L184 -10 L158 44 L126 52 Z" fill="#D94826" />
          <path d="M184 -10 L218 -10 L188 32 L158 44 Z" fill="#FFF1D0" />
          {/* Scallop valance */}
          <path d="M-16 42 Q2 62 20 48 Q38 66 56 54 Q74 68 92 56 Q110 66 126 52 Q144 60 158 44 Q174 48 188 32 L188 26 L-16 36 Z" fill="#C43819" />
          <path d="M-16 42 Q2 62 20 48 Q38 66 56 54 Q74 68 92 56 Q110 66 126 52 Q144 60 158 44 Q174 48 188 32" stroke="#FCD373" strokeWidth="2.2" fill="none" />
        </g>
      </svg>

      {/* Top-Left Hanging Brass Lantern */}
      <motion.div
        className="hero2-lantern-tl"
        animate={{ rotate: [-1.4, 1.4, -1.4] }}
        transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <BrassLantern idSuffix="tl" />
      </motion.div>

      {/* Top-Right Dashed Swirl + Hanging Brass Lantern */}
      <div className="hero2-top-right-decor" aria-hidden="true">
        <svg className="hero2-tr-swirl" viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M170 -5 C135 28 70 35 66 64 C62 88 94 94 106 76 C118 58 92 40 72 55 C52 70 64 102 108 112"
            stroke="#E5BC67"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
        <motion.div
          className="hero2-lantern-tr"
          animate={{ rotate: [1.3, -1.3, 1.3] }}
          transition={{ repeat: Infinity, duration: 5.8, ease: 'easeInOut' }}
        >
          <BrassLantern idSuffix="tr" />
        </motion.div>
      </div>

      {/* Right Edge Faint Line-Art Street Cart (Thela) */}
      <svg
        className="hero2-thela-sketch"
        viewBox="0 0 210 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g stroke="#D9C386" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Canopy */}
          <path d="M22 68 L44 36 H130 L146 68 Z" />
          <path d="M44 36 L52 68 M66 36 L68 68 M87 36 L87 68 M108 36 L104 68 M128 36 L122 68" />
          <path d="M22 68 Q30 78 38 68 Q46 78 54 68 Q62 78 70 68 Q78 78 86 68 Q94 78 102 68 Q110 78 118 68 Q126 78 134 68 Q140 77 146 68" />
          {/* Poles & cart counter */}
          <line x1="34" y1="73" x2="34" y2="122" />
          <line x1="134" y1="73" x2="134" y2="122" />
          <rect x="24" y="122" width="120" height="34" rx="2" />
          <line x1="24" y1="132" x2="144" y2="132" />
          {/* Display box & puri pyramid */}
          <rect x="38" y="96" width="52" height="26" />
          <circle cx="52" cy="116" r="4" /><circle cx="61" cy="116" r="4" /><circle cx="70" cy="116" r="4" /><circle cx="79" cy="116" r="4" />
          <circle cx="56" cy="109" r="4" /><circle cx="65" cy="109" r="4" /><circle cx="74" cy="109" r="4" />
          <circle cx="65" cy="102" r="4" />
          {/* Matka / pani pot */}
          <ellipse cx="112" cy="112" rx="13" ry="10" />
          <path d="M104 103 H120" />
          {/* Wheels */}
          <circle cx="54" cy="168" r="24" />
          <circle cx="54" cy="168" r="4" />
          <path d="M54 144 V192 M30 168 H78 M37 151 L71 185 M71 151 L37 185" />
          <circle cx="116" cy="166" r="21" />
          <circle cx="116" cy="166" r="3.5" />
          <path d="M116 145 V187 M95 166 H137 M101 151 L131 181 M131 151 L101 181" />
          {/* Vendor silhouette */}
          <circle cx="172" cy="76" r="10" />
          <path d="M158 92 C158 86 186 86 186 92 L188 134 H156 Z" />
          <path d="M158 98 L138 112" />
          <path d="M162 134 V188 M180 134 V188" />
        </g>
      </svg>

      {/* Main Content Grid */}
      <div className="container hero2-grid">
        {/* Left Content Column */}
        <div className="hero2-content">
          {/* Eyebrow */}
          <motion.div className="hero2-eyebrow" {...reveal}>
            <span>INDIA&apos;S BELOVED STREET SNACK</span>
          </motion.div>

          {/* Heading Line 1 */}
          <motion.h2
            className="hero2-title-hi"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            DELMINS
          </motion.h2>

          {/* Heading Line 2: 'PANI' (solid) + 'PURI' (outlined) */}
          <motion.div
            className="hero2-title-en"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.08 }}
          >
            <span className="hero2-title-solid">PANI</span>
            <span className="hero2-title-outline">PURI</span>
          </motion.div>

          <div className="hero2-divider" aria-hidden="true">
            <span />
            <b>✦</b>
            <span />
          </div>

          {/* Story Narrative */}
          <motion.p
            className="hero2-desc"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
          >
            One hollow sphere of joy. A dozen names across the land — Puchka in Bengal, Golgappa in the North, Pani Puri in the West, and countless beloved names in between. A delicate crack, a splash of tangy green fire, a burst of spiced fillings, and a mouth too full to speak. From bustling street corners to cherished family gatherings, every bite carries a story of tradition, nostalgia, and togetherness. Different names, different flavours, yet one irresistible love. It&apos;s more than just a snack; it&apos;s a little piece of India&apos;s soul — the crunch that unites a nation.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="hero2-actions"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.22 }}
          >
            <button onClick={scrollToStory} className="hero2-btn-primary">
              <span>Hear the Legend</span>
              <span className="hero2-btn-arrow" aria-hidden="true">→</span>
            </button>
            <button onClick={scrollToCraft} className="hero2-btn-secondary">
              <span>The Craft</span>
              <span className="hero2-btn-arrow" aria-hidden="true">→</span>
            </button>
          </motion.div>
        </div>

        {/* Right Food Showcase Column */}
        <motion.div
          className="hero2-visual"
          initial={{ opacity: 0, scale: 0.95, x: 32 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
        >
          <div className="hero2-image-wrap">
            <img
              src="/product1.png"
              alt="Delmins Ready-to-Eat Pani Puri Kit with mint water, spiced fillings, and crispy puris"
              className="hero2-image"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Panoramic Horizon: Rolling Hills + Monument Skyline + Howrah Bridge */}
      <svg
        className="hero2-horizon-svg"
        viewBox="0 0 1440 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B3B28" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#052116" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#083020" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#041C13" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="skylineGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E6BC63" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#D6A64E" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D6A64E" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Rolling terrain shapes */}
        <path d="M0 170 Q240 132 520 156 T1040 135 T1440 148 V210 H0 Z" fill="url(#hill1)" />
        <path d="M0 185 Q320 148 640 174 T1220 155 T1440 168 V210 H0 Z" fill="url(#hill2)" />

        {/* Monument Skyline & Howrah Suspension Bridge (left-center to center) */}
        <g stroke="url(#skylineGold)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
          {/* Heritage domes, temple shikhara & Gateway arches (x: 245 - 575) */}
          <path d="M245 178 V142 H265 V132 L273 122 L281 132 V142 H296 V178" />
          <path d="M253 150 H261 V168 H253 Z M270 148 H278 V168 H270 Z" />
          <path d="M298 178 V136 H316 V126 C316 116 328 106 338 96 C348 106 360 116 360 126 V136 H378 V178" />
          <line x1="338" y1="88" x2="338" y2="96" />
          <path d="M310 144 V178 M326 142 C326 136 334 136 334 142 V178 M342 142 C342 136 350 136 350 142 V178 M366 144 V178" />
          {/* Mosque/Palace minarets & domes */}
          <path d="M382 178 V144 H422 V178" />
          <path d="M390 144 V116 L393 108 L396 116 V144 M410 144 V120 L413 112 L416 120 V144" />
          <path d="M398 144 C398 134 408 134 408 144" />
          {/* Grand Central Dome (Victoria/Taj silhouette) */}
          <path d="M426 178 V138 H446 V122 C446 108 456 96 466 88 C476 96 486 108 486 122 V138 H506 V178" />
          <line x1="466" y1="78" x2="466" y2="88" />
          <path d="M434 148 V178 M454 142 C454 132 478 132 478 142 V178 M494 148 V178" />
          <path d="M442 138 V124 L445 117 L448 124 M484 138 V124 L487 117 L490 124" />
          {/* Arched Gate & Shikhara */}
          <path d="M510 178 V140 H548 V178" />
          <path d="M522 178 V152 C522 144 536 144 536 152 V178" />
          <path d="M550 178 V146 H574 V178" />
          <path d="M554 146 C556 132 560 124 562 118 C564 124 568 132 570 146" />

          {/* Howrah Suspension Bridge (x: 576 - 850) */}
          <line x1="576" y1="176" x2="852" y2="176" />
          <path d="M626 176 L638 112 L646 112 L658 176" />
          <path d="M774 176 L786 112 L794 112 L806 176" />
          <path d="M638 112 L646 112 L642 176 M786 112 L794 112 L790 176" />
          {/* Bridge parabolic cables & truss */}
          <path d="M578 176 Q610 156 642 112 Q716 158 790 112 Q822 156 850 176" />
          <path d="M646 112 L716 146 L786 112" />
          <path d="M602 162 V176 M618 146 V176 M662 128 V176 M680 138 V176 M698 143 V176 M716 146 V176 M734 143 V176 M752 138 V176 M770 128 V176 M814 146 V176 M830 162 V176" />
        </g>

        {/* Sweeping golden contour lines across full width */}
        <path
          d="M0 184 Q280 152 570 174 T1140 162 T1440 176"
          stroke="#E5B960"
          strokeWidth="1.25"
          strokeOpacity="0.68"
        />
        <path
          d="M160 198 Q480 170 790 188 T1440 182"
          stroke="#C89B45"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Bottom-Left Heritage Building */}
      <img
        className="hero2-hometown"
        src="/hm1.png"
        alt=""
        aria-hidden="true"
        loading="eager"
        draggable={false}
      />

      {/* Bottom-Right Wooden Bowl of Pani Puris + Starburst Rays */}
      <div className="hero2-bowl-wrap" aria-hidden="true">
        <svg className="hero2-bowl-rays" viewBox="0 0 110 56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="28" y1="48" x2="12" y2="18" stroke="#F8D26A" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="52" y1="42" x2="50" y2="8" stroke="#F8D26A" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="76" y1="46" x2="94" y2="18" stroke="#F8D26A" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <img
          src="/hero-puri-bowl.png"
          alt=""
          className="hero2-bowl-img"
          loading="eager"
          draggable={false}
        />
      </div>
    </section>
  )
}
