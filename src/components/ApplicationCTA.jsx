import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function ApplicationCTA({ onOpenRegister }) {
  return (
    <section id="register" className="relative w-full py-20 sm:py-32 px-4 sm:px-8 md:px-12 bg-[#080808] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-[#A51D1D]/10 blur-[120px] sm:blur-[150px] pointer-events-none" />

      <div className="editorial-container relative z-10">
        {/* Massive Headline Block */}
        <div className="flex flex-col">
          <div className="font-mono text-[11px] sm:text-sm tracking-[0.25em] sm:tracking-[0.3em] text-[#C52B2B] mb-4 sm:mb-6 uppercase font-bold">
            <ScrambleLabel text="// APPLICATION CALL — LIMITED COHORT" />
          </div>

          <AnimatedHeading
            as="h2"
            className="font-display text-[clamp(3.2rem,13vw,14rem)] leading-[0.82] tracking-[-0.02em] uppercase text-[#F1EEE7] mb-2"
          >
            READY TO
          </AnimatedHeading>
          <h2 className="font-display text-[clamp(3.2rem,13vw,14rem)] leading-[0.82] tracking-[-0.02em] uppercase text-[#A51D1D] drop-shadow-[0_0_40px_rgba(165,29,29,0.5)] mb-8 sm:mb-12 animate-text-glow">
            BUILD?
          </h2>

          {/* Action Row */}
          <FadeInOnScroll delay={0.1} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 sm:gap-8 border-t border-[rgba(241,238,231,0.12)] pt-8 sm:pt-10">
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#B5B1A8] max-w-lg leading-relaxed">
              Limited spots. Pure focus. Leave the city noise behind and join the sharpest software craftsmen in the misty mountains of Nainital.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a
                href="/sponsors.html"
                className="justify-center group bg-[#141414] hover:bg-[#1f1616] border border-[#C52B2B]/40 hover:border-[#C52B2B] text-[#F1EEE7] font-mono text-xs sm:text-sm tracking-widest px-6 py-4 sm:py-6 flex items-center gap-2 transition-all duration-300 rounded-[2px] no-underline"
              >
                <span>SPONSOR US</span>
                <span className="text-[#C52B2B] group-hover:translate-x-1 transition-transform">&rarr;</span>
              </a>

              <a
                href="https://forms.gle/X1N2js34RfqeiF3L6"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center group bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-display text-xl sm:text-2xl md:text-3xl tracking-wider px-6 sm:px-10 py-4 sm:py-6 flex items-center gap-3 sm:gap-4 transition-all duration-300 shadow-[0_10px_35px_rgba(165,29,29,0.4)] hover:shadow-[0_15px_45px_rgba(197,43,43,0.7)] hover:-translate-y-1 active:translate-y-0 no-underline"
              >
                <span>REGISTER INTEREST</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </a>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  )
}
