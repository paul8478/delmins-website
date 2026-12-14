export default function FlavorFeast() {
  return (
    <section className="flavor-feast" aria-label="Bold flavor pani puri feast">
      <div className="flavor-feast__image-window">
        <img
          className="flavor-feast__image"
          src="/Bold%20Flavor%20Pani%20Puri%20Feast.png"
          alt="Bold Flavor Pani Puri feast with fire roasted Indian sauce"
          loading="lazy"
          decoding="async"
        />
        <div className="flavor-feast__offer">
          <p className="flavor-feast__offer-kicker">Make it a feast</p>
          <p className="flavor-feast__offer-copy">Bring bold pani puri flavor to your table.</p>
          <a
            className="flavor-feast__buy"
            href="https://blinkit.com/s/?q=delmins"
            target="_blank"
            rel="noreferrer"
          >
            Buy Now <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
