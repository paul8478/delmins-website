import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { reveal } from '../components/ease.js'
import HandCheers from '../components/HandCheers.jsx'
import KanpurRoots from '../components/KanpurRoots.jsx'
import GsapSplitText from '../components/GsapSplitText.jsx'
import useGsapTextAnimations from '../hooks/useGsapTextAnimations.js'

export const ARTICLES = [
  {
    id: 'why-white-peas-make-better-pani-puri',
    category: 'Ingredients',
    readTime: '4 min read',
    title: 'Why White Peas Make Better Pani Puri',
    subtitle: 'And why most pani puri stalls have been getting it wrong. Explore the story of dried matar, the original and guilt-free filling.',
    image: 'https://www.delminsfood.com/assets/images/blog-white-peas.webp',
    imageFit: 'contain',
  },
  {
    id: 'whats-actually-inside-your-pani-puri-kit',
    category: 'Clean Label',
    readTime: '3 min read',
    title: "What’s Actually Inside Your Pani Puri Kit",
    subtitle: 'Food that feels better for you at the snack. What a clean pani puri kit should contain, and what a questionable one might hide.',
    image: '/blog-inside-kit.jpg',
    imageFit: 'contain',
  },
  {
    id: 'delmins-prep-guide',
    category: 'How-to Guide',
    categoryHi: '',
    readTime: '10 min prep',
    date: 'OCT 28, 2024',
    title: 'How to Prepare the Delmins Pani Puri Kit: Step-by-Step Guide',
    subtitle: 'Make your pani, rehydrate the white peas and enjoy crispy puris at home in about 10 minutes. Here is exactly how.',
    image: '/blog-prep-guide.jpg',
    leadQuote: '“No complicated preparation. Just a few simple steps to bring together the flavours and crunch you love.”',
    author: 'How-to Guide · Delmins',
    prepTime: 'Approximately 10 minutes',
    intro: 'Enjoy the authentic pleasure of pani puri at home with the Delmins Pani Puri Kit. Follow these simple steps to prepare your flavourful pani, rehydrate the white peas and enjoy crispy puris.',
    steps: [
      {
        title: 'Step 1: Prepare the Pani',
        instructions: [
          'Open the Pani Masala & Mint Mix sachet.',
          'Pour the entire contents into the provided 500 ml container.',
          'Add cold water or room-temperature water, filling the container to the top.',
          'Close the lid and mix well to combine the ingredients.',
          'Your refreshing pani is ready to serve.',
        ],
      },
      {
        title: 'Step 2: Prepare the White Peas',
        instructions: [
          'Open the white-peas sachet.',
          'Pour the contents into the provided 300 ml container.',
          'Carefully pour hot, boiling water into the container until the water level is slightly above the white peas. Do not fill the container completely.',
          'Close the lid immediately after adding the water.',
          'Allow the white peas to rehydrate for 10 minutes with the lid closed.',
          'Once the 10 minutes are complete, your white peas are ready to enjoy with the pani puri.',
        ],
        important: 'Handle boiling water carefully while pouring it into the container.',
      },
      {
        title: 'Step 3: Make Your Puris Extra Crispy (Optional)',
        instructions: [
          'For an extra-crispy experience, you can warm the puris in a microwave oven.',
          'Arrange the puris in a suitable microwave-safe dish.',
          'Heat them in the microwave for 15 seconds.',
          'Allow the puris to cool before serving.',
          'This step is optional. You can enjoy the puris without heating them, but warming them as directed can help enhance their crispiness.',
        ],
        important: 'Use only microwave-safe utensils and follow the heating instructions on the product packaging.',
      },
      {
        title: 'Step 4: Assemble and Enjoy',
        instructions: [
          'Now everything is ready!',
          'Carefully make a small opening in a puri.',
          'Add the prepared white peas.',
          'Pour in the pani prepared with the Pani Masala & Mint Mix.',
          'Enjoy immediately for the best crunch and flavour.',
          'Repeat, share and enjoy your favourite pani puri moments with family and friends.',
        ],
      },
    ],
    conclusionTitle: 'Enjoy Pani Puri the Delmins Way',
    conclusionText: [
      'No complicated preparation. Just a few simple steps to bring together the flavours and crunch you love.',
      'With the Delmins Pani Puri Kit, enjoying this iconic Indian favourite at home becomes a convenient and delightful experience.',
    ],
    motto: 'Delmins Pani Puri — The Crunch That Defines India.',
    tag: 'FEATURED DISPATCH '
  },
  {
    id: 'home-vs-street-vendors',
    category: 'Food Stories',
    categoryHi: '',
    readTime: '5 min read',
    date: 'OCT 20, 2024',
    title: 'Pani Puri at Home vs Street Vendors: Taste, Hygiene and Convenience',
    subtitle: 'Street-style flavour or the comfort of home? We compare taste, hygiene and convenience so you can enjoy pani puri your way.',
    image: '/blog-home-vs-street.jpg',
    leadQuote: '“Street vendors offer the atmosphere and spontaneity. Enjoying at home offers convenience, control and freedom on your own schedule.”',
    author: 'Food Stories · Delmins',
    intro: [
      'Pani puri is more than just a popular Indian street food. It is an experience filled with crispy puris, tangy and spicy pani, and flavourful fillings that make every bite memorable. Whether you call it pani puri, golgappa or puchka, this much-loved snack has a special place in Indian food culture.',
      'But what if you could enjoy this familiar street-food experience at home, without having to step out every time you crave it?',
      "Let's explore the differences between enjoying pani puri from street vendors and enjoying it at home."
    ],
    sections: [
      {
        title: '1. The Taste of Traditional Street-Style Pani Puri',
        paragraphs: [
          'One of the biggest reasons people love pani puri is its distinctive combination of flavours and textures. The crispness of the puri, the tanginess of the water, the spice of the masala and the filling come together to create a unique experience.',
          'Street vendors often have their own signature recipes, which is why the taste can vary from one location to another. For many people, discovering a favourite pani puri vendor is part of the enjoyment.',
          'However, enjoying the same experience at home offers an opportunity to savour this favourite snack in a more familiar setting.'
        ]
      },
      {
        title: '2. Hygiene: An Important Consideration',
        paragraphs: [
          "Street food is an essential part of India's culinary culture, and many vendors serve delicious food every day. However, hygiene practices can differ between vendors and locations.",
          'When choosing where to eat, consumers may consider how ingredients are stored, the cleanliness of utensils, the quality of the water used and how the food is handled.',
          'At home, you have greater control over your surroundings, the water you use and the way you serve your food. For families, this can make enjoying pani puri at home a convenient alternative.',
          'The goal is not to replace the joy of street food, but to make it easier to enjoy a favourite snack in a setting that suits you.'
        ]
      },
      {
        title: '3. Convenience: Enjoy Pani Puri on Your Own Terms',
        paragraphs: [
          'Craving pani puri after a long day? Planning a family get-together? Or simply looking for something different to serve your guests?',
          'Going out for a quick snack is not always convenient. Preparing every ingredient from scratch at home can also take time.',
          'A ready-to-eat pani puri kit offers another option. With the key components conveniently packed together, you can enjoy pani puri at home without having to source and prepare every ingredient separately.',
          'It is also a practical option for small gatherings, weekend treats and those spontaneous moments when the craving strikes.'
        ]
      },
      {
        title: '4. Meet the Delmins Pani Puri Kit',
        paragraphs: [
          'At Delmins, we believe that enjoying your favourite Indian snacks should be simple, convenient and enjoyable.',
          'The Delmins Pani Puri Kit brings the familiar pleasure of pani puri into your home, combining convenience with the flavours associated with this much-loved Indian snack.',
          'Designed for people who want to enjoy pani puri without the usual preparation from scratch, it offers an easy way to bring the experience to your dining table.',
          "Delmins is built around a simple idea: India's first preservative-free pani puri kit, so you can enjoy your favourite snack wherever you are.",
          'Whether it is a family evening, a get-together with friends or a personal craving, Delmins makes it easier to bring pani puri into the moment.'
        ]
      },
      {
        title: '5. So, Which Is Better: Street Vendors or Pani Puri at Home?',
        paragraphs: [
          'There is no single answer. Street vendors offer the atmosphere, spontaneity and local flavours that make Indian street food special. Enjoying pani puri at home offers convenience, control over serving conditions and the freedom to enjoy it on your own schedule.',
          'The right choice depends on your mood, occasion and preferences.',
          'And when you want the convenience of enjoying pani puri at home, a ready-to-eat kit can be a welcome addition to your pantry.'
        ]
      }
    ],
    conclusionTitle: 'Bring Home the Joy of Pani Puri',
    conclusionText: [
      "You do not always need to step out to enjoy one of India's most loved snacks. With the Delmins Pani Puri Kit, you can bring the familiar experience of golgappa to your home and enjoy it with family and friends.",
      'Explore the Delmins Pani Puri Kit and discover a convenient way to enjoy pani puri, wherever you are.'
    ],
    motto: 'Delmins — The Crunch That Defines India.'
  },
  {
    id: 'best-pani-puri-kit-order-online',
    category: 'Buying Guide',
    readTime: '5 min read',
    title: 'The Best Pani Puri Kit You Can Order Online Right Now',
    subtitle: 'Not all pani puri kits online are made the same. What to check before you order, and the one that ticks every box.',
    image: '/blog-best-kit-online.jpg',
  },
  {
    id: 'make-pani-puri-home-10-minutes',
    category: 'How-to Guide',
    readTime: '10 min prep',
    title: 'How to Make Pani Puri at Home in 10 Minutes',
    subtitle: 'No vendor, no mess, no compromise. Real pani puri at home, in under ten minutes, in four simple steps.',
    image: '/blog-make-at-home.jpg',
  },
  {
    id: 'crafted-with-tradition-perfected-with-care',
    category: 'The Craft',
    readTime: '4 min read',
    title: 'Crafted with Tradition. Perfected with Care.',
    subtitle: 'Discover the quality, trust, originality and safety behind every Delmins Pani Puri Kit.',
    image: '/blog-crafted-with-tradition.jpg',
    imageFit: 'contain',
  },
]

const BLOG_CARD_IDS = [
  'why-white-peas-make-better-pani-puri',
  'whats-actually-inside-your-pani-puri-kit',
  'best-pani-puri-kit-order-online',
  'make-pani-puri-home-10-minutes',
  'delmins-prep-guide',
  'home-vs-street-vendors',
  'crafted-with-tradition-perfected-with-care',
]

export default function BlogPage() {
  const whitePeasId = 'why-white-peas-make-better-pani-puri'
  const cleanLabelId = 'whats-actually-inside-your-pani-puri-kit'
  const buyingGuideId = 'best-pani-puri-kit-order-online'
  const makeAtHomeId = 'make-pani-puri-home-10-minutes'
  const prepGuideId = 'delmins-prep-guide'
  const homeVsStreetId = 'home-vs-street-vendors'
  const craftStoryId = 'crafted-with-tradition-perfected-with-care'
  const [showWhitePeasArticle, setShowWhitePeasArticle] = useState(
    () => window.location.hash === `#blog/${whitePeasId}`,
  )
  const [showCleanLabelArticle, setShowCleanLabelArticle] = useState(
    () => window.location.hash === `#blog/${cleanLabelId}`,
  )
  const [showBuyingGuideArticle, setShowBuyingGuideArticle] = useState(
    () => window.location.hash === `#blog/${buyingGuideId}`,
  )
  const [showMakeAtHomeArticle, setShowMakeAtHomeArticle] = useState(
    () => window.location.hash === `#blog/${makeAtHomeId}`,
  )
  const [showPrepGuideArticle, setShowPrepGuideArticle] = useState(
    () => window.location.hash === `#blog/${prepGuideId}`,
  )
  const [showHomeVsStreetArticle, setShowHomeVsStreetArticle] = useState(
    () => window.location.hash === `#blog/${homeVsStreetId}`,
  )
  const [showCraftStoryArticle, setShowCraftStoryArticle] = useState(
    () => window.location.hash === `#blog/${craftStoryId}`,
  )

  const blogRef = useRef(null)
  const showingArticle =
    showWhitePeasArticle ||
    showCleanLabelArticle ||
    showBuyingGuideArticle ||
    showMakeAtHomeArticle ||
    showPrepGuideArticle ||
    showHomeVsStreetArticle ||
    showCraftStoryArticle
  useGsapTextAnimations(blogRef, [showingArticle])

  useEffect(() => {
    const syncArticle = () => {
      setShowWhitePeasArticle(window.location.hash === `#blog/${whitePeasId}`)
      setShowCleanLabelArticle(window.location.hash === `#blog/${cleanLabelId}`)
      setShowBuyingGuideArticle(window.location.hash === `#blog/${buyingGuideId}`)
      setShowMakeAtHomeArticle(window.location.hash === `#blog/${makeAtHomeId}`)
      setShowPrepGuideArticle(window.location.hash === `#blog/${prepGuideId}`)
      setShowHomeVsStreetArticle(window.location.hash === `#blog/${homeVsStreetId}`)
      setShowCraftStoryArticle(window.location.hash === `#blog/${craftStoryId}`)
    }
    window.addEventListener('hashchange', syncArticle)
    return () => window.removeEventListener('hashchange', syncArticle)
  }, [])

  const openArticle = (id) => {
    setShowWhitePeasArticle(id === whitePeasId)
    setShowCleanLabelArticle(id === cleanLabelId)
    setShowBuyingGuideArticle(id === buyingGuideId)
    setShowMakeAtHomeArticle(id === makeAtHomeId)
    setShowPrepGuideArticle(id === prepGuideId)
    setShowHomeVsStreetArticle(id === homeVsStreetId)
    setShowCraftStoryArticle(id === craftStoryId)
    window.location.hash = `blog/${id}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const backToBlog = () => {
    setShowWhitePeasArticle(false)
    setShowCleanLabelArticle(false)
    setShowBuyingGuideArticle(false)
    setShowMakeAtHomeArticle(false)
    setShowPrepGuideArticle(false)
    setShowHomeVsStreetArticle(false)
    setShowCraftStoryArticle(false)
    window.location.hash = 'blog'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (showWhitePeasArticle) {
    return <WhitePeasArticle onBack={backToBlog} />
  }
  if (showCleanLabelArticle) {
    return <CleanLabelArticle onBack={backToBlog} />
  }
  if (showBuyingGuideArticle) {
    return <BuyingGuideArticle onBack={backToBlog} />
  }
  if (showMakeAtHomeArticle) {
    return <MakeAtHomeArticle onBack={backToBlog} />
  }
  if (showPrepGuideArticle) {
    return <PrepGuideArticle onBack={backToBlog} />
  }
  if (showHomeVsStreetArticle) {
    return <HomeVsStreetArticle onBack={backToBlog} />
  }
  if (showCraftStoryArticle) {
    return <CraftStoryArticle onBack={backToBlog} />
  }

  return (
    <article className="blog-page" ref={blogRef}>
      <section className="blog-hero container">
        <div className="blog-hero-header" data-gsap-hero>
          <h1 className="blog-title">
            <GsapSplitText text="The Delmins Chronicles" type="words" />
          </h1>
        </div>
      </section>
      <section className="blog-two-grid-section" aria-label="Latest stories">
        <div className="blog-two-grid">
          {BLOG_CARD_IDS.map((id, index) => {
            const article = ARTICLES.find((item) => item.id === id)
            return (
            <motion.article
              className="blog-clean-card"
              key={article.id}
              onClick={BLOG_CARD_IDS.includes(article.id) ? () => openArticle(article.id) : undefined}
              onKeyDown={BLOG_CARD_IDS.includes(article.id) ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  openArticle(article.id)
                }
              } : undefined}
              role="link"
              tabIndex={0}
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.06 }}
            >
              <div className="blog-clean-img-wrap">
                <img
                  className={`blog-clean-img${article.imageFit === 'contain' ? ' blog-clean-img--contain' : ''}`}
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                />
              </div>
              <div className="blog-clean-body">
                <span className="blog-clean-tag">{article.category}</span>
                <h2 className="blog-clean-title">{article.title}</h2>
                <p className="blog-clean-desc">{article.subtitle}</p>
                <span className="blog-clean-link">Read article <span className="arrow" aria-hidden="true">→</span></span>
              </div>
            </motion.article>
            )
          })}
        </div>
      </section>
      <KanpurRoots />
      <HandCheers />
    </article>
  )
}

function WhitePeasArticle({ onBack }) {
  return (
    <article className="blog-article-page">
      <div className="blog-article-inner">
        <button className="blog-article-back" onClick={onBack}>← Back to all articles</button>
        <span className="blog-article-category">Ingredients · Delmins</span>
        <h1>Why White Peas Make Better Pani Puri</h1>
        <img
          className="blog-article-hero-image"
          src="https://www.delminsfood.com/assets/images/blog-white-peas.webp"
          alt="Why White Peas Make Better Pani Puri — Delmins Pani Puri Kit with White Peas"
        />
        <p className="blog-article-deck">And why most pani puri kits have been getting it wrong</p>
        <p>There's a moment every pani puri lover knows. You pick up the puri. You fill it. You pop it in. And for one perfect second, the crunch, the tang, the spice, everything lines up exactly right. That's what a good pani puri kit should deliver, every single time.</p>
        <p>Then there's the filling, and that's where most kits quietly disappoint.</p>
        <p>Most people don't think too hard about it. They grab a pani puri kit, whatever's on the shelf, eat it, it's fine, and move on.</p>
        <p>But if you've ever had pani puri made the traditional UP way, with white peas, you know there's a difference. And once you've tasted it, going back feels like settling.</p>
        <h2>What Makes a Pani Puri Kit Stand Out — White Peas</h2>
        <p>White peas, or safed matar, are the original filling in UP-style pani puri. Not aloo. Not boondi. Peas, slow-cooked until they're soft at the center but still hold their shape, soaking up the masala around them.</p>
        <p>Here's why they work so well:</p>
        <p><strong>They have substance.</strong> Aloo can turn mushy. Boondi disappears. White peas have a bite that survives the pani, the spice, and the whole chaotic experience of eating pani puri standing on a street corner.</p>
        <p><strong>They carry flavor better.</strong> The surface of a cooked white pea is slightly textured, it holds onto spices rather than letting them slide off. Every bite delivers the full masala hit, not a watered-down version of it.</p>
        <p><strong>They're nutritionally honest.</strong> White peas are a source of protein and fiber. They're not just filler, they're actually doing something for you. In a snack category that's mostly empty calories, that matters.</p>
        <p><strong>They taste like the real thing.</strong> For anyone who grew up eating pani puri in UP or has had it from a good Lucknawi stall, white peas aren't a novelty, they're the standard. Everything else is a substitution.</p>
        <h2>Why Most Pani Puri Kits Use Aloo or Boondi (And Why That's a Compromise)</h2>
        <p>Aloo is cheap and widely available. Boondi is shelf-stable and easy to portion. Both are acceptable. Neither is exceptional.</p>
        <p>The packaged food industry tends to optimize for convenience and cost, not authenticity. So most kits ship with whatever filling is easiest to source, easiest to package, and least likely to cause a quality complaint.</p>
        <p>White peas require more care. They need to be the right variety, processed correctly, seasoned thoughtfully. It's more work. Most brands don't bother.</p>
        <h2>Delmins: A No Preservative Indian Snack Done Right</h2>
        <p>When we set out to build India's first pani puri kit with white peas, the goal wasn't to be different for the sake of it. The goal was to get the taste right.</p>
        <p>So the white peas in our kit are prepared the UP way, with the masalas and proportions that make this filling what it's supposed to be. No artificial flavor to fake it. No shortcuts to approximate it.</p>
        <p>We also made a decision that most snack brands don't. No preservatives. No artificial color. No maida. In a market full of packaged snacks loaded with additives, Delmins is a no preservative Indian snack you can actually feel good about, one that happens to be the most authentic pani puri kit you'll find on a shelf.</p>
        <p>That's what we mean when we say The Crunch That Defines India. Not just the puri. The whole experience. Done right.</p>
      </div>
    </article>
  )
}

function CleanLabelArticle({ onBack }) {
  return (
    <article className="blog-article-page">
      <div className="blog-article-inner">
        <button className="blog-article-back" onClick={onBack}>← Back to all articles</button>
        <span className="blog-article-category">Clean Label · Delmins</span>
        <h1>What's Actually Inside Your Pani Puri Kit</h1>
        <img
          className="blog-article-hero-image"
          src="https://www.delminsfood.com/assets/images/blog-inside-kit-contents.webp"
          alt="What's Actually Inside Your Pani Puri Kit — Delmins Pani Puri Kit with White Peas"
        />
        <p className="blog-article-deck">Read the label before you eat the snack.</p>
        <h2>The Question Nobody Asks Before Opening the Packet</h2>
        <p>You've picked up a pani puri kit. Maybe off a shelf, maybe off Blinkit at 11 pm. You tear it open, follow the steps, and eat. But here's a question most people skip entirely, what was actually in that packet?</p>
        <p>Not the puri. Not the pani masala. What were the ingredients written on that label?</p>
        <p>If you've never flipped a pani puri kit over to read the fine print, you're not alone. Most people don't. And that's exactly what some brands are counting on.</p>
        <p>This post is about what a good pani puri kit actually contains, what a questionable one quietly slips in, and why the Delmins pani puri kit is built around a principle that's surprisingly rare in packaged Indian snacks, full transparency.</p>
        <h2>What Most Pani Puri Kits Don't Tell You</h2>
        <p>Walk into any grocery store and pick up a popular pani puri kit. Turn it over. Look at the ingredient list.</p>
        <p>Here's what you'll often find:</p>
        <ul>
          <li><strong>Maida (refined flour)</strong> in the puri, which gives it a soft shell that looks nice but crumbles unevenly and sits heavy on digestion</li>
          <li><strong>Artificial flavouring agents</strong> in the masala powder, added to mimic the taste of fresh ingredients rather than using the real thing</li>
          <li><strong>Preservatives</strong> such as sodium benzoate or INS 211, which extend shelf life but have no place in food you'd describe as wholesome</li>
          <li><strong>Added colour</strong> to make the masala look brighter and more appetising in the packet than it actually is</li>
          <li><strong>Chickpeas or generic legumes instead of white peas</strong>, which changes both the texture and the authentic UP-style taste entirely</li>
        </ul>
        <p>None of this is necessarily illegal. But it's worth knowing, especially if you're handing this snack to your kids or eating it regularly.</p>
        <h2>What a Clean Pani Puri Kit Should Actually Contain</h2>
        <p>A good pani puri kit has a short, readable ingredient list. Not because it cut corners, but because it didn't need to add anything unnecessary.</p>
        <p>Here's what to look for:</p>
        <ul>
          <li><strong>Whole wheat or semolina puris, not maida</strong>, so the shell holds the puri properly and doesn't turn soggy in seconds</li>
          <li><strong>Real spices in the masala</strong>, things like black salt, dry mango powder, cumin, and mint, not flavour extracts masquerading as the real thing</li>
          <li><strong>No preservatives</strong>, which means the kit was made to be eaten, not stored on a shelf for eighteen months</li>
          <li><strong>No artificial colours</strong>, because pani puri masala is naturally dark green and earthy, not fluorescent</li>
          <li><strong>White peas</strong>, the ingredient that actually defines the UP-style golgappa filling, soft, mildly sweet, and nothing like the dense chickpea filling that has become a lazy substitute</li>
        </ul>
        <p>A long ingredient list is not a problem when every ingredient on it is real. What's a problem is a long list where half the entries are INS codes, artificial flavour enhancers, and preservatives you need a chemistry degree to decode. The test isn't how many ingredients, it's whether you'd recognise all of them.</p>
        <h2>What's Inside the Delmins Pani Puri Kit</h2>
        <p>The Delmins pani puri kit contains three components. Each one was chosen with a specific reason.</p>
        <p><strong>The Puris.</strong> Crisp, round, and hollow, made without maida. They hold the filling well and don't collapse the moment the pani hits them.</p>
        <p><strong>The Pani Masala.</strong> A blend of 16 herbs and spices: hara dhaniya (coriander), pudina (mint), hari mirch (green chilli), adrak (dry ginger), jeera (cumin), saunf (fennel), badi elaichi (black cardamom), laung (cloves), namak (salt), sendha namak (rock salt), kala namak (black salt), kali mirch (black pepper), amchur (mango powder), imli (tamarind), nimbu (lemon), and heeng (asafoetida). Every ingredient is a real kitchen ingredient. Not one is an INS code. Mixed with cold water to make the pani. No artificial flavouring. No added colour.</p>
        <p><strong>The White Peas.</strong> This is the ingredient that separates Delmins from most kits on the market. White peas, also called safed matar, are the traditional filling used in UP-style golgappa. They're soft, lightly spiced, and have a natural earthiness that chickpeas simply don't replicate.</p>
        <p>No preservatives across any of the three components. What you see on the label is what's in the packet, and nothing else.</p>
        <h2>Why No Preservative Indian Snacks Are Harder to Find Than You'd Think</h2>
        <p>The demand for no preservative Indian snacks has grown steadily, but supply hasn't kept up. Most brands still default to preservatives because they make logistics simpler, shelf life longer, and returns lower.</p>
        <p>For a brand to skip preservatives entirely, they have to do a few things differently:</p>
        <ul>
          <li>Manufacture in smaller batches so product doesn't sit in a warehouse for months</li>
          <li>Use packaging that protects freshness without chemical additives</li>
          <li>Accept a shorter window between production and sale</li>
        </ul>
        <p>Delmins made that choice. It's a more demanding way to operate, but it's the reason the kit tastes the way it does, and the reason there's nothing on the ingredient list you'd need to look up.</p>
        <p>If you've been searching for no preservative Indian snacks that don't compromise on taste, this is worth paying attention to.</p>
      </div>
    </article>
  )
}

function BuyingGuideArticle({ onBack }) {
  return (
    <article className="blog-article-page">
      <div className="blog-article-inner">
        <button className="blog-article-back" onClick={onBack}>← Back to all articles</button>
        <span className="blog-article-category">Buying Guide · Delmins</span>
        <h1>The Best Pani Puri Kit You Can Order Online Right Now</h1>
        <img className="blog-article-hero-image" src="https://www.delminsfood.com/assets/images/blog-best-online.webp" alt="The Best Pani Puri Kit You Can Order Online Right Now — Delmins Pani Puri Kit with White Peas" />
        <h2>Pani Puri Used to Be a Street Food. Now You Can Order It in Minutes.</h2>
        <p>There was a time when pani puri meant finding the right thela, the right bhaiya, the right neighbourhood. The ritual was part of the experience.</p>
        <p>But things have changed. You want good pani puri at home, on your schedule, without the uncertainty of what's in the water or how long those puris have been sitting out. And now you can order a pani puri kit online and have it at your door in under thirty minutes.</p>
        <p>The question isn't whether to order one. The question is which one is actually worth ordering. This post answers that.</p>
        <h2>What to Actually Check Before You Order a Pani Puri Kit Online</h2>
        <p>Not all pani puri kits online are made the same. Here's what separates a kit worth buying from one that disappoints after the first bite.</p>
        <p><strong>The puri matters more than the packaging.</strong> A puri that goes soft the moment pani touches it ruins the entire experience. Look for kits that specify what the puri is made of. Semolina and whole wheat hold their crunch. Maida-heavy puris don't.</p>
        <p><strong>Read the masala ingredient list.</strong> If you see INS numbers, artificial flavouring agents, or added colour, those are shortcuts the brand took. A good pani masala should read like a spice rack, not a chemistry list.</p>
        <p><strong>Check what's used as the filling.</strong> Many kits skip the filling entirely and leave you to add aloo or boondi from scratch. Others include chickpeas or generic legumes. The authentic UP-style golgappa uses white peas, safed matar, and there's a significant difference in taste.</p>
        <p><strong>No preservatives is a serious filter.</strong> A ready to eat pani puri kit with no preservatives will always be fresher in taste. It's also the kind of snack you can offer without second thoughts.</p>
        <h2>Why Delmins Is the Ready to Eat Pani Puri Kit Worth Ordering Right Now</h2>
        <p>The Delmins pani puri kit checks every box on the list above, and it does one thing that most kits don't even attempt.</p>
        <p><strong>It includes white peas.</strong></p>
        <p>Not aloo. Not boondi. Not chickpeas. White peas, the original filling that defines the UP-style golgappa that most people in India grew up eating at their favourite local stall. If you've ever had pani puri in Lucknow, Kanpur, Varanasi, or Allahabad, you know exactly what this tastes like. Delmins brings that same filling into a ready to eat pani puri kit that you can order and have at home today.</p>
        <p>Beyond the filling:</p>
        <ul>
          <li>The puris are made without maida, so they hold their structure when you fill them</li>
          <li>The pani masala is a blend of 16 real herbs and spices, including pudina, hara dhaniya, kala namak, imli, and heeng, with no artificial flavouring or added colour</li>
          <li>There are no preservatives across any component of the kit</li>
        </ul>
        <h2>What's in the Kit and How to Make It</h2>
        <p>The Delmins pani puri kit comes with everything you need in one box.</p>
        <ul>
          <li><strong>Puris (20 + 5 extra)</strong> — crisp, hollow, ready to fill</li>
          <li><strong>Pani Masala packet</strong> — pour into 500 ml of cold or room temperature water, stir, and close the lid</li>
          <li><strong>Mint Mix packet</strong> — add to the same container for the full flavour</li>
          <li><strong>White Peas</strong> — pour into a separate 300 ml container, add boiling water above the peas level, stir, and close the lid for 10 minutes</li>
        </ul>
        <p>Once the peas are ready, microwave for 30 seconds and let them cool. Arrange the puris on a plate, fill each one with white peas, dip into the pani, and eat immediately.</p>
        <p>From box to first bite in under 15 minutes. No cooking skill needed. No missing ingredients. No mess beyond two containers.</p>
      </div>
    </article>
  )
}

function MakeAtHomeArticle({ onBack }) {
  return (
    <article className="blog-article-page">
      <div className="blog-article-inner">
        <button className="blog-article-back" onClick={onBack}>← Back to all articles</button>
        <span className="blog-article-category">How-to Guide · Delmins</span>
        <h1>How to Make Pani Puri at Home in Minutes</h1>
        <img className="blog-article-hero-image" src="https://www.delminsfood.com/assets/images/blog-make-at-home.webp" alt="How to Make Pani Puri at Home in Minutes — Delmins Pani Puri Kit with White Peas" />
        <p className="blog-article-deck">No vendor. No mess. No compromise.</p>
        <p>You're craving pani puri. The vendor near your building has packed up for the night. The closest chaat stall is twenty minutes away. And you don't want to settle for something that tastes like it came out of a factory.</p>
        <p>Here's the thing: you don't have to. A good ready to eat pani puri kit means you can have the real thing at home, in under ten minutes, without any of the fuss. No making puri from scratch. No mixing masalas from five different packets. Just the crunch, the pani, the filling, done right.</p>
        <h2>Why Pani Puri at Home Is Harder Than It Looks</h2>
        <p>Anyone who has tried making pani puri from scratch knows the problem. The puris puff unevenly. The pani is never quite right. The filling turns soggy before you've even sat down. And you've spent forty-five minutes in the kitchen for a snack that's supposed to take thirty seconds to eat.</p>
        <p>The alternative most people reach for is the packaged kit from a supermarket. And that's where the second disappointment usually lives: aloo filling that tastes like nothing, a pani masala that smells artificial, and puris made with maida that go stale the moment you open the bag.</p>
        <p>What people actually want is the taste they remember. From the stall near their old house. From the vendor who knew exactly how spicy to make it. That taste isn't complicated, but it does require the right ingredients, and most ready to eat pani puri kits simply don't have them.</p>
        <h2>What You Actually Need to Make Pani Puri at Home</h2>
        <p>The short answer: not much. A good ready to eat pani puri kit takes care of everything. But not all kits are the same, so here's what to look for:</p>
        <p><strong>Puris that actually crunch.</strong> They should be crisp all the way through, not hollow and brittle. Puff, don't shatter.</p>
        <p><strong>A filling with substance.</strong> This is where most kits cut corners. Traditional UP-style golgappa uses white peas, or safed matar, not just aloo or boondi. White peas hold their shape, carry the masala well, and give you something to actually bite into.</p>
        <p><strong>A pani masala that tastes fresh.</strong> The pani is the soul of the whole thing. It should be punchy, tangy, and smell of real mint, not artificial flavoring.</p>
        <p><strong>No ingredients you can't pronounce.</strong> If the back of the pack reads like a chemistry experiment, that's the answer to why it tastes like one.</p>
        <h2>How to Set Up Pani Puri at Home in Under 10 Minutes</h2>
        <p>Once you have the right kit, the process is genuinely simple. No cooking. No prep work. Just four steps.</p>
        <ol>
          <li><strong>Make the pani.</strong> Cut open the masala packet and the mint mix packet, pour both into a 500 ml container. Fill with cold or room temperature water right to the top, stir well, and close the lid. That's your pani, ready.</li>
          <li><strong>Prep the white peas.</strong> Pour the white peas into a 300 ml container. Add boiling hot water until it rises above the peas, stir once, and close the lid. Wait 10 minutes for the peas to soften and cool down. The heat does the rest.</li>
          <li><strong>Crisp the puris.</strong> Arrange the puris on a plate and microwave for 30 seconds. Let them cool for a moment before you fill them.</li>
          <li><strong>Assemble and eat.</strong> Crack a small hole in the top of each puri, fill with the white peas, dip into the pani, and eat immediately. The whole thing in one bite, the way it's meant to be.</li>
        </ol>
        <p>That's four steps and under ten minutes. No stove. No soaking overnight. No guesswork.</p>
        <h2>Why Delmins Is the Ready to Eat Pani Puri Kit Worth Trying</h2>
        <p>Delmins is India's first pani puri kit made with white peas, UP-style. No aloo. No boondi. No preservatives, no artificial color, no maida.</p>
        <p>Every component in the kit, the puris, the white peas filling, the pani masala, the mint mix, is made to taste like the real thing because it is made with real ingredients. The 250-plus people who tried it before we launched said the same thing: the pani surprised them, and the white peas amazed them.</p>
        <p>If you've been searching for a ready to eat pani puri kit that doesn't make you feel like you're settling, this is the one we built.</p>
      </div>
    </article>
  )
}

function PrepGuideArticle({ onBack }) {
  return (
    <article className="blog-article-page">
      <div className="blog-article-inner">
        <button className="blog-article-back" onClick={onBack}>← Back to all articles</button>
        <span className="blog-article-category">How-to Guide · Delmins</span>
        <h1>How to Prepare the Delmins Pani Puri Kit: Step-by-Step Guide</h1>
        <img className="blog-article-hero-image" src="https://www.delminsfood.com/assets/images/story_pani_puri.webp" alt="How to Prepare the Delmins Pani Puri Kit: Step-by-Step Guide" />
        <p>Enjoy the authentic pleasure of pani puri at home with the Delmins Pani Puri Kit. Follow these simple steps to prepare your flavourful pani, rehydrate the white peas and enjoy crispy puris.</p>
        <p className="blog-article-prep-time">⏱ <strong>Preparation time:</strong> Approximately 10 minutes</p>
        <h2>Step 1: Prepare the Pani</h2>
        <ol>
          <li>Open the Pani Masala &amp; Mint Mix sachet.</li>
          <li>Pour the entire contents into the provided 500 ml container.</li>
          <li>Add cold water or room-temperature water, filling the container to the top.</li>
          <li>Close the lid and mix well to combine the ingredients.</li>
          <li>Your refreshing pani is ready to serve.</li>
        </ol>
        <h2>Step 2: Prepare the White Peas</h2>
        <ol>
          <li>Open the white-peas sachet.</li>
          <li>Pour the contents into the provided 300 ml container.</li>
          <li>Carefully pour hot, boiling water into the container until the water level is slightly above the white peas. Do not fill the container completely.</li>
          <li>Close the lid immediately after adding the water.</li>
          <li>Allow the white peas to rehydrate for 10 minutes with the lid closed.</li>
          <li>Once the 10 minutes are complete, your white peas are ready to enjoy with the pani puri.</li>
        </ol>
        <p className="blog-article-important"><strong>Important:</strong> Handle boiling water carefully while pouring it into the container.</p>
        <h2>Step 3: Make Your Puris Extra Crispy (Optional)</h2>
        <p>For an extra-crispy experience, you can warm the puris in a microwave oven.</p>
        <ol>
          <li>Arrange the puris in a suitable microwave-safe dish.</li>
          <li>Heat them in the microwave for 15 seconds.</li>
          <li>Allow the puris to cool before serving.</li>
        </ol>
        <p>This step is optional. You can enjoy the puris without heating them, but warming them as directed can help enhance their crispiness.</p>
        <p className="blog-article-important"><strong>Important:</strong> Use only microwave-safe utensils and follow the heating instructions on the product packaging.</p>
        <h2>Step 4: Assemble and Enjoy</h2>
        <p>Now everything is ready!</p>
        <ol>
          <li>Carefully make a small opening in a puri.</li>
          <li>Add the prepared white peas.</li>
          <li>Pour in the pani prepared with the Pani Masala &amp; Mint Mix.</li>
          <li>Enjoy immediately for the best crunch and flavour.</li>
        </ol>
        <p>Repeat, share and enjoy your favourite pani puri moments with family and friends.</p>
      </div>
    </article>
  )
}

function HomeVsStreetArticle({ onBack }) {
  return (
    <article className="blog-article-page">
      <div className="blog-article-inner">
        <button className="blog-article-back" onClick={onBack}>← Back to all articles</button>
        <span className="blog-article-category">Food Stories · Delmins</span>
        <h1>Pani Puri at Home vs Street Vendors: Taste, Hygiene and Convenience</h1>
        <img className="blog-article-hero-image" src="https://www.delminsfood.com/assets/images/hero_pani_puri.webp" alt="Pani Puri at Home vs Street Vendors: Taste, Hygiene and Convenience" />
        <p>Pani puri is more than just a popular Indian street food. It is an experience filled with crispy puris, tangy and spicy pani, and flavourful fillings that make every bite memorable. Whether you call it pani puri, golgappa or puchka, this much-loved snack has a special place in Indian food culture.</p>
        <p>But what if you could enjoy this familiar street-food experience at home, without having to step out every time you crave it?</p>
        <p>Let's explore the differences between enjoying pani puri from street vendors and enjoying it at home.</p>
        <h2>1. The Taste of Traditional Street-Style Pani Puri</h2>
        <p>One of the biggest reasons people love pani puri is its distinctive combination of flavours and textures. The crispness of the puri, the tanginess of the water, the spice of the masala and the filling come together to create a unique experience.</p>
        <p>Street vendors often have their own signature recipes, which is why the taste can vary from one location to another. For many people, discovering a favourite pani puri vendor is part of the enjoyment.</p>
        <p>However, enjoying the same experience at home offers an opportunity to savour this favourite snack in a more familiar setting.</p>
        <h2>2. Hygiene: An Important Consideration</h2>
        <p>Street food is an essential part of India's culinary culture, and many vendors serve delicious food every day. However, hygiene practices can differ between vendors and locations.</p>
        <p>When choosing where to eat, consumers may consider how ingredients are stored, the cleanliness of utensils, the quality of the water used and how the food is handled.</p>
        <p>At home, you have greater control over your surroundings, the water you use and the way you serve your food. For families, this can make enjoying pani puri at home a convenient alternative.</p>
        <p>The goal is not to replace the joy of street food, but to make it easier to enjoy a favourite snack in a setting that suits you.</p>
        <h2>3. Convenience: Enjoy Pani Puri on Your Own Terms</h2>
        <p>Craving pani puri after a long day? Planning a family get-together? Or simply looking for something different to serve your guests?</p>
        <p>Going out for a quick snack is not always convenient. Preparing every ingredient from scratch at home can also take time.</p>
        <p>A ready-to-eat pani puri kit offers another option. With the key components conveniently packed together, you can enjoy pani puri at home without having to source and prepare every ingredient separately.</p>
        <p>It is also a practical option for small gatherings, weekend treats and those spontaneous moments when the craving strikes.</p>
        <h2>4. Meet the Delmins Pani Puri Kit</h2>
        <p>At Delmins, we believe that enjoying your favourite Indian snacks should be simple, convenient and enjoyable.</p>
        <p>The Delmins Pani Puri Kit brings the familiar pleasure of pani puri into your home, combining convenience with the flavours associated with this much-loved Indian snack.</p>
        <p>Designed for people who want to enjoy pani puri without the usual preparation from scratch, it offers an easy way to bring the experience to your dining table.</p>
        <p>Delmins is built around a simple idea: India's first preservative-free pani puri kit, so you can enjoy your favourite snack wherever you are.</p>
        <p>Whether it is a family evening, a get-together with friends or a personal craving, Delmins makes it easier to bring pani puri into the moment.</p>
        <h2>5. So, Which Is Better: Street Vendors or Pani Puri at Home?</h2>
        <p>There is no single answer. Street vendors offer the atmosphere, spontaneity and local flavours that make Indian street food special. Enjoying pani puri at home offers convenience, control over serving conditions and the freedom to enjoy it on your own schedule.</p>
        <p>The right choice depends on your mood, occasion and preferences.</p>
        <p>And when you want the convenience of enjoying pani puri at home, a ready-to-eat kit can be a welcome addition to your pantry.</p>
      </div>
    </article>
  )
}

function CraftStoryArticle({ onBack }) {
  return (
    <article className="blog-article-page">
      <div className="blog-article-inner">
        <button className="blog-article-back" onClick={onBack}>← Back to all articles</button>
        <span className="blog-article-category">The Craft · Delmins</span>
        <h1>Crafted with Tradition. Perfected with Care.</h1>
        <img className="blog-article-hero-image blog-article-hero-image--contain" src="/blog-crafted-with-tradition.jpg" alt="What Goes Into Our Pani Masala? — Delmins Pani Puri Kit ingredients" />
        <p className="blog-article-deck">From the selection of raw ingredients to the final pack, our craft is guided by four commitments: quality, trust, originality and safety.</p>
        <h2>Quality in Every Batch</h2>
        <p>From hand-selected whole spices to export-grade grains, each batch undergoes multi-tier quality testing. Every ingredient is chosen to help deliver the same authentic street-food experience in every kit.</p>
        <h2>Trust Through Clean Labels</h2>
        <p>We believe in honest ingredients and clear labels. The Delmins kit brings together pre-fried puris, mint and pani masala, and dried white peas, so you can see what goes into the snack you prepare at home.</p>
        <h2>Originality Rooted in Indian Street Recipes</h2>
        <p>Our pani puri is inspired by India's authentic street recipes. The goal is to bring together the familiar burst of tang, spice and crunch, with white peas as the traditional filling.</p>
        <h2>Safety in Every Pack</h2>
        <p>The kit components are vacuum-sealed in ISO and HACCP certified cleanrooms. The production process is designed to keep the product untouched by bare hands, with no added preservatives, artificial colour or artificial flavour.</p>
        <h2>What's Inside the Kit</h2>
        <ul>
          <li><strong>Pre-fried puris</strong> for the crisp, hollow shell</li>
          <li><strong>Mint and pani masala</strong> made with a blend of herbs and spices</li>
          <li><strong>Dried white peas</strong> for the UP-style filling</li>
        </ul>
        <p>These commitments help us bring the taste and spirit of Indian street food to your table, wherever you are.</p>
      </div>
    </article>
  )
}
