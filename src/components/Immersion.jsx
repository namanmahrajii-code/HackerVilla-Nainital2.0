import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function Immersion() {
  return (
    <section id="about" className="relative w-full py-28 px-6 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)]">
      <div className="editorial-container">
        {/* Section Label Header */}
        <div className="section-label-row">
          <span className="text-[#C52B2B] font-bold font-mono">[03]</span>
          <ScrambleLabel
            text="EVENT IDENTITY DECONSTRUCTED"
            className="font-mono text-xs uppercase tracking-widest text-[#B5B1A8]"
          />
          <div className="flex-1 h-[1px] bg-[rgba(241,238,231,0.12)]" />
          <span className="text-[11px] font-mono text-[#C52B2B] font-bold tracking-wider hidden sm:inline">REGISTRATIONS OPEN NOW</span>
        </div>

        {/* 2-Column Grid Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Giant Typography & Manifesto */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="font-mono text-xs text-[#C52B2B] tracking-[0.25em] mb-3 uppercase">
              REWIRE AI &mdash; PRESENTATION
            </div>

            <AnimatedHeading
              as="h2"
              className="font-display text-[clamp(4rem,9vw,9rem)] leading-[0.85] tracking-[-0.02em] uppercase flex flex-col mb-2"
            >
              HACKER VILLA !
            </AnimatedHeading>

            <div className="font-serif text-3xl sm:text-4xl text-[#A51D1D]/60 tracking-wider mb-8 animate-pulse">
              हैकर्स विला
            </div>

            {/* Manifesto Quote Block */}
            <FadeInOnScroll delay={0.1} className="my-4 border-l-2 border-[#C52B2B] pl-6 py-2 bg-[#101010]/50">
              <p className="font-sans text-base sm:text-lg text-[#F1EEE7] leading-relaxed italic">
                "Step into the Hacker Villa &mdash; a creative warzone for code warriors, problem solvers, and visionaries. Collaborate. Innovate. Build the future. Together."
              </p>
              <div className="mt-3 font-mono text-xs text-[#B5B1A8] tracking-widest uppercase">
                &mdash; REWIRE AI COLLECTIVE
              </div>
            </FadeInOnScroll>

            {/* Identity Chips */}
            <FadeInOnScroll delay={0.15} className="flex flex-wrap gap-2.5 mt-8">
              {[
                'INTENSE CODING',
                'MENTORSHIP',
                'WORKSHOPS',
                'RAPID PROTOTYPING',
                'EXCITING PRIZES',
                'HIMALAYAN NIGHTS',
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-1.5 bg-[#101010] border border-[rgba(241,238,231,0.12)] text-[#B5B1A8] font-mono text-[11px] tracking-wider hover:border-[#C52B2B] hover:text-[#F1EEE7] transition-all hover:-translate-y-0.5 cursor-default"
                >
                  {chip}
                </span>
              ))}
            </FadeInOnScroll>

            {/* Event Timeline / Residency Roadmap (Filling Left Column Space) */}
            <FadeInOnScroll delay={0.2} className="mt-10 pt-8 border-t border-[rgba(241,238,231,0.12)]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C52B2B] tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#C52B2B] animate-pulse" />
                  <span>EVENT TIMELINE // ROADMAP</span>
                </div>
                <span className="font-mono text-[10px] text-[#858585] uppercase tracking-wider">ONLINE &bull; ONSITE</span>
              </div>

              <div className="relative pl-6 space-y-4 border-l border-[#C52B2B]/30 ml-2">
                {[
                  {
                    step: 'PHASE 00',
                    label: 'ONLINE ROUND',
                    title: 'ONLINE IDEA SUBMISSION & SHORTLISTING',
                    time: 'NOW OPEN // ONLINE FORM',
                    desc: 'Submit your project concept, team details, or GitHub repo online. Curated builders receive official Hacker Villa invitation keys.',
                    badge: 'SUBMIT IDEA',
                    isLink: true,
                    link: 'https://forms.gle/X1N2js34RfqeiF3L6',
                    highlight: true,
                  },
                  {
                    step: 'DAY 01',
                    label: 'ONSITE NAINITAL',
                    title: 'ALPINE CHECK-IN & IDEATION',
                    time: '10:00 AM — 08:00 PM',
                    desc: 'Estate check-in at Nainital, team alignment, lakeside promenade walk & orientation keynote.',
                    badge: 'ORIENTATION',
                  },
                  {
                    step: 'DAY 02',
                    label: '24H OVERNIGHT',
                    title: '24 HRS OVERNIGHT CODING WARZONE',
                    time: '09:00 AM — 24H NON-STOP',
                    desc: 'High-octane 24-hour overnight building sprint with 1-on-1 mentor teardowns, high-speed GPU compute & midnight spiced chai.',
                    badge: 'OVERNIGHT SPRINT',
                  },
                  {
                    step: 'DAY 03',
                    label: 'FINALE',
                    title: 'LIVE DEMOS & MOUNTAIN CAMPFIRE',
                    time: '11:00 AM — 07:00 PM',
                    desc: 'Production software demos before VC jury, prize distribution, and evening celebration by mountain campfire.',
                    badge: 'DEMO & PRIZES',
                    hasBonfire: true,
                  },
                ].map((item, idx) => (
                  <div key={item.step} className="relative group">
                    {/* Timeline Node Indicator */}
                    <div
                      className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#080808] border-2 ${
                        item.highlight ? 'border-[#C52B2B] bg-[#C52B2B] shadow-[0_0_8px_#C52B2B]' : 'border-[#C52B2B]'
                      } group-hover:scale-125 group-hover:bg-[#C52B2B] transition-all`}
                    />

                    <div
                      className={`p-3.5 bg-[#101010] border ${
                        item.highlight
                          ? 'border-[#C52B2B]/40 shadow-[0_0_15px_rgba(197,43,43,0.12)]'
                          : 'border-[rgba(241,238,231,0.08)]'
                      } group-hover:border-[#C52B2B]/50 transition-all duration-300 relative overflow-hidden`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                        <span className="text-[#C52B2B] font-bold tracking-wider">{item.step}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[#858585]">{item.time}</span>
                          {/* Animated Hovering Bonfire Graphic for Day 03 */}
                          {item.hasBonfire && (
                            <div
                              className="inline-flex items-center justify-center animate-[bounce_2.5s_ease-in-out_infinite] group-hover:scale-125 transition-transform"
                              title="Himalayan Mountain Bonfire & Campfire"
                            >
                              <div className="w-5 h-5 relative flex items-center justify-center">
                                <svg
                                  viewBox="0 0 64 64"
                                  className="w-full h-full filter drop-shadow-[0_0_6px_rgba(249,115,22,0.95)]"
                                >
                                  <defs>
                                    <linearGradient id="bonfireFlameOuter" x1="0%" y1="100%" x2="0%" y2="0%">
                                      <stop offset="0%" stopColor="#C52B2B" />
                                      <stop offset="50%" stopColor="#EA580C" />
                                      <stop offset="100%" stopColor="#FBBF24" />
                                    </linearGradient>
                                    <linearGradient id="bonfireFlameInner" x1="0%" y1="100%" x2="0%" y2="0%">
                                      <stop offset="0%" stopColor="#F97316" />
                                      <stop offset="100%" stopColor="#FEF08A" />
                                    </linearGradient>
                                  </defs>
                                  {/* Wood logs */}
                                  <polygon points="10,54 54,60 52,64 8,58" fill="#78350F" />
                                  <polygon points="54,54 10,60 12,64 56,58" fill="#451A03" />
                                  <polygon points="18,56 46,56 44,61 20,61" fill="#92400E" />
                                  {/* Outer Flame */}
                                  <path
                                    d="M32,4 C32,4 39,18 35,26 C43,16 54,26 49,42 C45,54 39,56 32,56 C25,56 19,54 15,42 C10,26 21,16 29,26 C25,18 32,4 32,4 Z"
                                    fill="url(#bonfireFlameOuter)"
                                  />
                                  {/* Inner Core */}
                                  <path
                                    d="M32,20 C32,20 37,29 34,36 C39,30 44,36 41,45 C39,52 36,53 32,53 C28,53 25,52 23,45 C20,36 25,30 30,36 C27,29 32,20 32,20 Z"
                                    fill="url(#bonfireFlameInner)"
                                  />
                                  <circle cx="26" cy="10" r="1.5" fill="#FEF08A" className="animate-ping" style={{ animationDuration: '2s' }} />
                                  <circle cx="38" cy="6" r="1.2" fill="#FBBF24" className="animate-ping" style={{ animationDuration: '1.5s', animationDelay: '0.4s' }} />
                                </svg>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <h4 className="font-display text-base text-[#F1EEE7] uppercase tracking-wider group-hover:text-[#C52B2B] transition-colors flex items-center justify-between">
                        <span>{item.title}</span>
                      </h4>
                      <p className="mt-1 font-sans text-xs text-[#B5B1A8] leading-snug">
                        {item.desc}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-[rgba(241,238,231,0.05)] font-mono text-[9px]">
                        {item.isLink ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2 py-0.5 bg-[#A51D1D]/20 text-[#C52B2B] border border-[#C52B2B]/40 hover:bg-[#A51D1D] hover:text-white tracking-widest uppercase transition-colors no-underline font-bold flex items-center gap-1"
                          >
                            <span>{item.badge}</span>
                            <span>&rarr;</span>
                          </a>
                        ) : (
                          <span className="px-2 py-0.5 bg-[#181818] text-[#888] tracking-widest uppercase border border-[rgba(241,238,231,0.08)]">
                            {item.badge}
                          </span>
                        )}
                        <span className="text-[#C52B2B] opacity-0 group-hover:opacity-100 transition-opacity">
                          {item.label} &rarr;
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeInOnScroll>
          </div>

          {/* Right Column: Framed Vintage Poster Artwork & Word Breakdown */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Word Taxonomy Breakdown List */}
            <FadeInOnScroll delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-[rgba(241,238,231,0.12)] pb-6 font-mono text-xs">
              <div className="p-3 bg-[#101010] border border-[rgba(241,238,231,0.08)]">
                <span className="text-[#858585] block text-[10px] tracking-widest uppercase">01 / TALENT</span>
                <span className="text-xl font-display uppercase tracking-wider text-[#F1EEE7]">HACKER</span>
              </div>
              <div className="p-3 bg-[#101010] border border-[rgba(241,238,231,0.08)]">
                <span className="text-[#858585] block text-[10px] tracking-widest uppercase">02 / SANCTUARY</span>
                <span className="text-xl font-display uppercase tracking-wider text-[#C52B2B]">VILLA</span>
              </div>
              <div className="p-3 bg-[#101010] border border-[rgba(241,238,231,0.08)]">
                <span className="text-[#858585] block text-[10px] tracking-widest uppercase">03 / ALTITUDE</span>
                <span className="text-xl font-display uppercase tracking-wider text-[#F1EEE7]">NAINITAL (2,084M)</span>
              </div>
              <div className="p-3 bg-[#101010] border border-[rgba(241,238,231,0.08)]">
                <span className="text-[#858585] block text-[10px] tracking-widest uppercase">04 / THE ETHOS</span>
                <span className="text-sm font-mono font-bold tracking-wider text-[#F1EEE7]">CODE &bull; COLLABORATE &bull; CREATE</span>
              </div>
            </FadeInOnScroll>

            {/* Poster Frame Art (Clean without floating laptop sticker) */}
            <FadeInOnScroll delay={0.2} className="relative bg-[#101010] border border-[rgba(241,238,231,0.15)] p-4 sm:p-6 shadow-[0_25px_60px_rgba(0,0,0,0.85)] group">
              <div className="relative overflow-hidden bg-[#080808]">
                <img
                  src="/assets/poster_main.png"
                  onError={(e) => {
                    e.currentTarget.src = '/assets/poster.jpg'
                  }}
                  alt="Official Hacker Villa Nainital Poster"
                  className="w-full h-auto object-cover filter contrast-[1.05] group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Poster Caption */}
              <div className="mt-4 flex flex-wrap justify-between items-center font-mono text-[11px] text-[#858585]">
                <span>OFFICIAL EVENT POSTER &mdash; 01</span>
                <span className="text-[#C52B2B]">PRINT RESOLUTION // CMYK + HALFWAVE</span>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}
