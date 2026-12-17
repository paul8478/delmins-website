import { motion } from 'framer-motion'
import { reveal } from '../components/ease.js'
import HandCheers from '../components/HandCheers.jsx'
import Craft from '../components/Craft.jsx'

export const ARTICLES = [
  {
    id: 'delmins-prep-guide',
    category: 'How-to Guide',
    categoryHi: '',
    readTime: '10 min prep',
    date: 'OCT 28, 2024',
    title: 'How to Prepare the Delmins Pani Puri Kit: Step-by-Step Guide',
    subtitle: 'Make your pani, rehydrate the white peas and enjoy crispy puris at home in about 10 minutes. Here is exactly how.',
    image: '/panipuribox.png',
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
    image: '/panipurikit.png',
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
]

export default function BlogPage() {
  return (
    <article className="blog-page">
      <section className="blog-hero container">
        <div className="blog-hero-header">
          <motion.h1 className="blog-title" {...reveal}>
            The Delmins Chronicles
          </motion.h1>
        </div>
      </section>
      <Craft showTrain={false} />
      <HandCheers />
    </article>
  )
}
