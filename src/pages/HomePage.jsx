import Hero2 from '../components/Hero2.jsx'
import Marquee from '../components/Marquee.jsx'

import HeritageStory from '../components/HeritageStory.jsx'
import HeritageStory2 from '../components/HeritageStory2.jsx'

import Craft from '../components/Craft.jsx'
import Global from '../components/Global.jsx'
import HandCheers from '../components/HandCheers.jsx'
import Certificates from '../components/Certificates.jsx'
import ReviewsCarousel from '../components/ReviewsCarousel.jsx'
import Faq from '../components/Faq.jsx'
import OneMorePlate from '../components/OneMorePlate.jsx'
import KanpurRoots from '../components/KanpurRoots.jsx'
import ReoShowcase from '../components/ReoShowcase.jsx'
import BlinkitProduct from '../components/BlinkitProduct.jsx'
import WhereToBuy from '../components/WhereToBuy.jsx'
import WhyDelmins from '../components/WhyDelmins.jsx'

export default function HomePage({ onOpenStory }) {
  return (
    <>
      <Hero2 />
      <Marquee />
      <HeritageStory onOpenStory={onOpenStory} />
      <Craft />
      <HeritageStory2 onOpenStory={onOpenStory} />

      {/* <Global /> */}
      <ReoShowcase />
      <HandCheers />
      <KanpurRoots />
      <BlinkitProduct />
      <WhyDelmins />
      <WhereToBuy />

      <Certificates />
      {/* <ReviewsCarousel /> */}
      {/* <Faq /> */}
      <OneMorePlate />
    </>
  )
}

