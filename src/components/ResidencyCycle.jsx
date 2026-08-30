import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function ResidencyCycle() {
  const phases = [
    {
      num: '01',
      title: 'BUILD',
      desc: 'From initial Git init to shipping functional MVPs. Zero boilerplate lectures — maximum architecture, frontend finesse, and AI engineering in the calm of the mountains.',
      tags: ['24H SPRINT', 'GPU ACCESS', 'ZERO NOISE'],
    },
    {
      num: '02',
      title: 'COLLABORATE',
      desc: 'Cross-pollinate with elite frontend artisans, systems architects, and machine learning researchers sharing living quarters and mountain campfires.',
      tags: ['PEER CODE REVIEWS', 'SYNAPSE SESSIONS'],
    },
    {
      num: '03',
      title: 'LEARN',
      desc: 'Intimate teardowns and office hours by industry engineers who have scaled systems to millions of concurrent requests.',
      tags: ['OFFICE HOURS', 'DESIGN WORKSHOPS'],
    },
    {
      num: '04',
      title: 'COMPETE',
      desc: 'Showcase working software in front of top venture capitalists, angel investors, and tech leaders without standard pitch deck theater.',
      tags: ['LIVE PROD DEMO', 'CASH GRANTS'],
    },
    {
      num: '05',
      title: 'CONNECT',
      desc: 'Lifelong camaraderie forged over midnight commits, lakeside walks along Naini lake, and shared hunger to build impactful technology.',
      tags: ['ALUMNI NETWORK', 'INCUBATION'],
    },
  ]

  return (
    <section id="experience" className="relative w-full py-28 px-6 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)]">
      <div className="editorial-container">
        {/* Section Label Header */}
        <div className="section-label-row">
          <span className="text-[#C52B2B] font-bold font-mono">[06]</span>
          <ScrambleLabel
            text="THE RESIDENCY CYCLE // 5 PHASES"
            className="font-mono text-xs uppercase tracking-widest text-[#B5B1A8]"
          />
          <div className="flex-1 h-[1px] bg-[rgba(241,238,231,0.12)]" />
          <span className="text-[11px] font-mono text-[#858585] tracking-wider hidden sm:inline">HIMALAYAN HACKATHON PROTOCOL</span>
        </div>

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-baseline mb-16">
          <div className="lg:col-span-7">
            <AnimatedHeading
              as="h2"
              className="font-display text-[clamp(2.75rem,5.5vw,5rem)] leading-[0.9] tracking-[-0.01em] uppercase text-[#F1EEE7]"
            >
              AN UNCONVENTIONAL HACKATHON PROTOCOL.
            </AnimatedHeading>
          </div>
          <FadeInOnScroll delay={0.1} className="lg:col-span-5 font-sans text-sm sm:text-base text-[#B5B1A8] leading-relaxed">
            Stripped of bureaucratic fluff. We provide the estate, high-end compute resources, mentorship from tier-1 founders, and the playground to launch real products in the tranquil setting of Nainital.
          </FadeInOnScroll>
        </div>

        {/* Vertical Timeline Sequence */}
        <div className="flex flex-col border-t border-[rgba(241,238,231,0.12)]">
          {phases.map((phase, idx) => (
            <FadeInOnScroll
              key={phase.num}
              delay={idx * 0.06}
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 py-10 border-b border-[rgba(241,238,231,0.12)] items-center transition-all duration-300 hover:bg-[#F1EEE7]/[0.02] hover:px-4"
            >
              {/* Number Column */}
              <div className="md:col-span-1 font-mono text-xl sm:text-2xl text-[#A51D1D] font-bold">
                {phase.num}
              </div>

              {/* Title & Desc Column */}
              <div className="md:col-span-8 flex flex-col">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wider text-[#F1EEE7] group-hover:text-[#C52B2B] transition-colors">
                    {phase.title}
                  </h3>
                  <div className="h-[2px] w-0 bg-[#C52B2B] group-hover:w-12 transition-all duration-500" />
                </div>
                <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed max-w-2xl">
                  {phase.desc}
                </p>
              </div>

              {/* Tags Column */}
              <div className="md:col-span-3 flex flex-wrap md:justify-end gap-2">
                {phase.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] sm:text-[11px] px-3 py-1.5 bg-[#101010] border border-[rgba(241,238,231,0.12)] text-[#B5B1A8] group-hover:border-[#C52B2B]/50 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
