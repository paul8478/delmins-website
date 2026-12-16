import './WhyDelmins.css'

function LeafIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  )
}

function ShieldCheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function UsersIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

const REASONS = [
  { icon: LeafIcon, title: 'Quality', text: 'From hand-selected whole spices to export-grade grains, every single batch undergoes rigorous multi-tier quality testing.' },
  { icon: ShieldCheckIcon, title: 'Originality', text: 'Faithful to India’s authentic street recipes — delivering the genuine burst of tang, spice, and crunch without imitation.' },
  { icon: UsersIcon, title: 'Safety', text: 'Vacuum-sealed in ISO & HACCP certified cleanrooms — 100% untouched by bare hands with zero artificial preservatives.' },
]

export default function WhyDelmins() {
  return (
    <section className="dm-why" aria-labelledby="why-title">
      <svg className="dm-why-wave dm-why-wave--top" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H1440 V20 C 1100 70, 700 0, 360 40 S 80 30, 0 50 Z" fill="var(--cream, #F6F0E6)" />
      </svg>

      <div className="dm-why-grid dm-wrap">
        <img
          src="/Product4.png"
          alt="Inside the Delmins Pani Puri Kit — puris, mint & pani masala mix, and dried white peas"
          width={1200}
          height={800}
          loading="lazy"
        />
        <div>
          <h2 id="why-title" className="dm-display">
            Why <span className="dm-yellow">Delmins?</span>
          </h2>
          <p className="dm-why-lede">
            The perfect balance of taste, quality, and convenience that brings street food joy to
            your home.
          </p>
          <ul className="dm-why-list">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="dm-why-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3 className="text-[#fbbf24]">{title}</h3>
                  <p className="text-[#e5e7eb]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <svg className="dm-why-wave dm-why-wave--bottom" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 64 H1440 V30 C 1150 0, 820 60, 480 24 S 120 20, 0 40 Z" fill="var(--cream, #F6F0E6)" />
      </svg>

    </section>
  )
}
