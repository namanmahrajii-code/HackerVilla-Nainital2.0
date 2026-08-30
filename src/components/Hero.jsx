import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between px-4 sm:px-8 md:px-12 pt-24 sm:pt-28 pb-8 sm:pb-10 bg-[#080808] border-b border-[rgba(241,238,231,0.12)] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[700px] rounded-full bg-[#A51D1D]/10 blur-[120px] sm:blur-[150px] pointer-events-none -z-0" />

      {/* Top Metadata Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 font-mono text-[11px] sm:text-xs tracking-widest text-[#B5B1A8] border-b border-[rgba(241,238,231,0.08)] pb-3 sm:pb-4 z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C52B2B] shadow-[0_0_8px_#C52B2B] animate-pulse" />
          <ScrambleLabel text="EST. 2026 // EDITION 01" className="font-semibold" />
        </div>
        <div className="text-[10px] sm:text-xs text-[#858585] font-mono">
          29.3919° N, 79.4542° E &mdash; ELEV. 2,084M &bull; NAINITAL
        </div>
      </div>

      {/* Main Center Editorial Content */}
      <div className="relative my-auto flex flex-col items-center text-center py-8 sm:py-12 select-none z-10">
        {/* Devanagari Background Watermark with subtle floating mist animation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[clamp(2rem,8vw,7rem)] text-[#F1EEE7]/[0.04] tracking-[0.2em] pointer-events-none whitespace-nowrap z-0 animate-mist">
          विला · नैनीताल
        </div>

        {/* Kicker */}
        <div className="relative z-10 font-mono text-[11px] sm:text-xs md:text-sm tracking-[0.25em] sm:tracking-[0.3em] text-[#B5B1A8] mb-3 sm:mb-4 uppercase">
          <ScrambleLabel text="VYRONEX × REWIRE AI PRESENT" />
        </div>

        {/* Huge Animated Title */}
        <div className="relative z-10">
          <AnimatedHeading
            as="h1"
            className="font-display text-[clamp(3.4rem,13.5vw,16rem)] leading-[0.85] tracking-[-0.02em] uppercase flex flex-col items-center"
          >
            HACKER
          </AnimatedHeading>
          <h1 className="font-display text-[clamp(3.4rem,13.5vw,16rem)] leading-[0.85] tracking-[-0.02em] uppercase text-[#A51D1D] drop-shadow-[0_0_50px_rgba(165,29,29,0.4)] animate-text-glow">
            VILLA
          </h1>
        </div>

        {/* Tagline with interactive hover items */}
        <FadeInOnScroll delay={0.2} className="relative z-10 mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 font-mono text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.25em] text-[#F1EEE7]">
          <span className="hover:text-[#C52B2B] transition-colors cursor-default">CODE</span>
          <span className="text-[#C52B2B]">&bull;</span>
          <span className="hover:text-[#C52B2B] transition-colors cursor-default">COLLABORATE</span>
          <span className="text-[#C52B2B]">&bull;</span>
          <span className="hover:text-[#C52B2B] transition-colors cursor-default">CREATE</span>
        </FadeInOnScroll>

        {/* 24 HRS OVERNIGHT HACKATHON Center Tagline Badge */}
        <FadeInOnScroll delay={0.25} className="relative z-10 mt-5 sm:mt-6">
          <div className="inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 bg-[#101010]/90 border border-[#C52B2B]/50 backdrop-blur-md rounded-[2px] shadow-[0_0_25px_rgba(197,43,43,0.25)] hover:border-[#C52B2B] transition-all group">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C52B2B] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C52B2B]" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#F1EEE7] uppercase group-hover:text-white transition-colors">
              24 HRS OVERNIGHT HACKATHON
            </span>
            <span className="text-[#C52B2B] font-mono text-xs font-bold hidden sm:inline">&bull;</span>
            <span className="font-mono text-[11px] tracking-widest text-[#B5B1A8] uppercase hidden sm:inline">
              NAINITAL HIMALAYAS
            </span>
          </div>
        </FadeInOnScroll>
      </div>

      {/* Bottom Bar: Manifesto & Scroll Cue */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-6 border-t border-[rgba(241,238,231,0.12)] z-10">
        <div className="max-w-md">
          <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed">
            A high-altitude hacker residency for visionary engineers, designers, and rogue problem-solvers locked inside a misty Himalayan villa.
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2 font-mono text-[11px] tracking-widest text-[#B5B1A8]">
          <div className="flex items-center gap-2">
            <span>SCROLL TO AWAKEN</span>
          </div>
          <div className="w-32 h-[2px] bg-[#222222] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-10 h-full bg-[#C52B2B] animate-scroll-thumb" />
          </div>
        </div>
      </div>
    </section>
  )
}
