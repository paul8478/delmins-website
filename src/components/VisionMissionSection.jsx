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

export default function VisionMissionSection() {
  const sectionRef = useRef(null)
  const [activeCommit, setActiveCommit] = useState(null)

  useLayoutEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const cleanupFns = []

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

      // 2. Archival Curtain Unmask (clip-path reveal) on Vision & Mission panels
      const panels = el.querySelectorAll('.vm2-panel')
      if (panels.length) {
        gsap.fromTo(
          panels,
          { clipPath: 'inset(0% 0% 100% 0% round 24px)', opacity: 0.92 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            duration: 0.95,
            stagger: 0.16,
            ease: 'power4.inOut',
            clearProps: 'clipPath,opacity',
            scrollTrigger: { trigger: '.vm2-dual-grid', start: 'top 86%', once: true },
          }
        )

        // Subtle counter-scroll scrub on oversized 01 / 02 watermark numerals
        el.querySelectorAll('.vm2-panel-num').forEach((num, idx) => {
          gsap.fromTo(
            num,
            { y: idx === 0 ? -18 : 18 },
            {
              y: idx === 0 ? 22 : -22,
              ease: 'none',
              scrollTrigger: {
                trigger: '.vm2-dual-grid',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          )
        })

        // Diagonal sheen sweep + top gold ink-line on hover
        panels.forEach((panel) => {
          const sheen = panel.querySelector('.vm2-panel-sheen')
          const ink = panel.querySelector('.vm2-panel-ink')

          const onEnter = (e) => {
            if (e.pointerType === 'touch') return
            if (ink) gsap.to(ink, { scaleX: 1, duration: 0.55, ease: 'power3.out' })
            if (sheen) {
              gsap.fromTo(
                sheen,
                { xPercent: -140, opacity: 1 },
                { xPercent: 180, opacity: 0, duration: 0.9, ease: 'power2.inOut' }
              )
            }
          }

          const onLeave = () => {
            if (ink) gsap.to(ink, { scaleX: 0, duration: 0.4, ease: 'power2.inOut' })
          }

          panel.addEventListener('pointerenter', onEnter)
          panel.addEventListener('pointerleave', onLeave)
          cleanupFns.push(() => {
            panel.removeEventListener('pointerenter', onEnter)
            panel.removeEventListener('pointerleave', onLeave)
          })
        })
      }

      // 3. Five Commitments horizontal shutter-curtain entrance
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

    return () => {
      cleanupFns.forEach((fn) => fn())
      ctx.revert()
    }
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

      {/* Row 1: Balanced Equal-Height Editorial Panels */}
      <div className="vm2-dual-grid">
        {/* Vision Panel */}
        <article className="vm2-panel vm2-panel--vision">
          <div className="vm2-panel-ink" aria-hidden="true" />
          <div className="vm2-panel-sheen" aria-hidden="true" />
          <span className="vm2-panel-num" aria-hidden="true">01</span>

          <div className="vm2-panel-top">
            <span className="vm2-panel-kicker">The Guiding North Star</span>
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
        </article>

        {/* Mission Panel */}
        <article className="vm2-panel vm2-panel--mission">
          <div className="vm2-panel-ink" aria-hidden="true" />
          <div className="vm2-panel-sheen" aria-hidden="true" />
          <span className="vm2-panel-num" aria-hidden="true">02</span>

          <div className="vm2-panel-top">
            <span className="vm2-panel-kicker">Our Sacred Pledge</span>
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
        </article>
      </div>

      {/* Row 2: Five Guiding Commitments (Interactive Spotlight Fan) */}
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
