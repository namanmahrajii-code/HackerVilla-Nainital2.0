import React, { useState } from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function BattlefieldThemes({ onOpenRegister }) {
  const [activeTheme, setActiveTheme] = useState(null)

  const themes = [
    {
      id: '01',
      title: 'AI FOR BUSINESS & PRODUCTIVITY',
      emoji: '🤖',
      shortDesc:
        'Build intelligent solutions that help businesses automate, optimize, personalize and make better decisions.',
      focusAreas: [
        'Multi-Agent Workflows & Autonomous Ops',
        'Enterprise Knowledge Retrieval & RAG',
        'Intelligent Analytics & Forecasting',
        'Contextual Workspace Automation',
      ],
      sampleIdeas: [
        'Agentic customer support that resolves complex edge cases autonomously.',
        'Real-time meeting copilot that extracts decisions and syncs tickets.',
        'Self-correcting code & database performance optimizer.',
      ],
    },
    {
      id: '02',
      title: 'FINTECH & DIGITAL ECONOMY',
      emoji: '💰',
      shortDesc:
        'Reimagine payments, personal finance, banking, financial inclusion, fraud detection, investing and digital finance.',
      focusAreas: [
        'Real-time Algorithmic Fraud Interception',
        'Cross-Border Settlement Rails',
        'Micro-Investing & Wealth Democratization',
        'Decentralized Financial Protocols',
      ],
      sampleIdeas: [
        'Instant credit scoring engine for unbanked micro-entrepreneurs.',
        'Zero-knowledge compliance validator for cross-border remittances.',
        'Autonomous hedge bot for risk hedging in volatile markets.',
      ],
    },
    {
      id: '03',
      title: 'HEALTH, WELLNESS & CARE',
      emoji: '🏥',
      shortDesc:
        'Use technology to make healthcare more accessible, affordable, personalized, preventive and efficient.',
      focusAreas: [
        'Remote Diagnostic Systems & Telehealth',
        'Preventive Health Monitoring & IoT Wearables',
        'Mental Wellness & Neurotech Solutions',
        'Secure Electronic Health Data Rails',
      ],
      sampleIdeas: [
        'Offline-capable Himalayan clinical triage app for remote villages.',
        'Early biomarker anomaly detection using voice & wearable metrics.',
        'AI radiologist co-pilot running locally on low-cost compute.',
      ],
    },
    {
      id: '04',
      title: 'SUSTAINABILITY & CLIMATE TECH',
      emoji: '🌱',
      shortDesc:
        'Build solutions for climate action, waste management, clean energy, resource optimization and resilient communities.',
      focusAreas: [
        'Clean Energy & Microgrid Optimization',
        'Circular Economy & Waste Tracking',
        'Himalayan Eco-Preservation & Forest Defense',
        'Carbon Accounting & Verified Offsets',
      ],
      sampleIdeas: [
        'IoT solar microgrid load balancer for remote mountain clusters.',
        'Satellite imagery forest fire & landslide early warning radar.',
        'Plastic supply chain verification token for circular recycling.',
      ],
    },
    {
      id: '05',
      title: 'SMART LIVING & CONNECTED COMMUNITIES',
      emoji: '🏙️',
      shortDesc:
        'Reimagine how people live, travel, learn, work and interact through smart cities, mobility, IoT and safety.',
      focusAreas: [
        'Intelligent Urban & Mountain Mobility',
        'Decentralized Mesh Networking',
        'Public Safety & Disaster Response',
        'Hyperlocal Community Coordination',
      ],
      sampleIdeas: [
        'Decentralized P2P mesh network for disaster communication in hills.',
        'Adaptive smart traffic & tourist flow routing for mountain towns.',
        'Autonomous neighborhood safety alert & verified response hub.',
      ],
    },
    {
      id: '06',
      title: 'OPEN INNOVATION — NO BOUNDARIES',
      emoji: '🚀',
      shortDesc:
        'No predefined domain. Identify a real-world or future-facing problem and propose an innovative solution.',
      focusAreas: [
        'Developer Tooling & Infrastructure',
        'Spatial Computing & Mixed Reality',
        'Decentralized Systems & Web3',
        'Wildcard Deep Tech & Creative AI',
      ],
      sampleIdeas: [
        'Zero-friction collaborative terminal environment for distributed squads.',
        'Next-gen synthesizer fusing code, physics, and spatial audio.',
        'Any radical idea that breaks existing constraints and ships value.',
      ],
    },
  ]

  const toggleTheme = (id) => {
    setActiveTheme(activeTheme === id ? null : id)
  }

  return (
    <section
      id="themes"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-8 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)] overflow-hidden"
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#A51D1D]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-[#C52B2B]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="editorial-container relative z-10">
        {/* Top Header Telemetry Bar */}
        <div className="flex flex-wrap justify-between items-center pb-6 mb-8 sm:mb-12 border-b border-[rgba(241,238,231,0.12)] text-[11px] sm:text-xs font-mono tracking-widest text-[#B5B1A8]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C52B2B] animate-ping" />
            <span className="text-[#F1EEE7] font-semibold">HACKERVILLA</span>
            <span className="text-[#858585]">//</span>
            <span className="text-[#858585]">NAINITAL - EDITION 01</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 mt-2 sm:mt-0 text-[#858585]">
            <span>29.3919° N, 79.4542° E</span>
            <span className="text-[rgba(241,238,231,0.2)]">|</span>
            <span className="text-[#C52B2B] font-semibold">ELEV. 2,084M</span>
          </div>
        </div>

        {/* Section Tag & Massive Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-8 flex flex-col">
            <div className="font-mono text-xs sm:text-sm text-[#C52B2B] font-bold tracking-[0.25em] mb-3 uppercase flex items-center gap-2">
              <span>//</span>
              <ScrambleLabel text="ROUND 01 — THEMES" />
            </div>

            <div className="flex flex-wrap items-baseline gap-x-4">
              <h2 className="font-display text-[clamp(2.8rem,7.5vw,7rem)] leading-[0.88] tracking-[-0.02em] uppercase text-[#F1EEE7]">
                CHOOSE YOUR
              </h2>
              <div className="flex items-center gap-3">
                <span className="font-display text-[clamp(2.8rem,7.5vw,7rem)] leading-[0.88] tracking-[-0.02em] uppercase text-[#C52B2B] drop-shadow-[0_0_35px_rgba(197,43,43,0.4)]">
                  BATTLEFIELD
                </span>
                <span className="text-[clamp(2.2rem,5vw,5rem)] select-none animate-bounce" style={{ animationDuration: '2.5s' }}>
                  🔥
                </span>
              </div>
            </div>
          </div>

          {/* Right Manifesto Text */}
          <div className="lg:col-span-4 flex flex-col justify-end lg:items-end font-sans text-base sm:text-lg text-[#B5B1A8] space-y-1 lg:text-right border-l-2 lg:border-l-0 lg:border-r-2 border-[#C52B2B] pl-4 lg:pl-0 lg:pr-4 py-1">
            <p className="font-medium text-[#F1EEE7]">Pick a domain.</p>
            <p className="text-[#B5B1A8]">Solve real problems.</p>
            <p className="text-[#C52B2B] font-semibold">Build the future.</p>
          </div>
        </div>

        {/* 6 Problem Statement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {themes.map((theme, idx) => {
            const isExpanded = activeTheme === theme.id

            return (
              <FadeInOnScroll
                key={theme.id}
                delay={idx * 0.05}
                className="h-full"
              >
                <div
                  onClick={() => toggleTheme(theme.id)}
                  className={`group relative h-full flex flex-col justify-between bg-[#101010]/95 hover:bg-[#151515] border rounded-lg p-6 sm:p-7 transition-all duration-300 cursor-pointer select-none ${
                    isExpanded
                      ? 'border-[#C52B2B] shadow-[0_0_30px_rgba(197,43,43,0.25)] bg-[#141414]'
                      : 'border-[rgba(241,238,231,0.12)] hover:border-[#C52B2B]/60 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
                  }`}
                >
                  {/* Subtle Red Top-Right Accent Dot */}
                  <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[rgba(241,238,231,0.15)] group-hover:bg-[#C52B2B] transition-colors" />

                  {/* Top Row: Icon Badge + Track Number */}
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      {/* Icon Container with subtle rim frame */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#181818] border border-[rgba(241,238,231,0.15)] group-hover:border-[#C52B2B]/70 flex items-center justify-center text-2xl sm:text-3xl transition-transform duration-300 group-hover:scale-110 shadow-inner">
                        {theme.emoji}
                      </div>

                      {/* Number 01-06 */}
                      <span className="font-mono text-3xl sm:text-4xl font-bold text-[#C52B2B] tracking-tight group-hover:drop-shadow-[0_0_15px_rgba(197,43,43,0.6)] transition-all">
                        {theme.id}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wider text-[#F1EEE7] mb-3 group-hover:text-white transition-colors leading-tight">
                      {theme.title}
                    </h3>

                    {/* Card Description */}
                    <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed group-hover:text-[#D5D0C5] transition-colors">
                      {theme.shortDesc}
                    </p>
                  </div>

                  {/* Expandable Deep-Dive Details */}
                  <div className="mt-5 pt-4 border-t border-[rgba(241,238,231,0.08)] flex flex-col">
                    {isExpanded ? (
                      <div className="space-y-4 pt-1">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#C52B2B] block mb-2 font-bold">
                            // CORE FOCUS AREAS:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {theme.focusAreas.map((area, i) => (
                              <span
                                key={i}
                                className="font-mono text-[10px] px-2.5 py-1 bg-[#1c1c1c] border border-[rgba(241,238,231,0.1)] text-[#F1EEE7] rounded-[2px]"
                              >
                                {area}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#858585] block mb-1.5">
                            SAMPLE CHALLENGE PROMPTS:
                          </span>
                          <ul className="space-y-1.5 font-sans text-xs text-[#B5B1A8] list-none pl-0">
                            {theme.sampleIdeas.map((idea, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-[#C52B2B] font-mono text-[10px] mt-0.5">▸</span>
                                <span>{idea}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2 flex justify-between items-center">
                          <a
                            href="https://forms.gle/X1N2js34RfqeiF3L6"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#F1EEE7] bg-[#A51D1D] hover:bg-[#C52B2B] px-3.5 py-1.5 rounded-[2px] transition-colors no-underline shadow-md"
                          >
                            <span>BUILD THIS TRACK</span>
                            <span>&rarr;</span>
                          </a>
                          <span className="font-mono text-[10px] text-[#858585]">
                            [TAP TO COLLAPSE]
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-between items-center text-[#858585] group-hover:text-[#F1EEE7] font-mono text-[11px] transition-colors">
                        <span className="group-hover:text-[#C52B2B] tracking-wider text-[10px]">
                          VIEW CHALLENGE BRIEF
                        </span>
                        <span className="text-sm font-bold group-hover:translate-x-1 transition-transform text-[#C52B2B]">
                          +
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </FadeInOnScroll>
            )
          })}
        </div>

        {/* Bottom Bracket Footer Slogan */}
        <div className="mt-14 sm:mt-20 pt-8 border-t border-[rgba(241,238,231,0.12)] flex flex-col sm:flex-row justify-center items-center gap-3 text-center font-mono text-xs sm:text-sm tracking-[0.2em] text-[#B5B1A8]">
          <div className="flex items-center gap-2">
            <span className="text-[#C52B2B] text-base font-bold">[</span>
            <span className="text-[#F1EEE7]">REAL PROBLEMS.</span>
            <span className="text-[#C52B2B] font-bold mx-1">REAL IMPACT.</span>
            <span className="text-[#F1EEE7]">REAL CHANGE.</span>
            <span className="text-[#C52B2B] text-base font-bold">]</span>
          </div>
        </div>
      </div>
    </section>
  )
}
