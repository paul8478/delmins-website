import './ClientEcosystem.css'
import GsapSplitText from './GsapSplitText.jsx'

const accreditations = [
  { name: 'FSSAI Central', src: '/fssai-logo.png' },
  { name: 'Uttar Pradesh FSDA', src: '/up-govt-seal.png' },
  { name: 'APEDA', src: '/apeda-logo.png' },
  { name: 'FIEO Exporter', src: '/fieo-logo.png' },
  { name: 'Startup India', src: '/startup-india-logo.png' },
  { name: 'Bharati', src: '/bharati-logo.png' },
]

export default function ClientEcosystem() {
  return (
    <section className="client-ecosystem" aria-labelledby="client-ecosystem-title">
      <header className="client-ecosystem-header" data-gsap-section>
        <p className="cert-eyebrow" data-gsap-eyebrow>ACCREDITATIONS &amp; ASSURANCE</p>
        <h2 className="cert-title" id="client-ecosystem-title">
          <GsapSplitText text="Our Certificates & Standards" type="words" />
        </h2>
      </header>
      <div className="client-ecosystem-grid">
        <div className="client-accreditation-grid" aria-label="Accreditations and institutional programs">
          <div className="client-accreditation-track">
            {[0, 1].map((group) => (
              <div className="client-accreditation-group" key={group} aria-hidden={group === 1}>
                {accreditations.map((item) => (
                  <div className="client-accreditation-card" key={item.src}>
                    <img src={item.src} alt={group === 0 ? item.name : ''} loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
