import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GsapSplitText from './GsapSplitText.jsx'

gsap.registerPlugin(ScrollTrigger)

const SPARKLES = [
  { id: 'sp1', symbol: '✦', className: 'story-cta-sparkle is-tl' },
  { id: 'sp2', symbol: '❖', className: 'story-cta-sparkle is-tr' },
  { id: 'sp3', symbol: '✦', className: 'story-cta-sparkle is-bl' },
  { id: 'sp4', symbol: '✦', className: 'story-cta-sparkle is-br' },
]

export default function StoryCtaBox({ onBackHome }) {
  const cardRef = useRef(null)
  const spotlightRef = useRef(null)
  const contentRef = useRef(null)
  const burstRef = useRef(null)
  const primaryBtnRef = useRef(null)
  const secondaryBtnRef = useRef(null)

  useLayoutEffect(() => {
    const card = cardRef.current
    if (!card) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const cleanupFns = []

    const ctx = gsap.context(() => {
      // Scroll entrance for card, heading words, copy, and buttons
      const words = card.querySelectorAll('.gsap-split-word-inner')
      const fades = card.querySelectorAll('[data-cta-fade]')
      const sparkles = card.querySelectorAll('.story-cta-sparkle')

      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      })

      introTl
        .from(card, {
          y: 34,
          scale: 0.96,
          opacity: 0,
          duration: 0.75,
        })
        .from(
          words,
          {
            yPercent: 112,
            opacity: 0,
            duration: 0.7,
            stagger: 0.055,
            ease: 'power4.out',
          },
          '-=0.45'
        )
        .from(
          fades,
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          },
          '-=0.4'
        )
        .from(
          sparkles,
          {
            scale: 0,
            rotation: -60,
            opacity: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: 'back.out(1.8)',
          },
          '-=0.5'
        )

      // Ambient floating drift on sparkles
      sparkles.forEach((sp, i) => {
        gsap.to(sp, {
          y: i % 2 === 0 ? -9 : 9,
          x: i < 2 ? 6 : -6,
          rotation: i % 2 === 0 ? 18 : -18,
          duration: 2.8 + i * 0.45,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })

      // Pointer-reactive spotlight, subtle 3D tilt, and inner parallax
      const spotX = gsap.quickTo(spotlightRef.current, 'x', { duration: 0.45, ease: 'power3.out' })
      const spotY = gsap.quickTo(spotlightRef.current, 'y', { duration: 0.45, ease: 'power3.out' })
      const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.55, ease: 'power3.out' })
      const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.55, ease: 'power3.out' })
      const innerX = gsap.quickTo(contentRef.current, 'x', { duration: 0.55, ease: 'power3.out' })
      const innerY = gsap.quickTo(contentRef.current, 'y', { duration: 0.55, ease: 'power3.out' })

      const handlePointerMove = (e) => {
        if (e.pointerType === 'touch') return
        const rect = card.getBoundingClientRect()
        const relX = e.clientX - rect.left
        const relY = e.clientY - rect.top
        const normX = relX / rect.width - 0.5
        const normY = relY / rect.height - 0.5

        spotX(relX)
        spotY(relY)
        rotX(-normY * 6)
        rotY(normX * 6)
        innerX(normX * 14)
        innerY(normY * 10)
      }

      const handlePointerEnter = (e) => {
        if (e.pointerType === 'touch') return
        gsap.to(spotlightRef.current, { opacity: 1, duration: 0.35, ease: 'power2.out' })
        gsap.to(sparkles, { scale: 1.25, duration: 0.35, stagger: 0.04, ease: 'back.out(2)' })
      }

      const handlePointerLeave = () => {
        gsap.to(spotlightRef.current, { opacity: 0, duration: 0.45, ease: 'power2.out' })
        gsap.to(sparkles, { scale: 1, duration: 0.4, ease: 'power2.out' })
        rotX(0)
        rotY(0)
        innerX(0)
        innerY(0)
      }

      const handleClick = (e) => {
        const ring = burstRef.current
        if (!ring) return
        const rect = card.getBoundingClientRect()
        const relX = e.clientX - rect.left
        const relY = e.clientY - rect.top

        gsap.killTweensOf(ring)
        gsap.set(ring, { x: relX, y: relY, scale: 0.2, opacity: 0.75 })
        gsap.to(ring, {
          scale: 2.6,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
        })
      }

      card.addEventListener('pointermove', handlePointerMove)
      card.addEventListener('pointerenter', handlePointerEnter)
      card.addEventListener('pointerleave', handlePointerLeave)
      card.addEventListener('click', handleClick)

      cleanupFns.push(() => {
        card.removeEventListener('pointermove', handlePointerMove)
        card.removeEventListener('pointerenter', handlePointerEnter)
        card.removeEventListener('pointerleave', handlePointerLeave)
        card.removeEventListener('click', handleClick)
      })

      // Magnetic hover effect on both CTA buttons
      const setupMagnetic = (btn) => {
        if (!btn) return
        const bx = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' })
        const by = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' })
        const arrow = btn.querySelector('.arrow')

        const onMove = (e) => {
          if (e.pointerType === 'touch') return
          const r = btn.getBoundingClientRect()
          const dx = e.clientX - (r.left + r.width / 2)
          const dy = e.clientY - (r.top + r.height / 2)
          bx(dx * 0.24)
          by(dy * 0.28)
        }

        const onEnter = () => {
          if (arrow) {
            gsap.to(arrow, { x: 6, duration: 0.28, ease: 'power2.out' })
          }
        }

        const onLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)' })
          if (arrow) {
            gsap.to(arrow, { x: 0, duration: 0.35, ease: 'power2.out' })
          }
        }

        btn.addEventListener('pointermove', onMove)
        btn.addEventListener('pointerenter', onEnter)
        btn.addEventListener('pointerleave', onLeave)

        cleanupFns.push(() => {
          btn.removeEventListener('pointermove', onMove)
          btn.removeEventListener('pointerenter', onEnter)
          btn.removeEventListener('pointerleave', onLeave)
        })
      }

      setupMagnetic(primaryBtnRef.current)
      setupMagnetic(secondaryBtnRef.current)
    }, card)

    return () => {
      cleanupFns.forEach((fn) => fn())
      ctx.revert()
    }
  }, [])

  return (
    <section className="container story-cta-perspective">
      <div className="story-cta-box story-cta-interactive" ref={cardRef}>
        <div className="story-cta-spotlight" ref={spotlightRef} aria-hidden="true" />
        <div className="story-cta-burst" ref={burstRef} aria-hidden="true" />

        {SPARKLES.map((s) => (
          <span className={s.className} key={s.id} aria-hidden="true">
            {s.symbol}
          </span>
        ))}

        <div className="story-cta-inner" ref={contentRef}>
          <h2>
            <GsapSplitText text="Ready to taste the legacy?" type="words" />
          </h2>
          <p data-cta-fade>
            Order a Delmins pack on Blinkit or reach out for international export partnerships.
          </p>
          <div className="story-cta-buttons" data-cta-fade>
            <a
              ref={primaryBtnRef}
              className="btn btn-saffron story-cta-mag-btn"
              href="https://blinkit.com/s/?q=delmins"
              target="_blank"
              rel="noreferrer"
            >
              Order on Blinkit <span className="arrow" aria-hidden="true">→</span>
            </a>
            <button
              ref={secondaryBtnRef}
              className="btn btn-dark story-cta-mag-btn"
              onClick={onBackHome}
            >
              Back to Explore Home
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
