import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function Participants() {
  const cohort = [
    {
      index: '/01',
      role: 'STUDENTS',
      hint: 'Hungry minds eager to out-build corporate incumbents and ship groundbreaking projects.',
    },
    {
      index: '/02',
      role: 'DEVELOPERS',
      hint: 'Engineers with deep craft in full-stack, AI, distributed systems, and low-latency code.',
    },
    {
      index: '/03',
      role: 'DESIGNERS',
      hint: 'Visual obsessives crafting editorial, kinetic, and interactive web masterpieces.',
    },
    {
      index: '/04',
      role: 'CREATORS',
      hint: 'Storytellers shaping modern internet culture, new media, and digital narratives.',
    },
    {
      index: '/05',
      role: 'PROBLEM SOLVERS',
      hint: 'Visionaries unblocking complex real-world bottlenecks with first-principles logic.',
    },
  ]

  return (
    <section id="audience" className="relative w-full py-28 px-6 md:px-12 bg-[#F1EEE7] text-[#080808]">
      <div className="editorial-container">
        {/* Section Label Header (Light Theme) */}
        <div className="flex items-center gap-6 font-mono text-xs tracking-widest text-[#666] mb-12">
          <span className="text-[#A51D1D] font-bold">[08]</span>
          <ScrambleLabel
            text="TARGET PARTICIPANTS // COHORT CRITERIA"
            className="uppercase font-semibold tracking-widest"
          />
          <div className="flex-1 h-[1px] bg-[rgba(8,8,8,0.15)]" />
          <span className="text-[11px] font-mono text-[#555] hidden sm:inline">SELECTIVE ADMISSION</span>
        </div>

        {/* 2-Column Brutalist Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Huge Headline */}
          <div className="lg:col-span-5 flex flex-col">
            <AnimatedHeading
              as="h2"
              className="font-display text-[clamp(4rem,9vw,9rem)] leading-[0.85] tracking-[-0.02em] uppercase flex flex-col mb-6"
            >
              FOR BUILDERS.
            </AnimatedHeading>
            <FadeInOnScroll delay={0.1}>
              <p className="font-sans text-base sm:text-lg text-[#444] leading-relaxed max-w-sm">
                We care about what you have shipped and your raw builder obsession, not your resume pedigree.
              </p>
            </FadeInOnScroll>
          </div>

          {/* Right Column: Typographic List */}
          <div className="lg:col-span-7 flex flex-col border-t-2 border-[#080808]">
            {cohort.map((item, idx) => (
              <FadeInOnScroll
                key={item.index}
                delay={idx * 0.05}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-6 sm:py-7 border-b border-[rgba(8,8,8,0.15)] items-baseline transition-all duration-300 hover:pl-4 hover:bg-black/[0.02]"
              >
                <div className="sm:col-span-2 font-mono text-sm text-[#A51D1D] font-bold">
                  {item.index}
                </div>
                <div className="sm:col-span-4 font-display text-2xl sm:text-3xl tracking-wider text-[#080808] group-hover:text-[#A51D1D] transition-colors uppercase">
                  {item.role}
                </div>
                <div className="sm:col-span-6 font-sans text-xs sm:text-sm text-[#555] leading-relaxed">
                  {item.hint}
                </div>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
