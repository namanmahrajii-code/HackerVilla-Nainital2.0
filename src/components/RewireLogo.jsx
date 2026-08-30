import React from 'react'

export default function RewireLogo({ className = 'h-7 sm:h-8', showPresents = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3.5 select-none">
      {/* 1. VYRONEX Wordmark on the Left - Vertically aligned to match Rewire text baseline */}
      <div className="relative inline-block h-[13px] sm:h-[15px] translate-y-[3.5px] sm:translate-y-[4.5px] select-none group/vyronex cursor-default">
        {/* Base Wordmark Image (Metallic Silver VYRON + Electric Blue EX) */}
        <img
          src="/assets/vyronex_wordmark.png"
          alt="Vyronex"
          className="h-full w-auto block object-contain filter drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] group-hover/vyronex:brightness-110 transition-all duration-300"
          draggable={false}
        />

        {/* Electric Cyan/Blue Glow on 'EX' */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/assets/vyronex_wordmark_glow.png"
            alt=""
            aria-hidden="true"
            className="h-full w-auto block object-contain animate-thunder-surge mix-blend-screen opacity-90"
            draggable={false}
          />
        </div>

        {/* Small Lightning Flash Zap over 'EX' */}
        <div className="absolute inset-0 pointer-events-none">
          <svg
            viewBox="0 0 982 105"
            className="w-full h-full filter drop-shadow-[0_0_5px_#00F0FF]"
          >
            <path
              d="M 685,45 L 720,38 L 760,52 L 805,42 L 850,55 L 900,48 L 960,40"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-lightning-bolt"
            />
          </svg>
        </div>
      </div>

      {/* Multiplier / Cross Separator (✕) - Vertically centered with text */}
      <span className="text-[#858585] font-mono text-[10px] sm:text-xs font-bold select-none opacity-60 translate-y-[3.5px] sm:translate-y-[4.5px]">
        ✕
      </span>

      {/* 2. REWIRE AI Logo with Clockwise Rotating Golden 3D Star above 'i' */}
      <div className={`relative inline-block ${className} select-none group/rewire cursor-default`}>
        {/* Base Logo Image (3D Text + Brushed Gold AI Badge) */}
        <img
          src="/assets/rewire_logo_base.png"
          alt="Rewire AI Logo"
          className="h-full w-auto block object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          draggable={false}
        />

        {/* Continuous Clockwise Rotating Golden 3D Star above 'i' */}
        <div
          className="absolute pointer-events-none flex items-center justify-center"
          style={{
            left: '52.65%',
            top: '27.5%',
            transform: 'translate(-50%, -50%)',
            height: '48%',
            aspectRatio: '1 / 1',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full animate-[spin_4s_linear_infinite] filter drop-shadow-[0_0_6px_rgba(250,204,21,0.95)]"
            style={{ transformOrigin: '50% 50%' }}
          >
            <defs>
              <linearGradient id="starFacetTL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF9D2" />
                <stop offset="100%" stopColor="#EAB308" />
              </linearGradient>
              <linearGradient id="starFacetTR" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="100%" stopColor="#CA8A04" />
              </linearGradient>
              <linearGradient id="starFacetBL" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#CA8A04" />
                <stop offset="100%" stopColor="#EAB308" />
              </linearGradient>
              <linearGradient id="starFacetBR" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#92400E" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>

            {/* Symmetrical 4-point faceted diamond star with zero streaks */}
            <g>
              {/* Top Point */}
              <polygon points="50,4 50,50 38,42" fill="url(#starFacetTL)" />
              <polygon points="50,4 50,50 62,42" fill="url(#starFacetTR)" />
              {/* Right Point */}
              <polygon points="96,50 50,50 62,42" fill="url(#starFacetTR)" />
              <polygon points="96,50 50,50 62,58" fill="url(#starFacetBR)" />
              {/* Bottom Point */}
              <polygon points="50,96 50,50 62,58" fill="url(#starFacetBR)" />
              <polygon points="50,96 50,50 38,58" fill="url(#starFacetBL)" />
              {/* Left Point */}
              <polygon points="4,50 50,50 38,58" fill="url(#starFacetBL)" />
              <polygon points="4,50 50,50 38,42" fill="url(#starFacetTL)" />
              {/* Central Bright Diamond Core */}
              <circle cx="50" cy="50" r="3.5" fill="#FFFFFF" opacity="0.95" />
            </g>
          </svg>
        </div>
      </div>

      {/* Optional Presents Tag */}
      {showPresents && (
        <div className="flex items-center gap-2 translate-y-[3.5px] sm:translate-y-[4.5px]">
          <span className="text-[#333] font-mono">/</span>
          <span className="text-[#858585] font-mono text-[11px] tracking-widest hidden sm:inline-block">
            PRESENTS
          </span>
        </div>
      )}
    </div>
  )
}
