export default function ReoShowcase() {
  return (
    <section className="reo-showcase" aria-label="Delmins pani puri kit">
      <div className="reo-showcase__building-wrap" aria-hidden="true">
        <img
          className="reo-showcase__building"
          src="/building-wide.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="reo-showcase__banner">
        <img
          className="reo-showcase__image"
          src="/reo-v3.webp"
          alt="Delmins pani puri kit held in a colorful illustrated scene"
          loading="lazy"
          decoding="async"
        />
        <div className="reo-showcase__overlay">
          <div className="reo-showcase__content">
            <h2 className="reo-showcase__title text-[white]">
              Big Crunch.
              <span className="reo-showcase__title-accent">Desi Soul.</span>
            </h2>
            <p className="reo-showcase__subtitle">
              Your favourite street food, now at home — crisp golden puris, tangy mint pani, and authentic spices crafted with zero preservatives.
            </p>
            <a href="#craft" className="reo-showcase__btn">
              <span>Explore Pani Puri</span>
              <span className="reo-showcase__btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
