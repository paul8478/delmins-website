import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useGsapTextAnimations(scopeRef, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Hero / above-the-fold entrance timeline
      const heroEyebrow = scopeRef.current.querySelectorAll('[data-gsap-hero-eyebrow]')
      const heroChars = scopeRef.current.querySelectorAll('.gsap-hero-char')
      const heroCharsSub = scopeRef.current.querySelectorAll('.gsap-hero-char-sub')
      const heroWords = scopeRef.current.querySelectorAll('[data-gsap-hero] .gsap-split-word-inner')
      const heroDivider = scopeRef.current.querySelectorAll('[data-gsap-hero-divider]')
      const heroFade = scopeRef.current.querySelectorAll('[data-gsap-hero-fade]')

      if (
        heroEyebrow.length ||
        heroChars.length ||
        heroCharsSub.length ||
        heroWords.length ||
        heroDivider.length ||
        heroFade.length
      ) {
        const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } })

        if (heroEyebrow.length) {
          heroTl.from(heroEyebrow, {
            opacity: 0,
            x: -20,
            duration: 0.65,
          })
        }

        if (heroChars.length) {
          heroTl.from(
            heroChars,
            {
              yPercent: 115,
              opacity: 0,
              duration: 0.8,
              stagger: 0.045,
            },
            heroEyebrow.length ? '-=0.35' : 0
          )
        }

        if (heroCharsSub.length) {
          heroTl.from(
            heroCharsSub,
            {
              yPercent: 115,
              opacity: 0,
              duration: 0.72,
              stagger: 0.035,
            },
            '-=0.55'
          )
        }

        if (heroWords.length) {
          heroTl.from(
            heroWords,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.78,
              stagger: 0.045,
            },
            heroEyebrow.length ? '-=0.35' : 0
          )
        }

        if (heroDivider.length) {
          heroTl.from(
            heroDivider,
            {
              scaleX: 0,
              opacity: 0,
              transformOrigin: 'left center',
              duration: 0.6,
              ease: 'power3.out',
            },
            '-=0.45'
          )
        }

        if (heroFade.length) {
          heroTl.from(
            heroFade,
            {
              y: 24,
              opacity: 0,
              duration: 0.75,
              stagger: 0.12,
              ease: 'power3.out',
            },
            '-=0.4'
          )
        }
      }

      // Scroll-triggered text reveals for sections
      const sections = gsap.utils.toArray('[data-gsap-section]')
      sections.forEach((section) => {
        const eyebrow = section.querySelectorAll('[data-gsap-eyebrow]')
        const words = section.querySelectorAll('.gsap-split-word-inner')
        const lines = section.querySelectorAll('[data-gsap-line]')
        const fades = section.querySelectorAll('[data-gsap-fade]')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })

        if (eyebrow.length) {
          tl.from(eyebrow, {
            y: 16,
            opacity: 0,
            duration: 0.55,
          })
        }

        if (words.length) {
          tl.from(
            words,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.72,
              stagger: 0.04,
              ease: 'power4.out',
            },
            eyebrow.length ? '-=0.35' : 0
          )
        }

        if (lines.length) {
          tl.from(
            lines,
            {
              scaleX: 0,
              opacity: 0,
              transformOrigin: 'left center',
              duration: 0.55,
            },
            '-=0.4'
          )
        }

        if (fades.length) {
          tl.from(
            fades,
            {
              y: 22,
              opacity: 0,
              duration: 0.7,
              stagger: 0.1,
            },
            '-=0.35'
          )
        }
      })
    }, scopeRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
