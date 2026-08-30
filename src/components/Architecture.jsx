import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function Architecture() {
  return (
    <section className="relative w-full py-28 px-6 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)]">
      <div className="editorial-container">
        {/* Section Label Header */}
        <div className="section-label-row">
          <span className="text-[#C52B2B] font-bold font-mono">01</span>
          <ScrambleLabel
            text="ARCHITECTURE // STRUCTURE PROTOCOL"
            className="font-mono text-xs uppercase tracking-widest text-[#B5B1A8]"
          />
          <div className="flex-1 h-[1px] bg-[rgba(241,238,231,0.12)]" />
          <span className="text-[11px] font-mono text-[#858585] tracking-wider hidden sm:inline">
            SANCTUARY OF LOGIC &bull; NAINITAL
          </span>
        </div>

        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Typography & Technical Manifesto */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="font-mono text-xs text-[#C52B2B] tracking-[0.25em] mb-4 uppercase">
              SANCTUARY OF LOGIC
            </div>
            
            <AnimatedHeading
              as="h2"
              className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-[#F1EEE7] mb-8"
            >
              A PLACE TO BUILD.
            </AnimatedHeading>

            <FadeInOnScroll delay={0.1}>
              <p className="font-sans text-base sm:text-lg text-[#F1EEE7] font-normal leading-relaxed mb-6">
                No corporate vanity. Pure silicon, crisp mountain air, and relentless code execution.
              </p>

              <p className="font-sans text-sm text-[#B5B1A8] leading-relaxed mb-10">
                Set high above the clouds in the hills of Nainital, the residency eliminates all conference distractions. You work in high-bandwidth squad clusters surrounded by deconstructive thinking and deep technical craft.
              </p>
            </FadeInOnScroll>

            {/* Technical Spec Chips */}
            <FadeInOnScroll delay={0.2} className="grid grid-cols-2 gap-4 border-t border-[rgba(241,238,231,0.12)] pt-6 font-mono text-xs">
              <div className="border-l border-[rgba(241,238,231,0.1)] pl-3">
                <span className="text-[#858585] block text-[10px] tracking-widest uppercase mb-1">LOCATION</span>
                <span className="text-[#F1EEE7] font-semibold">NAINITAL, INDIA</span>
              </div>
              <div className="border-l border-[rgba(241,238,231,0.1)] pl-3">
                <span className="text-[#858585] block text-[10px] tracking-widest uppercase mb-1">ELEVATION</span>
                <span className="text-[#F1EEE7] font-semibold">2,084 METERS</span>
              </div>
              <div className="border-l border-[rgba(241,238,231,0.1)] pl-3">
                <span className="text-[#858585] block text-[10px] tracking-widest uppercase mb-1">CAPACITY</span>
                <span className="text-[#C52B2B] font-semibold">LIMITED RESIDENCY</span>
              </div>
              <div className="border-l border-[rgba(241,238,231,0.1)] pl-3">
                <span className="text-[#858585] block text-[10px] tracking-widest uppercase mb-1">NETWORK</span>
                <span className="text-[#F1EEE7] font-semibold">GIGABIT MESH</span>
              </div>
            </FadeInOnScroll>
          </div>

          {/* Right Column: Oversized Asymmetric Visual Composition */}
          <div className="lg:col-span-7 relative">
            <FadeInOnScroll delay={0.15} className="relative border border-[rgba(241,238,231,0.15)] bg-[#101010] p-3 sm:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.8)] group">
              {/* Corner Crosshairs */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#C52B2B]" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#C52B2B]" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#C52B2B]" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#C52B2B]" />

              <div className="overflow-hidden relative bg-[#080808] flex items-center justify-center min-h-[400px]">
                <img
                  src="/assets/hand_lightbulb.jpg"
                  onError={(e) => {
                    e.currentTarget.src = '/assets/keyboard_crimson.jpg'
                  }}
                  alt="Synapse Detonation and Creative Ignition in Architecture"
                  className="w-full h-auto max-h-[560px] object-contain filter contrast-[1.05] group-hover:scale-[1.02] transition-transform duration-700"
                  loading="lazy"
                />

                {/* Overlaid Editorial Tag */}
                <div className="absolute top-4 left-4 bg-[#080808]/90 backdrop-blur-sm border border-[rgba(241,238,231,0.15)] px-3 py-1.5 font-mono text-[10px] tracking-widest text-[#F1EEE7]">
                  <span className="text-[#C52B2B]">FIG 01.A</span> // SYNAPSE IGNITION
                </div>
              </div>

              {/* Bottom Caption Bar */}
              <div className="mt-3 flex flex-wrap justify-between items-center font-mono text-[11px] text-[#858585] px-1">
                <span>PRIMARY RESIDENCY MATRIX</span>
                <span className="text-[#C52B2B]">AUTHENTIC WORKSPACE PROTOCOL</span>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}
