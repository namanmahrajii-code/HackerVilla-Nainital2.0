import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function Specifications() {
  const specs = [
    {
      key: 'LOCATION',
      title: 'NAINITAL, UTTARAKHAND, INDIA',
      desc: 'Private mountain estate overlooking Lake Naini (Altitude 2,084m in the Kumaon Himalayas)',
    },
    {
      key: 'TEAM SIZE',
      title: '2 – 4 MEMBERS PER SQUAD',
      desc: 'Solo builders will be matched with aligned collaborators during residency onboarding',
    },
    {
      key: 'WHO CAN JOIN',
      title: 'STUDENTS / DEVELOPERS / DESIGNERS / INNOVATORS',
      desc: 'Open to all curious minds regardless of college degree or institutional pedigree',
    },
    {
      key: 'FORMAT',
      title: 'IMMERSIVE RESIDENCY & LIVE HACKATHON',
      desc: 'Round-the-clock building, specialized technical workshops, fireside chats, and live production deployments',
    },
    {
      key: 'COMPUTE & AMENITIES',
      title: 'FULL LODGING + CLOUD CREDITS + MEALS INCLUDED',
      desc: 'High-speed redundant fiber network, cozy heated rooms, continuous mountain food & spiced tea bar',
    },
    {
      key: 'REGISTRATION',
      isBadge: true,
      badgeText: 'REGISTRATION OPEN NOW !',
      desc: 'Selected squads will receive direct invitation keys with private logistics briefings',
    },
  ]

  return (
    <section id="details" className="relative w-full py-28 px-6 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)]">
      <div className="editorial-container">
        {/* Section Label Header */}
        <div className="section-label-row">
          <span className="text-[#C52B2B] font-bold font-mono">[09]</span>
          <ScrambleLabel
            text="EVENT SPECIFICATIONS // SPEC SHEET"
            className="font-mono text-xs uppercase tracking-widest text-[#B5B1A8]"
          />
          <div className="flex-1 h-[1px] bg-[rgba(241,238,231,0.12)]" />
          <span className="text-[11px] font-mono text-[#858585] tracking-wider hidden sm:inline">OFFICIAL PARAMETERS</span>
        </div>

        {/* Tabular Specification Rows */}
        <div className="flex flex-col border-t border-[rgba(241,238,231,0.12)]">
          {specs.map((spec, idx) => (
            <FadeInOnScroll
              key={spec.key}
              delay={idx * 0.04}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-[rgba(241,238,231,0.12)] items-baseline hover:bg-[#F1EEE7]/[0.015] transition-colors px-2"
            >
              {/* Key Column */}
              <div className="md:col-span-4 font-mono text-xs tracking-[0.2em] text-[#B5B1A8] uppercase">
                {spec.key}
              </div>

              {/* Value Column */}
              <div className="md:col-span-8 flex flex-col gap-1.5">
                {spec.isBadge ? (
                  <div className="flex flex-col items-start gap-2">
                    <a
                      href="https://forms.gle/X1N2js34RfqeiF3L6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-[#A51D1D] hover:bg-[#C52B2B] text-white font-mono text-xs sm:text-sm font-bold px-3.5 py-1.5 tracking-wider transition-colors no-underline shadow-md hover:scale-105"
                    >
                      {spec.badgeText} &rarr;
                    </a>
                    <span className="font-sans text-xs sm:text-sm text-[#B5B1A8]">
                      {spec.desc}
                    </span>
                  </div>
                ) : (
                  <>
                    <strong className="font-sans text-base sm:text-lg font-bold tracking-wide text-[#F1EEE7]">
                      {spec.title}
                    </strong>
                    <span className="font-sans text-xs sm:text-sm text-[#B5B1A8]">
                      {spec.desc}
                    </span>
                  </>
                )}
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
