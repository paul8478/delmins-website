import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ease } from './ease.js'
import './WhereToBuy.css'

const STORE_LOCATIONS = [
  {
    type: 'Quick Commerce · 10 Mins',
    name: 'Blinkit',
    detail: 'Instant delivery in select cities across India',
    cta: 'Order on Blinkit',
    href: 'https://blinkit.com/s/?q=delmins',
  },
  {
    type: 'Retail Store · Lucknow',
    name: 'Lulu Mall',
    detail: 'Hypermarket & gourmet snack aisles',
    cta: 'Get Directions',
    href: '#about',
  },
  {
    type: 'Retail Store',
    name: 'Phoenix Mall',
    detail: 'Available on select gourmet retail shelves',
    cta: 'Inquire',
    href: '#about',
  },
]

export default function WhereToBuy() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <section className="wtb-section" id="where-to-buy" aria-label="Where to buy Delmins">
      <div className="wtb-stage">
        <img
          src="/where-to-buy-banner.jpg"
          alt="Illustrated storefront and smartphone for buying Delmins near you"
          className="wtb-banner-img"
          loading="lazy"
          decoding="async"
        />

        {/* Overlay container aligned to the exact left region of the banner */}
        <div className="wtb-overlay">
          <motion.div
            className="wtb-copy"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease }}
          >
            <span className="wtb-badge">WHERE TO BUY</span>

            <h2 className="wtb-title">
              <span className="wtb-title-white">Get Delmins</span>
              <span className="wtb-title-gold">Near You</span>
            </h2>

            <p className="wtb-subtitle">
              Available at leading retail stores and online platforms across India.
            </p>

            <button
              type="button"
              className="wtb-cta-btn"
              onClick={() => setModalOpen(true)}
            >
              <span>FIND A STORE</span>
              <span className="wtb-cta-arrow" aria-hidden="true">→</span>
            </button>
          </motion.div>

          {/* Clickable hotspot over the "Buy Online" smartphone */}
          <a
            href="https://blinkit.com/s/?q=delmins"
            target="_blank"
            rel="noreferrer"
            className="wtb-phone-hotspot"
            aria-label="Buy Delmins online on Blinkit"
            title="Buy Online on Blinkit"
          />
        </div>
      </div>

      {/* Store Locator Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="wtb-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              className="wtb-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="wtb-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="wtb-modal-head">
                <div>
                  <span className="wtb-modal-kicker">WHERE TO BUY</span>
                  <h3 id="wtb-modal-title" className="wtb-modal-title">
                    Find Delmins Near You
                  </h3>
                </div>
                <button
                  type="button"
                  className="wtb-modal-close"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close store locator"
                >
                  ✕
                </button>
              </div>

              <div className="wtb-modal-list">
                {STORE_LOCATIONS.map((loc) => (
                  <a
                    key={loc.name}
                    href={loc.href}
                    target={loc.href.startsWith('http') ? '_blank' : undefined}
                    rel={loc.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="wtb-modal-card"
                    onClick={() => {
                      if (!loc.href.startsWith('http')) setModalOpen(false)
                    }}
                  >
                    <div>
                      <span className="wtb-modal-type">{loc.type}</span>
                      <h4 className="wtb-modal-name">{loc.name}</h4>
                      <p className="wtb-modal-detail">{loc.detail}</p>
                    </div>
                    <span className="wtb-modal-link">{loc.cta} →</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
