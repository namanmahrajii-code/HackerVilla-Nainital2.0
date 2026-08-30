import React, { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function DisplayAwakening() {
  const sectionRef = useRef(null)
  const pinWrapperRef = useRef(null)
  const laptopWrapRef = useRef(null)
  const laptopImgRef = useRef(null)
  const glowRef = useRef(null)
  const loaderBarRef = useRef(null)
  const loaderTextRef = useRef(null)
  const phase1TextRef = useRef(null)
  const phase2TextRef = useRef(null)
  const phase3TextRef = useRef(null)
  const statusBadgeRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current
      const laptopWrap = laptopWrapRef.current
      const laptopImg = laptopImgRef.current
      const glow = glowRef.current
      const loaderBar = loaderBarRef.current
      const loaderText = loaderTextRef.current
      const phase1 = phase1TextRef.current
      const phase2 = phase2TextRef.current
      const phase3 = phase3TextRef.current
      const statusBadge = statusBadgeRef.current

      if (!section || !laptopWrap) return

      // Initial hardware styles
      gsap.set(laptopWrap, {
        scale: 0.72,
        rotation: 6,
        yPercent: 25,
        xPercent: 12,
        opacity: 0.15,
        transformOrigin: 'center center',
        force3D: true,
      })

      gsap.set(glow, {
        opacity: 0,
        scale: 0.8,
        force3D: true,
      })

      gsap.set([phase1, phase2, phase3, statusBadge], {
        opacity: 0,
        y: 30,
        force3D: true,
      })

      // Master Scroll-Driven Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: pinWrapperRef.current,
          start: 'top top',
          end: '+=350%',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })

      // Timeline Progress Sequences (0.0 to 1.0)
      
      // PHASE 0 -> 1: Hardware awakening & Entry (progress 0.0 - 0.25)
      tl.to(loaderBar, { width: '100%', duration: 0.25, ease: 'none' }, 0)
      tl.to(
        loaderText,
        {
          opacity: 0,
          y: -10,
          duration: 0.1,
          ease: 'power1.out',
        },
        0.2
      )

      tl.to(
        phase1,
        {
          opacity: 1,
          y: 0,
          duration: 0.15,
          ease: 'power2.out',
        },
        0.05
      )
      tl.to(
        phase1,
        {
          opacity: 0,
          y: -20,
          duration: 0.12,
          ease: 'power2.in',
        },
        0.26
      )

      tl.to(
        laptopWrap,
        {
          opacity: 1,
          scale: 0.88,
          rotation: 2.5,
          xPercent: 3,
          yPercent: 8,
          duration: 0.25,
          ease: 'power1.out',
        },
        0
      )

      // PHASE 2: Centering & Liquid Retina Screen Awakening (progress 0.25 - 0.50)
      tl.to(
        phase2,
        {
          opacity: 1,
          y: 0,
          duration: 0.15,
          ease: 'power2.out',
        },
        0.30
      )
      tl.to(
        phase2,
        {
          opacity: 0,
          y: -20,
          duration: 0.12,
          ease: 'power2.in',
        },
        0.52
      )

      tl.to(
        laptopWrap,
        {
          scale: 1.02,
          rotation: 0,
          xPercent: 0,
          yPercent: 0,
          duration: 0.25,
          ease: 'power1.inOut',
        },
        0.25
      )

      tl.to(
        glow,
        {
          opacity: 0.65,
          scale: 1.1,
          duration: 0.25,
          ease: 'power1.out',
        },
        0.28
      )

      // PHASE 3 & 4: Poster Dominance & Online Spec Callout (progress 0.50 - 0.75)
      tl.to(
        phase3,
        {
          opacity: 1,
          y: 0,
          duration: 0.15,
          ease: 'power2.out',
        },
        0.55
      )
      tl.to(
        phase3,
        {
          opacity: 0,
          y: -20,
          duration: 0.12,
          ease: 'power2.in',
        },
        0.76
      )

      tl.to(
        statusBadge,
        {
          opacity: 1,
          y: 0,
          duration: 0.12,
          ease: 'power2.out',
        },
        0.50
      )
      tl.to(
        statusBadge,
        {
          opacity: 0,
          y: -15,
          duration: 0.1,
          ease: 'power2.in',
        },
        0.75
      )

      tl.to(
        laptopWrap,
        {
          scale: 1.15,
          yPercent: -2,
          duration: 0.25,
          ease: 'none',
        },
        0.50
      )

      tl.to(
        glow,
        {
          opacity: 0.9,
          scale: 1.25,
          duration: 0.25,
          ease: 'none',
        },
        0.50
      )

      // PHASE 5: Transition upward into Matrix Immersion (progress 0.75 - 1.0)
      tl.to(
        laptopWrap,
        {
          scale: 1.28,
          yPercent: -35,
          opacity: 0.2,
          duration: 0.25,
          ease: 'power2.in',
        },
        0.75
      )

      tl.to(
        glow,
        {
          opacity: 0,
          scale: 1.4,
          duration: 0.2,
          ease: 'power2.in',
        },
        0.78
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="macbook-stage"
      className="relative w-full bg-[#080808] z-20"
      style={{ height: '420vh' }}
    >
      {/* Pinned Viewport Container */}
      <div
        ref={pinWrapperRef}
        className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center pointer-events-none bg-[#080808]"
      >
        {/* Subtle Ambient Red Glow Behind Laptop */}
        <div
          ref={glowRef}
          className="absolute w-[600px] sm:w-[850px] h-[450px] sm:h-[650px] rounded-full bg-radial from-[#A51D1D]/30 via-[#C52B2B]/10 to-transparent blur-3xl pointer-events-none -z-10"
        />

        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F1EEE7_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        {/* Central Boot / Hardware Loader Box (Initial State) */}
        <div className="absolute top-16 md:top-24 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
          <div ref={loaderTextRef} className="font-mono text-[11px] sm:text-xs tracking-widest text-[#B5B1A8] flex items-center gap-2 mb-2">
            <span className="text-[#C52B2B]">[</span>
            <span>BOOTING M3 HARDWARE & POSTER CANVAS</span>
            <span className="text-[#C52B2B]">]</span>
          </div>
          <div className="w-48 sm:w-64 h-[2px] bg-[#222222] overflow-hidden rounded-full">
            <div ref={loaderBarRef} className="h-full w-0 bg-[#C52B2B]" />
          </div>
        </div>

        {/* Real-time Status Badge (Phase 4) */}
        <div
          ref={statusBadgeRef}
          className="absolute bottom-12 right-6 md:right-16 z-30 bg-[#080808]/90 border border-[rgba(241,238,231,0.15)] px-4 py-2.5 backdrop-blur-md font-mono text-xs shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
            <span className="text-[#F1EEE7] font-bold">DISPLAY STATUS: ONLINE</span>
          </div>
          <div className="text-[10px] text-[#B5B1A8] tracking-widest">
            LIQUID RETINA XDR // CANVAS: <span className="text-[#C52B2B] font-bold">100%</span>
          </div>
        </div>

        {/* THE HERO LAPTOP CUTOUT WITH POSTER */}
        <div
          ref={laptopWrapRef}
          className="relative z-10 w-[92vw] sm:w-[84vw] md:w-[72vw] max-w-[860px] flex items-center justify-center select-none"
          style={{ willChange: 'transform, opacity' }}
        >
          <img
            ref={laptopImgRef}
            src="/assets/laptop_cutout.png"
            onError={(e) => {
              // Fallback to raw uploaded laptop image if needed
              e.currentTarget.src = '/assets/laptop_raw.jpg'
            }}
            alt="Hacker Villa Official Laptop Cutout with Screen Poster"
            className="w-full h-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] max-h-[85vh]"
            style={{ willChange: 'transform' }}
          />
        </div>

        {/* Editorial Text Overlays During Scroll Stages */}
        <div className="absolute inset-0 pointer-events-none z-20 flex items-center px-6 md:px-16">
          {/* Phase 1 Text (Left Aligned) */}
          <div
            ref={phase1TextRef}
            className="absolute left-6 md:left-16 max-w-md bg-[#080808]/70 backdrop-blur-sm p-4 border-l-2 border-[#C52B2B]"
          >
            <div className="font-mono text-xs tracking-[0.2em] text-[#C52B2B] mb-2 font-bold">
              01 / ARCHITECTURE
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] text-[#F1EEE7] uppercase mb-3">
              A PLACE<br />TO BUILD.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed">
              No corporate vanity. Pure silicon, cold air, and relentless code execution.
            </p>
          </div>

          {/* Phase 2 Text (Right Aligned) */}
          <div
            ref={phase2TextRef}
            className="absolute right-6 md:right-16 text-left md:text-right max-w-md bg-[#080808]/70 backdrop-blur-sm p-4 border-l-2 md:border-l-0 md:border-r-2 border-[#C52B2B]"
          >
            <div className="font-mono text-xs tracking-[0.2em] text-[#C52B2B] mb-2 font-bold">
              02 / DISPLAY AWAKENING
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] text-[#F1EEE7] uppercase mb-3">
              THE POSTER<br />
              <span className="text-[#C52B2B]">COMES ALIVE.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed">
              Conforming to the physical Liquid Retina XDR display plane.
            </p>
          </div>

          {/* Phase 3 Text (Centered) */}
          <div
            ref={phase3TextRef}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 text-center max-w-lg bg-[#080808]/80 backdrop-blur-md p-5 border border-[rgba(241,238,231,0.15)] shadow-2xl"
          >
            <div className="font-mono text-xs tracking-[0.2em] text-[#C52B2B] mb-2 font-bold">
              03 / IMMERSION
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] text-[#F1EEE7] uppercase mb-3">
              ENTERING<br />
              <span className="text-[#A51D1D]">THE MATRIX.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed">
              Scroll further to dissolve the hardware into the reality of Nainital.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
