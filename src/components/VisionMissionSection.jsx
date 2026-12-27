import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GsapSplitText from './GsapSplitText.jsx'
import './VisionMissionSection.css'

gsap.registerPlugin(ScrollTrigger)

const VISION_PILLARS = [
  {
    title: 'Authentic Heritage',
    desc: 'Reviving timeless street recipes with reverence and pride.',
  },
  {
    title: 'Honest Purity',
    desc: '100% natural, clean labels with zero artificial preservatives.',
  },
  {
    title: 'Global Distinction',
    desc: 'Export-grade ISO & HACCP certified manufacturing protocols.',
  },
]

const COMMITMENTS = [
  {
    num: '01',
    title: 'Natural Ingredients',
    desc: 'Creating products aligned with our commitment to natural food, without preservatives or added chemicals.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Consistent Quality',
    desc: 'Maintaining disciplined manufacturing practices and uncompromising attention to detail.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Thoughtful Innovation',
    desc: 'Developing products inspired by the authentic street tastes and dining experiences people cherish.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a6 6 0 0 0-3 11.2V17a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2.8A6 6 0 0 0 12 3Z" />
        <path d="M9 21h6" />
        <path d="M10 18v3" />
        <path d="M14 18v3" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Consumer Trust',
    desc: 'Being responsible in our choices, honest in our labeling, and transparent in our communication.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Sustainable Growth',
    desc: 'Expanding our product range thoughtfully while preserving the timeless values on which Delmins was founded.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
]

function CompassRose() {
  return (
    <svg className="vm2-compass" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
      <circle cx="60" cy="60" r="40" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
      <path d="M60 6 L68 52 L114 60 L68 68 L60 114 L52 68 L6 60 L52 52 Z" fill="currentColor" opacity="0.16" />
      <path d="M60 10 L65 55 L60 60 Z M60 110 L55 65 L60 60 Z M110 60 L65 65 L60 60 Z M10 60 L55 55 L60 60 Z" fill="currentColor" opacity="0.4" />
      <path d="M24 24 L56 56 M96 24 L64 56 M96 96 L64 64 M24 96 L56 64" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
      <circle cx="60" cy="60" r="5" fill="currentColor" opacity="0.5" />
    </svg>
  )
}

function ScrollRoller({ position }) {
  return (
    <div className={`vm2-scroll-rod vm2-scroll-rod--${position}`} aria-hidden="true">
      <span className="vm2-rod-cap vm2-rod-cap--left" />
      <span className="vm2-rod-wood" />
      <span className="vm2-rod-cap vm2-rod-cap--right" />
    </div>
  )
}

export default function VisionMissionSection() {
  const sectionRef = useRef(null)
  const [activeCommit, setActiveCommit] = useState(null)

  useLayoutEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // 1. Header reveal
      const header = el.querySelector('.vm2-header')
      if (header) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: header, start: 'top 86%', once: true },
          defaults: { ease: 'power3.out' },
        })
        tl.from(header.querySelector('.vm2-eyebrow'), { y: 14, opacity: 0, duration: 0.5 })
          .from(
            header.querySelectorAll('.gsap-split-word-inner'),
            { yPercent: 112, opacity: 0, duration: 0.72, stagger: 0.05, ease: 'power4.out' },
            '-=0.3'
          )
          .from(header.querySelector('.vm2-subtitle'), { y: 16, opacity: 0, duration: 0.6 }, '-=0.35')
      }

      // 2. Pirate Scroll Unroll Animation
      const scrolls = el.querySelectorAll('.vm2-scroll')
      scrolls.forEach((scroll, i) => {
        const sheet = scroll.querySelector('.vm2-scroll-sheet')
        const bottomRod = scroll.querySelector('.vm2-scroll-rod--bottom')
        const seal = scroll.querySelector('.vm2-wax-seal')
        const compass = scroll.querySelector('.vm2-compass')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.vm2-dual-grid',
            start: 'top 82%',
            once: true,
          },
          delay: i * 0.18,
          defaults: { ease: 'power3.inOut' },
        })

        // Parchment unrolls downward from top rod
        if (sheet) {
          tl.fromTo(
            sheet,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              clearProps: 'clipPath',
            }
          )
        }

        // Bottom wooden rod rolls down in sync with the unrolling sheet
        if (bottomRod && sheet) {
          tl.fromTo(
            bottomRod,
            { y: () => -sheet.offsetHeight + 4 },
            { y: 0, duration: 1.05, clearProps: 'transform' },
            0
          )
        }

        // Wax seal stamps down at the end
        if (seal) {
          tl.fromTo(
            seal,
            { scale: 1.9, opacity: 0, rotation: -35 },
            { scale: 1, opacity: 1, rotation: -12, duration: 0.45, ease: 'back.out(2)' },
            '-=0.18'
          )
        }

        // Subtle continuous drift on compass rose
        if (compass) {
          gsap.to(compass, {
            rotation: i === 0 ? 360 : -360,
            duration: 110,
            repeat: -1,
            ease: 'none',
          })
        }
      })

      // 3. Five Commitments shutter-curtain entrance
      const commitCards = el.querySelectorAll('.vm2-commit-card')
      if (commitCards.length) {
        gsap.fromTo(
          commitCards,
          { clipPath: 'inset(100% 0% 0% 0% round 18px)', opacity: 0.85 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 18px)',
            opacity: 1,
            duration: 0.78,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: { trigger: '.vm2-commitments', start: 'top 86%', once: true },
          }
        )
      }
    }, el)

    return () => ctx.revert()
  }, [])

  // Subtle hover feedback on the 5 Commitment cards (fixed equal width)
  useLayoutEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.vm2-commit-card')
      cards.forEach((card, idx) => {
        const isActive = activeCommit === idx
        const bar = card.querySelector('.vm2-commit-topbar')
        const icon = card.querySelector('.vm2-commit-icon')

        if (bar) {
          gsap.to(bar, {
            scaleX: isActive ? 1 : 0,
            duration: isActive ? 0.42 : 0.25,
            ease: 'power3.out',
            overwrite: 'auto',
          })
        }

        if (icon && isActive) {
          gsap.fromTo(
            icon,
            { rotationY: 0 },
            { rotationY: 360, duration: 0.65, ease: 'power2.out', overwrite: 'auto' }
          )
        }
      })
    }, el)

    return () => ctx.revert()
  }, [activeCommit])

  return (
    <section className="vm2-section container" ref={sectionRef} aria-labelledby="vm2-title">
      {/* Header */}
      <header className="vm2-header">
        <div className="vm2-eyebrow">
          <span className="vm2-eyebrow-rule" aria-hidden="true" />
          <span>WHAT DRIVES US</span>
          <span className="vm2-eyebrow-rule" aria-hidden="true" />
        </div>
        <h2 className="vm2-title" id="vm2-title">
          <GsapSplitText text="Our Vision & Mission" type="words" />
        </h2>
        <p className="vm2-subtitle">
          The enduring principles and sacred commitments that guide every recipe, batch, and promise we craft.
        </p>
      </header>

      {/* Row 1: Pirate Parchment Scroll Cards */}
      <div className="vm2-dual-grid">
        {/* Scroll 1: Our Vision */}
        <article className="vm2-scroll vm2-scroll--vision">
          <ScrollRoller position="top" />

          <div className="vm2-scroll-sheet">
            <div className="vm2-scroll-map-border" aria-hidden="true" />
            <CompassRose />

            <div className="vm2-panel-top">
              <span className="vm2-panel-kicker">✦ The Guiding North Star</span>
              <h3 className="vm2-panel-title">Our Vision</h3>
            </div>

            <div className="vm2-panel-rule" aria-hidden="true" />

            <blockquote className="vm2-panel-quote">
              “To build Delmins into a trusted and respected name in Indian households, known for quality, natural ingredients, and thoughtful food innovation.”
            </blockquote>

            <p className="vm2-panel-body">
              We aspire to create a lasting food business that brings together the richness of Indian food traditions and the needs of modern consumers, growing across products and markets while remaining true to our founding values.
            </p>

            <div className="vm2-pillars">
              {VISION_PILLARS.map((pillar) => (
                <div className="vm2-pillar" key={pillar.title}>
                  <span className="vm2-pillar-dot" aria-hidden="true" />
                  <div>
                    <strong className="vm2-pillar-title">{pillar.title}</strong>
                    <p className="vm2-pillar-desc">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="vm2-wax-seal" aria-hidden="true">
              <span>V</span>
            </div>
          </div>

          <ScrollRoller position="bottom" />
        </article>

        {/* Scroll 2: Our Mission */}
        <article className="vm2-scroll vm2-scroll--mission">
          <ScrollRoller position="top" />

          <div className="vm2-scroll-sheet">
            <div className="vm2-scroll-map-border" aria-hidden="true" />
            <CompassRose />

            <div className="vm2-panel-top">
              <span className="vm2-panel-kicker">✦ Our Sacred Pledge</span>
              <h3 className="vm2-panel-title">Our Mission</h3>
            </div>

            <div className="vm2-panel-rule" aria-hidden="true" />

            <blockquote className="vm2-panel-quote">
              “To make everyday food experiences more enjoyable and convenient through thoughtfully developed products and an unwavering commitment to quality.”
            </blockquote>

            <p className="vm2-panel-body">
              Every decision we make—from sourcing whole ingredients to moisture-sealed packing—serves a single promise: honest Indian food that families can trust without reading past the first line of the label.
            </p>

            <div className="vm2-pledge-note">
              <span className="vm2-pledge-label">Our Promise</span>
              <p className="vm2-pledge-text">
                “We believe a trusted food company is built not only on what it promises, but on how consistently it delivers.”
              </p>
            </div>

            <div className="vm2-wax-seal" aria-hidden="true">
              <span>M</span>
            </div>
          </div>

          <ScrollRoller position="bottom" />
        </article>
      </div>

      {/* Row 2: Five Guiding Commitments */}
      <div className="vm2-commitments">
        <div className="vm2-commitments-head">
          <span className="vm2-commitments-kicker">✦ Our Five Guiding Commitments ✦</span>
        </div>

        <div
          className="vm2-commitments-grid"
          onPointerLeave={() => setActiveCommit(null)}
        >
          {COMMITMENTS.map((item, idx) => (
            <div
              className={`vm2-commit-card${activeCommit === idx ? ' is-active' : ''}`}
              key={item.num}
              tabIndex={0}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') setActiveCommit(idx)
              }}
              onFocus={() => setActiveCommit(idx)}
              onBlur={() => setActiveCommit(null)}
              onClick={() => setActiveCommit(activeCommit === idx ? null : idx)}
            >
              <div className="vm2-commit-topbar" aria-hidden="true" />
              <div className="vm2-commit-top">
                <div className="vm2-commit-icon" aria-hidden="true">{item.icon}</div>
                <span className="vm2-commit-num">{item.num}</span>
              </div>
              <h4 className="vm2-commit-title">{item.title}</h4>
              <p className="vm2-commit-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
