import { useState } from 'react'
import './BlinkitProduct.css'

const GALLERY = [
  {
    src: '/panipurikit.png',
    alt: 'Delmins Instant Pani Puri Kit box with crispy puris and mint chutney',
  },
  {
    src: '/Product4.png',
    alt: 'Inside the Delmins Pani Puri Kit — puris, mint & pani masala mix, and dried white peas',
  },
  {
    src: '/product5.png',
    alt: 'Delmins Pani Puri Ready-to-Eat Kit angled box view',
  },
  {
    src: '/product1.png',
    alt: 'Delmins Pani Puri Kit front and back packaging',
  },
  {
    src: '/product3.png',
    alt: 'Preparing fresh street-style pani puri at home with Delmins kit',
  },
  {
    src: '/product33.png',
    alt: 'Serving Delmins pani puri with tangy mint pani',
  },
]

const FEATURES = [
  {
    id: 'clean',
    title: 'Zero Preservatives & No Maida',
    desc: 'Pure, honest ingredients with no artificial colours or flavours — safe for the whole family.',
  },
  {
    id: 'kit',
    title: 'Complete Street-Style Kit',
    desc: 'Includes crispy puris, tangy mint pani mix, and dried white peas — ready in minutes at home.',
  },
  {
    id: 'hygiene',
    title: 'Hygienic & Freshness Sealed',
    desc: 'FSDA-licensed, export-grade packaging that locks in authentic Kanpur crunch in every bite.',
  },
]

function FeatureIcon({ id }) {
  if (id === 'clean') {
    return (
      <svg viewBox="0 0 56 56" className="bp-feat-svg" aria-hidden="true">
        <circle cx="28" cy="28" r="24" fill="#edf4ee" />
        {/* Clean-label leaf */}
        <path
          d="M38 17c-10 0-18 6-18 16 0 2 .5 3.8 1.3 5.3C24 34 29 29 36 25c-4 4-8 8-11.5 13.5 1.3.3 2.7.5 4.2.5 8.8 0 13.3-7.5 13.3-17.5 0-1.6-.2-3-.4-4.5-.8 0-2.2 0-3.6 0z"
          fill="#0b3b2a"
        />
        <path d="M18 39c2.5-5 6.5-9.5 12-13" stroke="#ffb321" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    )
  }
  if (id === 'kit') {
    return (
      <svg viewBox="0 0 56 56" className="bp-feat-svg" aria-hidden="true">
        <circle cx="28" cy="28" r="24" fill="#edf4ee" />
        {/* Crisp puri bowl & mint */}
        <circle cx="23" cy="26" r="5.5" fill="#e69b10" />
        <circle cx="32" cy="25" r="5.5" fill="#ffb321" />
        <circle cx="27.5" cy="22" r="5" fill="#ffd166" />
        <path d="M15 28h26c-1.2 7.5-6.2 12-13 12s-11.8-4.5-13-12z" fill="#0b3b2a" />
        <path d="M14 28h28" stroke="#7b1d12" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 56 56" className="bp-feat-svg" aria-hidden="true">
      <circle cx="28" cy="28" r="24" fill="#edf4ee" />
      {/* Hygiene & quality shield */}
      <path
        d="M28 14l11 4.5v8.5c0 7.2-4.7 13.2-11 15.5-6.3-2.3-11-8.3-11-15.5v-8.5L28 14z"
        fill="#0b3b2a"
      />
      <path
        d="M23 28l3.5 3.5L34 24"
        fill="none"
        stroke="#ffb321"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function BlinkitProduct() {
  const [activeIdx, setActiveIdx] = useState(0)

  const prev = () => setActiveIdx((i) => (i - 1 + GALLERY.length) % GALLERY.length)
  const next = () => setActiveIdx((i) => (i + 1) % GALLERY.length)

  return (
    <section className="bp-section" aria-label="Delmins Instant Pani Puri Kit on Blinkit">
      <div className="bp-container">
        {/* Left: Product Gallery */}
        <div className="bp-gallery">
          <div className="bp-main-frame">
            <img
              src={GALLERY[activeIdx].src}
              alt={GALLERY[activeIdx].alt}
              className="bp-main-img"
              loading="lazy"
            />
          </div>

          <div className="bp-thumbs-row">
            <button
              type="button"
              className="bp-nav-btn"
              onClick={prev}
              aria-label="Previous product image"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="bp-thumbs-list" role="tablist" aria-label="Product gallery thumbnails">
              {GALLERY.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  aria-label={`View image ${idx + 1}`}
                  className={`bp-thumb-btn ${idx === activeIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <img src={item.src} alt="" className="bp-thumb-img" loading="lazy" />
                </button>
              ))}
            </div>

            <button
              type="button"
              className="bp-nav-btn"
              onClick={next}
              aria-label="Next product image"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="bp-details">
          <div className="bp-title-row">
            <h2 className="bp-title">Delmins Instant Pani Puri Kit</h2>
            <span className="bp-veg-mark" title="Vegetarian" aria-label="Vegetarian product">
              <span className="bp-veg-dot" />
            </span>
          </div>

          <div className="bp-meta-row">
            <span className="bp-weight">172 g</span>
            <span className="bp-meta-divider" aria-hidden="true" />
            <span className="bp-ready-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Ready in Minutes
            </span>
          </div>

          <p className="bp-stock-status">Available in Blinkit</p>

          <hr className="bp-divider" />

          <h3 className="bp-why-title">Why to buy us ?</h3>

          <div className="bp-features-grid">
            {FEATURES.map((feat) => (
              <div className="bp-feature-card" key={feat.id}>
                <div className="bp-feature-icon-wrap">
                  <FeatureIcon id={feat.id} />
                </div>
                <h4 className="bp-feature-title">{feat.title}</h4>
                <p className="bp-feature-desc">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle bottom-right green wave accent matching reference */}
      <div className="bp-corner-wave" aria-hidden="true" />
    </section>
  )
}
