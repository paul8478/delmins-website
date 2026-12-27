import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ease, reveal } from '../components/ease.js'
import GsapSplitText from '../components/GsapSplitText.jsx'
import StoryCtaBox from '../components/StoryCtaBox.jsx'
import VisionMissionSection from '../components/VisionMissionSection.jsx'
import useGsapTextAnimations from '../hooks/useGsapTextAnimations.js'
import {
  RetroCornerBracket,
  VisionStampSvg,
  MissionStampSvg,
  IconNaturalRetro,
  IconQualityRetro,
  IconInnovationRetro,
  IconTrustRetro,
  IconGrowthRetro,
} from '../components/RetroEmblems.jsx'

export default function OurStoryPage({ onBackHome }) {
  const storyRef = useRef(null)
  useGsapTextAnimations(storyRef)

  return (
    <article className="our-story-page" ref={storyRef}>
      {/* ─── 1. The Genesis: It Started with a Thought ─── */}
      <section className="bazaar-heritage-section container">
        {/* Top Ornament / Subheading */}
        <div className="bazaar-heritage-header" data-gsap-hero>

          {/* <p className="bazaar-hindi-tag">OUR HERITAGE · OUR STORY</p> */}
          <h1 className="bazaar-title">
            <GsapSplitText text="It Started with a Thought." type="words" />
            <br />
            <GsapSplitText text="To Build Something Pure. Something Real." type="words" />
          </h1>
          <p className="bazaar-subtitle" data-gsap-hero-fade>
            Every meaningful journey begins with a belief. At Delmins, ours began with a simple thought: food should be made with care, and people should feel confident about what they bring into their homes.
          </p>
        </div>

        {/* Feature Story Card */}
        <div className="bazaar-story-card">
          <div className="bazaar-image-wrap">
            <img
              src="/street-thela.png"
              alt="Delmins Food Story"
              className="bazaar-image"
            />
          </div>

          <div className="bazaar-content" data-gsap-section>
            <span className="bazaar-meta-tag" data-gsap-eyebrow>THE FOUNDING VISION</span>
            <h3 className="bazaar-content-title text-[53.824px]">
              <GsapSplitText text="Inspired by Nature, Guided by Honesty" type="words" />
            </h3>
            <p className="bazaar-content-p" data-gsap-fade>
              Inspired by her childhood memories of farms and gardens, Sangita Seth developed a deep appreciation for nature and the food it provides. As concerns about food adulteration and unnecessary additives grew, so did her desire to build something different — a food business guided by honesty, quality, and respect for what we eat.
            </p>
            <p className="bazaar-content-p" data-gsap-fade>
              Together with Atul Seth and Akshat Seth, she turned that thought into Delmins — combining over 45 years of industrial and operational discipline with an unwavering commitment to 100% natural, preservative-free Indian foods.
            </p>

            <div className="bazaar-quote-box" data-gsap-fade>
              <p>
                “Food should be made with care, and people should feel confident about what they bring into their homes.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. The Delmins Journey Timeline: Experience That Builds Confidence ─── */}
      {/*  */}

      {/* ─── 3. Directors Message Section: Built on Experience. Guided by Purpose. ─── */}
      <section className="directors-message-section container">
        <div className="directors-message-header" data-gsap-section>
          <div className="dm-ornament" data-gsap-eyebrow>
            <span className="dm-line"></span>
            <span className="dm-tag">A MESSAGE FROM THE DIRECTORS</span>
            <span className="dm-line"></span>
          </div>
          <h2 className="dm-title">
            <GsapSplitText text="Built on Experience. Guided by Purpose." type="words" />
          </h2>
        </div>

        <div className="directors-card">
          <div className="directors-card-quote-mark" aria-hidden="true">“</div>

          <div className="dm-timeline">
            <div className="dm-timeline-line" aria-hidden="true" />

            <div className="dm-timeline-item">
              <span className="dm-timeline-node" aria-hidden="true" />
              <div className="dm-timeline-content">
                <span className="dm-timeline-label">Our Belief</span>
                <p>
                  Delmins began with a belief that has remained at the heart of our journey: food should be made with care, and the people who enjoy it should feel confident in their choices.
                </p>
              </div>
            </div>

            <div className="dm-timeline-item">
              <span className="dm-timeline-node" aria-hidden="true" />
              <div className="dm-timeline-content">
                <span className="dm-timeline-label">Family, United</span>
                <p>
                  As a family, we bring together different experiences, perspectives, and strengths, united by the ambition to build something meaningful and lasting.
                </p>
              </div>
            </div>

            <div className="dm-timeline-item">
              <span className="dm-timeline-node" aria-hidden="true" />
              <div className="dm-timeline-content">
                <span className="dm-timeline-label">Trust, Earned</span>
                <p>
                  Our professional journeys have taught us the importance of discipline, consistency, and patience. We recognise that trust cannot be built through promises alone — it must be earned through the quality of our products, the responsibility with which we operate, and our willingness to keep improving.
                </p>
              </div>
            </div>

            <div className="dm-timeline-item">
              <span className="dm-timeline-node" aria-hidden="true" />
              <div className="dm-timeline-content">
                <span className="dm-timeline-label">Looking Ahead</span>
                <p>
                  Our ambition is to build Delmins into an enduring enterprise — one that grows with purpose, creates lasting relationships, and remains true to the principles that inspired its beginning. We approach the future with the determination to keep learning, innovating, and earning the confidence of the people we serve.
                </p>
              </div>
            </div>
          </div>

          <div className="directors-card-divider" />

          <div className="directors-card-signoff">
            <h3 className="directors-signoff-title">The Directors</h3>
            <p className="directors-signoff-company">DELMINS FOOD PRIVATE LIMITED</p>
          </div>
        </div>
      </section>

      {/* ─── 5. What Drives Us: Vision & Mission Section ─── */}
      <VisionMissionSection />

      {/* ─── 6. Our Commitment Section: Building Something That Lasts ─── */}
      {/* <section className="commitment-section">
        <div className="commitment-ring commitment-ring-tl" aria-hidden="true" />
        <div className="commitment-ring commitment-ring-br" aria-hidden="true" />

        <div className="container commitment-inner">
          <div className="commitment-tag-wrap">
            <span className="commitment-line" />
            <span className="commitment-tag">OUR COMMITMENT</span>
            <span className="commitment-line" />
          </div>

          <h2 className="commitment-title">Building Something That Lasts</h2>

          <div className="commitment-body">
            <p>
              We see Delmins as more than a business. It is a long-term commitment to creating products people value and a company they can trust.
            </p>
            <p>
              We understand that trust is earned through consistent quality, responsible choices, and the promises we keep. That belief guides us as we grow, innovate, and bring new products to more households.
            </p>
            <p>
              Our ambition is to build an enduring food company that combines the strength of experience with the courage to think differently — creating something meaningful for today's consumers and future generations.
            </p>
          </div>

          <p className="commitment-brand-motto">
            Delmins — Delicacies Served in Minutes.
          </p>
        </div>
      </section> */}

      {/* ─── 7. Call To Action at Bottom of Page ─── */}
      <StoryCtaBox onBackHome={onBackHome} />
    </article>
  )
}
