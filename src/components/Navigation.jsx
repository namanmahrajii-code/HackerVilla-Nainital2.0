import React, { useState, useEffect } from 'react'
import RewireLogo from './RewireLogo'

export default function Navigation({ onOpenRegister, isPlayingAudio, onToggleAudio }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const navLinks = [
    { href: '#about', label: 'ABOUT', phase: '01' },
    { href: '#macbook-stage', label: 'THE RIG', phase: '02' },
    { href: '#themes', label: 'THEMES', phase: '03' },
    { href: '#experience', label: 'EXPERIENCE', phase: '04' },
    { href: '#nainital', label: 'NAINITAL', phase: '05' },
    { href: '#archive', label: 'ARCHIVE', phase: '06' },
    { href: '/sponsors.html', label: 'SPONSORS', phase: '07' },
  ]

  return (
    <>
      {/* Top Fixed Minimal Header */}
      <header
        className={`fixed top-0 left-0 w-full flex justify-between items-center px-4 sm:px-8 md:px-12 py-4 sm:py-5 z-50 transition-all duration-300 font-mono text-xs tracking-wider ${
          scrolled
            ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[rgba(241,238,231,0.08)] py-3.5 sm:py-4'
            : 'bg-gradient-to-b from-[#080808]/95 via-[#080808]/60 to-transparent'
        }`}
      >
        {/* Brand Left with Vyronex on Left and Rewire AI on Right */}
        <a href="#" className="flex items-center no-underline" onClick={() => setMobileMenuOpen(false)}>
          <RewireLogo className="h-6 sm:h-7 md:h-8" showPresents={true} />
        </a>

        {/* Desktop Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#B5B1A8] hover:text-[#F1EEE7] text-xs tracking-widest transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C52B2B] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="https://forms.gle/X1N2js34RfqeiF3L6"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 sm:gap-2 border border-[rgba(241,238,231,0.2)] bg-transparent hover:bg-[#A51D1D] hover:border-[#C52B2B] text-[#F1EEE7] font-mono text-[11px] sm:text-xs px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 rounded-[2px] no-underline"
          >
            <span className="tracking-widest">REGISTER</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300 text-[#C52B2B] group-hover:text-white">→</span>
          </a>

          {/* Mobile / Tablet Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex flex-col items-center justify-center w-9 h-9 border border-[rgba(241,238,231,0.15)] bg-[#101010] text-[#F1EEE7] rounded-[2px] p-2 hover:border-[#C52B2B] transition-colors"
            aria-label="Toggle Mobile Navigation"
          >
            <span
              className={`w-4 h-[1.5px] bg-[#F1EEE7] transition-all duration-300 ${
                mobileMenuOpen ? 'rotate-45 translate-y-[4px] bg-[#C52B2B]' : 'mb-1'
              }`}
            />
            <span
              className={`w-4 h-[1.5px] bg-[#F1EEE7] transition-all duration-300 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-[2.5px] bg-[#C52B2B]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile / Tablet Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#080808]/95 backdrop-blur-xl lg:hidden flex flex-col justify-between p-6 pt-24 pb-12 transition-all duration-500 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-6'
        }`}
      >
        {/* Navigation Items */}
        <div className="flex flex-col gap-6 my-auto font-display text-3xl sm:text-4xl uppercase tracking-wider">
          {navLinks.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-[#B5B1A8] hover:text-[#F1EEE7] active:text-[#C52B2B] py-2 border-b border-[rgba(241,238,231,0.06)] no-underline transition-colors group"
            >
              <span>{link.label}</span>
              <span className="font-mono text-xs text-[#858585] group-hover:text-[#C52B2B] tracking-widest font-normal">
                // {link.phase} &rarr;
              </span>
            </a>
          ))}
        </div>

        {/* Mobile Drawer Bottom Actions */}
        <div className="pt-6 border-t border-[rgba(241,238,231,0.12)] flex flex-col gap-4">
          <a
            href="https://forms.gle/X1N2js34RfqeiF3L6"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-mono text-xs font-bold text-center tracking-widest rounded-[2px] transition-colors no-underline shadow-lg"
          >
            OPEN APPLICATION FORM &rarr;
          </a>

          <a
            href="/sponsors.html"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3 bg-[#121212] hover:bg-[#1a1a1a] border border-[#C52B2B]/40 hover:border-[#C52B2B] text-[#F1EEE7] font-mono text-xs font-bold text-center tracking-widest rounded-[2px] transition-colors no-underline"
          >
            PARTNER AS A SPONSOR &rarr;
          </a>

          <div className="flex justify-between items-center text-[10px] font-mono text-[#858585]">
            <span>NAINITAL, INDIA // 2,084M</span>
            <span>24H OVERNIGHT PROTOCOL</span>
          </div>
        </div>
      </div>

      {/* Floating Ambient Atmosphere Audio Toggle (Bottom-Left) */}
      <button
        onClick={onToggleAudio}
        id="audioToggle"
        className={`fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-30 flex items-center gap-2.5 sm:gap-3 px-3 sm:px-3.5 py-1.5 sm:py-2 bg-[#080808]/90 border backdrop-blur-md rounded-[2px] transition-all duration-300 hover:-translate-y-0.5 shadow-xl ${
          isPlayingAudio
            ? 'border-[#C52B2B] text-[#C52B2B] shadow-[0_0_15px_rgba(197,43,43,0.3)]'
            : 'border-[rgba(241,238,231,0.15)] text-[#B5B1A8] hover:text-[#F1EEE7] hover:border-[#C52B2B]'
        }`}
        title="Toggle Himalayan Mountain Atmosphere Sound"
      >
        <div className="flex items-end gap-[2px] h-[14px]">
          <span
            className={`w-[2px] rounded-[1px] transition-all duration-300 ${
              isPlayingAudio
                ? 'bg-[#C52B2B] animate-[pulseBar_0.8s_infinite_alternate_ease-in-out]'
                : 'h-[4px] bg-[#B5B1A8]'
            }`}
            style={{ animationDelay: '0.1s' }}
          />
          <span
            className={`w-[2px] rounded-[1px] transition-all duration-300 ${
              isPlayingAudio
                ? 'bg-[#C52B2B] animate-[pulseBar_0.8s_infinite_alternate_ease-in-out]'
                : 'h-[8px] bg-[#B5B1A8]'
            }`}
            style={{ animationDelay: '0.3s' }}
          />
          <span
            className={`w-[2px] rounded-[1px] transition-all duration-300 ${
              isPlayingAudio
                ? 'bg-[#C52B2B] animate-[pulseBar_0.8s_infinite_alternate_ease-in-out]'
                : 'h-[6px] bg-[#B5B1A8]'
            }`}
            style={{ animationDelay: '0.2s' }}
          />
          <span
            className={`w-[2px] rounded-[1px] transition-all duration-300 ${
              isPlayingAudio
                ? 'bg-[#C52B2B] animate-[pulseBar_0.8s_infinite_alternate_ease-in-out]'
                : 'h-[10px] bg-[#B5B1A8]'
            }`}
            style={{ animationDelay: '0.4s' }}
          />
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] tracking-wider font-medium">
          ATMOSPHERE {isPlayingAudio ? '[ON]' : '[OFF]'}
        </span>
      </button>
    </>
  )
}
