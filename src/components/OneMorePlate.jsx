import GsapSplitText from './GsapSplitText.jsx'

export default function OneMorePlate() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="one-more-plate">
      <div className="container one-more-plate-inner" data-gsap-section>
        <h2 className="one-more-plate-title">
          <GsapSplitText text="एक और प्लेट, भैया!" type="words" />
        </h2>
        <p className="one-more-plate-sub" data-gsap-fade>
          One more plate, please. The oldest street snack in India never went out of fashion — it just waited for you to finish chewing.
        </p>
      </div>
    </section>
  )
}
