import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function ResidencyHQ() {
  const villaFeatures = [
    {
      label: 'CAPACITY & COHORT',
      title: 'LIMITED TO 20 SQUADS',
      desc: 'Intimate setting ensuring deep camaraderie, instant collaboration, and zero spectator dilution.',
    },
    {
      label: 'MOUNTAIN ESTATE',
      title: 'COLONIAL STONE VILLA',
      desc: 'Vaulted timber ceilings, panoramic lake balconies, crackling hearths, and glass-walled hacking bays.',
    },
    {
      label: 'POWER & BANDWIDTH',
      title: 'DUAL GIGABIT FIBER + GENERATOR',
      desc: 'Continuous uninterruptible power backup and dual low-latency uplinks for seamless model training and cloud deploys.',
    },
    {
      label: 'LODGING & SUSTENANCE',
      title: 'ALL-INCLUSIVE HOSPICE',
      desc: 'Heated private/shared quarters, gourmet Himalayan meals, midnight snack pantries, and infinite hot spiced chai.',
    },
  ]

  return (
    <section id="villa" className="relative w-full py-28 px-6 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-[#A51D1D]/5 blur-[120px] pointer-events-none" />

      <div className="editorial-container relative z-10">
        {/* Section Label Header */}
        <div className="section-label-row">
          <span className="text-[#C52B2B] font-bold font-mono">[05]</span>
          <ScrambleLabel
            text="THE RESIDENCY HQ // PRIVATE ESTATE"
            className="font-mono text-xs uppercase tracking-widest text-[#B5B1A8]"
          />
          <div className="flex-1 h-[1px] bg-[rgba(241,238,231,0.12)]" />
          <span className="text-[11px] font-mono text-[#858585] tracking-wider hidden sm:inline">
            SANCTUARY HEADQUARTERS &bull; PRIVATE COMPOUND
          </span>
        </div>

        {/* Title Grid with Kinetic Headings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <AnimatedHeading
            as="h2"
            className="font-display text-[clamp(3.5rem,8vw,8.5rem)] leading-[0.85] tracking-[-0.02em] uppercase text-[#F1EEE7]"
          >
            ONE VILLA.
          </AnimatedHeading>
          <div className="md:text-right">
            <h2 className="font-display text-[clamp(3.5rem,8vw,8.5rem)] leading-[0.85] tracking-[-0.02em] uppercase text-[#F1EEE7]">
              MANY <span className="text-[#A51D1D] animate-text-glow">IDEAS.</span>
            </h2>
          </div>
        </div>

        {/* Evocative Narrative Paragraph */}
        <FadeInOnScroll className="max-w-3xl mb-14">
          <p className="font-sans text-base sm:text-lg text-[#B5B1A8] leading-relaxed">
            Tucked into a quiet pine-crested ridge overlooking Nainital, the residency villa is a sanctuary designed for pure cognitive immersion. Here, historic stone heritage meets modern high-speed infrastructure — providing every builder with an inspiring atmosphere to brainstorm, build, and deploy without compromise.
          </p>
        </FadeInOnScroll>

        {/* Visual Composition with Keyboard Crimson Photo */}
        <FadeInOnScroll delay={0.1} className="flex flex-col items-center">
          <div className="w-full max-w-5xl relative border border-[rgba(241,238,231,0.15)] bg-[#101010] p-3 sm:p-4 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85)] group">
            <div className="relative overflow-hidden bg-[#080808]">
              <img
                src="/assets/keyboard_crimson.jpg"
                onError={(e) => {
                  e.currentTarget.src = '/assets/keyboard_dark.jpg'
                }}
                alt="Tactile Input Matrix Keyboard in Crimson Aesthetic"
                className="w-full h-auto max-h-[540px] object-cover block filter contrast-[1.08] group-hover:scale-[1.02] transition-transform duration-700"
                loading="lazy"
              />

              {/* Technical Red Alignment Lines */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[20%] left-0 w-full h-[1px] bg-[#C52B2B]/30" />
                <div className="absolute top-0 left-[35%] w-[1px] h-full bg-[#C52B2B]/30" />
                <div className="absolute bottom-[15%] right-[10%] w-32 h-[2px] bg-[#C52B2B]" />
              </div>

              {/* Overlaid Badges */}
              <div className="absolute top-4 left-4 bg-[#080808]/90 backdrop-blur-md px-3.5 py-2 font-mono text-[11px] text-[#F1EEE7] border-l-2 border-[#C52B2B]">
                <span className="text-[#C52B2B] font-bold">ESTATE // MAP:</span> LEVEL 01 &mdash; CENTRAL COMMONS
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#080808]/85 backdrop-blur-md p-3 sm:p-4 border border-[rgba(241,238,231,0.1)] font-mono text-xs max-w-md">
                <span className="text-[#A51D1D] font-bold block mb-1">// MOUNTAIN LIVING PROTOCOL</span>
                <p className="font-sans text-xs text-[#B5B1A8] leading-relaxed">
                  Wake up to mountain mist sweeping past high glass windows, breakfast by the alpine garden, and code until the stars illuminate the valley.
                </p>
              </div>
            </div>
          </div>

          {/* 4-Card Technical Specifications Grid */}
          <div className="w-full max-w-5xl mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
            {villaFeatures.map((feat, idx) => (
              <FadeInOnScroll
                key={idx}
                delay={0.15 + idx * 0.05}
                className="bg-[#101010] p-5 border border-[rgba(241,238,231,0.08)] border-l-2 border-l-[#C52B2B] hover:border-[rgba(241,238,231,0.2)] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="block text-[#858585] text-[10px] tracking-widest uppercase mb-1.5">
                    // {feat.label}
                  </span>
                  <strong className="text-[#F1EEE7] font-semibold text-sm tracking-wide block mb-2 font-display uppercase">
                    {feat.title}
                  </strong>
                  <p className="font-sans text-xs text-[#B5B1A8] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[rgba(241,238,231,0.06)] text-[10px] text-[#A51D1D] tracking-wider uppercase font-mono">
                  VERIFIED SPEC
                </div>
              </FadeInOnScroll>
            ))}
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  )
}
