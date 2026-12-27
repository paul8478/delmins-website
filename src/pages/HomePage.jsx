import { useRef } from 'react'
import useGsapTextAnimations from '../hooks/useGsapTextAnimations.js'
import Hero2 from '../components/Hero2.jsx'
import Marquee from '../components/Marquee.jsx'
import { CraftTrain } from '../components/Craft.jsx'

import HeritageStory from '../components/HeritageStory.jsx'
import HeritageStory2 from '../components/HeritageStory2.jsx'

import Craft from '../components/Craft.jsx'
import Global from '../components/Global.jsx'
import Certificates from '../components/Certificates.jsx'
import ReviewsCarousel from '../components/ReviewsCarousel.jsx'
import Faq from '../components/Faq.jsx'
import OneMorePlate from '../components/OneMorePlate.jsx'
import ReoShowcase from '../components/ReoShowcase.jsx'
import ClientEcosystem from '../components/ClientEcosystem.jsx'

export default function HomePage({ onOpenStory }) {
  const homeRef = useRef(null)
  useGsapTextAnimations(homeRef)

  return (
    <div ref={homeRef}>
      <Hero2 />
      <Marquee />
      <HeritageStory onOpenStory={onOpenStory} />
      <CraftTrain />
      {/* <Craft /> */}
      <HeritageStory2 onOpenStory={onOpenStory} />

      {/* <Global /> */}
      <ReoShowcase />
      {/* <ClientEcosystem /> */}
      {/* <Certificates /> */}
      <ClientEcosystem />

      {/* <ReviewsCarousel /> */}
      {/* <Faq /> */}
      <OneMorePlate />
    </div>
  )
}

