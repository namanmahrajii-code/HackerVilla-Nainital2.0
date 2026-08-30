import React from 'react'
import { ScrambleLabel } from './AnimatedHeading'
import RewireLogo from './RewireLogo'

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#080808] border-t border-[rgba(241,238,231,0.12)] pt-14 sm:pt-16 pb-10 sm:pb-12 px-4 sm:px-8 md:px-12 text-[#B5B1A8] font-mono text-xs">
      <div className="editorial-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pb-10 sm:pb-12 border-b border-[rgba(241,238,231,0.08)]">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="mb-3">
              <RewireLogo className="h-6 sm:h-7 md:h-8" />
            </div>
            <div className="text-[#C52B2B] tracking-[0.15em] font-semibold mb-4">
              <ScrambleLabel text="HACKER VILLA — NAINITAL" />
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#858585] max-w-xs leading-relaxed">
              Accelerating India's next generation of software craftsmen, systems builders, and AI innovators in the Himalayas.
            </p>
          </div>

          {/* Links Column */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="text-[#F1EEE7] font-bold tracking-widest mb-4 uppercase">
              NAVIGATION
            </div>
            <div className="flex flex-col gap-2.5">
              <a href="#" className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200">
                TOP OF PAGE
              </a>
              <a href="#macbook-stage" className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200">
                THE RIG
              </a>
              <a href="#about" className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200">
                IMMERSION
              </a>
              <a href="#nainital" className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200">
                NAINITAL
              </a>
              <a href="#villa" className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200">
                RESIDENCY HQ
              </a>
              <a href="#archive" className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200">
                ARCHIVE
              </a>
              <a href="/themes.html" className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200">
                THEMES
              </a>
              <a href="/sponsors.html" className="text-[#F1EEE7] hover:text-[#C52B2B] hover:translate-x-1 transition-all duration-200 font-bold">
                SPONSORSHIP PROSPECTUS
              </a>
              <a
                href="https://forms.gle/X1N2js34RfqeiF3L6"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C52B2B] hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200 font-bold flex items-center gap-1"
              >
                <span>REGISTER NOW</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>

          {/* Community & Contact Column */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="text-[#F1EEE7] font-bold tracking-widest mb-4 uppercase">
              COMMUNITY &amp; CONTACT
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://vyronexx.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200 text-[#38BDF8] font-bold flex items-center gap-1"
              >
                <span>VYRONEXX.VERCEL.APP</span>
                <span>&rarr;</span>
              </a>
              <a
                href="https://rewirebharat.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200"
              >
                REWIREBHARAT.COM
              </a>
              <a
                href="mailto:dheerajkhetwal1599@gmail.com"
                className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200"
              >
                dheerajkhetwal1599@gmail.com
              </a>
              <div className="flex flex-col gap-1 text-[#F1EEE7] pt-1">
                <a
                  href="tel:+917302203921"
                  className="hover:text-[#38BDF8] hover:translate-x-1 transition-all duration-200"
                >
                  +91 73022 03921
                </a>
                <a
                  href="tel:+917417592469"
                  className="hover:text-[#C52B2B] hover:translate-x-1 transition-all duration-200"
                >
                  +91 7417 592 469
                </a>
              </div>
              <div className="flex flex-col gap-1.5 pt-2 border-t border-[rgba(241,238,231,0.06)] text-[11px]">
                <a
                  href="https://www.linkedin.com/in/harshit-singh-6b2177362/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200 flex items-center gap-1 text-[#38BDF8]"
                >
                  <span>HARSHIT SINGH (LINKEDIN)</span>
                  <span>&rarr;</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/dheeraj-khetwal-69323b307"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F1EEE7] hover:translate-x-1 transition-all duration-200 flex items-center gap-1 text-[#C52B2B]"
                >
                  <span>DHEERAJ KHETWAL (LINKEDIN)</span>
                  <span>&rarr;</span>
                </a>
              </div>
            </div>
          </div>

          {/* Edition Column */}
          <div className="lg:col-span-3 flex flex-col lg:items-end lg:text-right">
            <div className="text-[#F1EEE7] font-bold tracking-widest mb-4 uppercase">
              EDITION
            </div>
            <div className="text-[#F1EEE7] font-bold mb-1">2026 // VOL. 01</div>
            <div className="text-[#858585] mb-4">29.3919° N, 79.4542° E &bull; 2,084M</div>
            <div className="text-[10px] text-[#555] mt-auto">
              &copy; 2026 REWIRE AI. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>

        {/* Technical Sub-Footer Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-[#555] text-center sm:text-left">
          <span>BUILT FOR BUILDERS &bull; MISTY HIMALAYAN SANCTUARY &bull; NAINITAL</span>
          <span>SYSTEM TIME: {new Date().getFullYear()} &bull; ACTIVE PROTOCOL</span>
        </div>

        {/* CRAZY SIGNATURE: MADE BY NAMAN MAHRA */}
        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[rgba(241,238,231,0.08)] flex flex-col items-center justify-center text-center relative group">
          {/* Ambient Glow */}
          <div className="absolute w-[280px] sm:w-[320px] h-[60px] rounded-full bg-[#C52B2B]/10 blur-2xl pointer-events-none group-hover:bg-[#FBBF24]/15 transition-all duration-700" />

          <div className="relative z-10 flex items-center gap-2 sm:gap-3 px-3.5 sm:px-6 py-2.5 sm:py-3 bg-[#0E0E0E] border border-[rgba(241,238,231,0.12)] group-hover:border-[#C52B2B]/60 transition-all duration-500 rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            <span className="text-[#C52B2B] font-mono text-xs sm:text-sm tracking-widest font-bold group-hover:-translate-x-1 transition-transform">
              [ ✦
            </span>

            <span className="font-mono text-[11px] sm:text-xs md:text-sm font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.3em] holo-creator-text select-none whitespace-nowrap">
              MADE BY NAMAN MAHRA
            </span>

            <span className="text-[#C52B2B] font-mono text-xs sm:text-sm tracking-widest font-bold group-hover:translate-x-1 transition-transform">
              ✦ ]
            </span>
          </div>

          {/* Animated Cyber Scanline Beam */}
          <div className="w-36 sm:w-44 h-[2px] scanline-bar mt-3 opacity-60 group-hover:opacity-100 group-hover:w-64 transition-all duration-700 rounded-full" />

          {/* LinkedIn Profile Button */}
          <a
            href="https://www.linkedin.com/in/naman-mahra-68a3aa426/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 z-10 inline-flex items-center gap-2 px-3.5 py-2 bg-[#121212] hover:bg-[#0077B5]/20 border border-[rgba(241,238,231,0.15)] hover:border-[#0077B5] text-[#B5B1A8] hover:text-[#F1EEE7] font-mono text-[11px] tracking-wider rounded-[2px] transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(0,119,181,0.4)] hover:-translate-y-0.5 no-underline group/btn min-h-[38px]"
          >
            <svg className="w-3.5 h-3.5 fill-current text-[#0077B5] group-hover/btn:scale-110 transition-transform" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            <span>CONNECT ON LINKEDIN</span>
            <span className="text-[#0077B5] group-hover/btn:translate-x-0.5 transition-transform">&rarr;</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
