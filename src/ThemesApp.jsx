import React, { useState } from 'react'
import BattlefieldThemes from './components/BattlefieldThemes'
import RewireLogo from './components/RewireLogo'
import ApplicationModal from './components/ApplicationModal'
import Footer from './components/Footer'

export default function ThemesApp() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F1EEE7] overflow-x-hidden selection:bg-[#A51D1D] selection:text-white">
      {/* Halftone & Paper Grain Noise Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Top Dedicated Nav */}
      <header className="sticky top-0 left-0 w-full flex justify-between items-center px-4 sm:px-8 md:px-12 py-4 bg-[#080808]/90 backdrop-blur-md border-b border-[rgba(241,238,231,0.08)] z-50 font-mono text-xs tracking-wider">
        <a href="/" className="flex items-center gap-2 text-[#B5B1A8] hover:text-[#F1EEE7] transition-colors no-underline">
          <span className="text-[#C52B2B] font-bold">&larr;</span>
          <span className="tracking-widest">BACK TO MAIN RESIDENCY</span>
        </a>

        <div className="hidden sm:flex items-center">
          <RewireLogo className="h-6 sm:h-7" showPresents={true} />
        </div>

        <a
          href="https://forms.gle/X1N2js34RfqeiF3L6"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-1.5 sm:gap-2 border border-[rgba(241,238,231,0.2)] bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-mono text-xs px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 rounded-[2px] no-underline"
        >
          <span className="tracking-widest font-bold">APPLY NOW</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </a>
      </header>

      {/* Main Content */}
      <main className="w-full">
        <BattlefieldThemes onOpenRegister={() => setIsModalOpen(true)} />

        {/* Track Protocol & Criteria */}
        <section className="relative w-full py-20 px-4 sm:px-8 md:px-12 bg-[#0a0a0a] border-b border-[rgba(241,238,231,0.12)]">
          <div className="editorial-container">
            <div className="flex items-center gap-4 mb-10 font-mono text-xs tracking-widest text-[#B5B1A8]">
              <span className="text-[#C52B2B] font-bold">[CRITERIA]</span>
              <span>HOW SQUADS ARE EVALUATED</span>
              <div className="flex-1 h-[1px] bg-[rgba(241,238,231,0.12)]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 font-sans">
              <div className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 rounded-lg">
                <div className="font-mono text-sm text-[#C52B2B] font-bold mb-2">01 / TECHNICAL DEPTH</div>
                <h4 className="font-display text-xl text-[#F1EEE7] mb-2 uppercase">PRODUCTION ARCHITECTURE</h4>
                <p className="text-xs text-[#B5B1A8] leading-relaxed">
                  We look at clean system design, algorithmic efficiency, resilience, and real compute execution rather than mockups.
                </p>
              </div>

              <div className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 rounded-lg">
                <div className="font-mono text-sm text-[#C52B2B] font-bold mb-2">02 / PROBLEM GRAVITY</div>
                <h4 className="font-display text-xl text-[#F1EEE7] mb-2 uppercase">REAL WORLD IMPACT</h4>
                <p className="text-xs text-[#B5B1A8] leading-relaxed">
                  Does your solution attack a tangible bottleneck that unlocks measurable economic or human value?
                </p>
              </div>

              <div className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 rounded-lg">
                <div className="font-mono text-sm text-[#C52B2B] font-bold mb-2">03 / CRAFTSMANSHIP</div>
                <h4 className="font-display text-xl text-[#F1EEE7] mb-2 uppercase">PRODUCT FINESSE & UX</h4>
                <p className="text-xs text-[#B5B1A8] leading-relaxed">
                  Speed, crisp visual polish, intuitive interaction models, and frictionless user onboarding.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <a
                href="https://forms.gle/X1N2js34RfqeiF3L6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-display text-xl tracking-wider px-8 py-4 rounded-[2px] transition-all no-underline shadow-lg"
              >
                <span>REGISTER YOUR SQUAD TODAY</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </main>

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
