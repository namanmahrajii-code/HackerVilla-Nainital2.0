import React from 'react'

export default function VyronexLogo({ className = 'h-7 sm:h-8', showPresents = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Self-contained Vyronex Logo Container */}
      <div className={`relative inline-block ${className} select-none group cursor-default`}>
        {/* 1. Base Vyronex Logo Image (Metallic Silver Left Chevron + Electric Blue Right Chevron + Typography) */}
        <img
          src="/assets/vyronex_horizontal.png"
          alt="Vyronex Official Logo"
          className="h-full w-auto block object-contain filter drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
          draggable={false}
        />

        {/* 2. High-Voltage Electric Blue & Cyan Plasma Surge Overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/assets/vyronex_electric_glow.png"
            alt=""
            aria-hidden="true"
            className="h-full w-auto block object-contain animate-thunder-surge mix-blend-screen opacity-90 group-hover:brightness-150 transition-all duration-300"
            draggable={false}
          />
        </div>

        {/* 3. Crackling SVG Lightning Bolt Arc over the Blue Chevron */}
        <div className="absolute inset-0 pointer-events-none">
          <svg
            viewBox="0 0 959 160"
            className="w-full h-full filter drop-shadow-[0_0_8px_#00F0FF] drop-shadow-[0_0_16px_#38BDF8]"
          >
            {/* Primary Lightning Arc across the blue chevron (around x=95-170, y=15-145) */}
            <path
              d="M 125,20 L 110,55 L 138,65 L 118,105 L 150,112 L 130,145"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-lightning-bolt"
            />
            {/* Secondary Fork Branch */}
            <path
              d="M 110,55 L 85,72 L 95,88"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-lightning-bolt"
              style={{ animationDelay: '0.15s' }}
            />
            {/* Lightning Zap across 'EX' in VYRONEX */}
            <path
              d="M 765,65 L 790,60 L 820,70 L 855,62 L 890,75 L 930,68"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-lightning-bolt"
              style={{ animationDelay: '0.4s' }}
            />
          </svg>
        </div>

        {/* 4. High-Energy Sparks and Electrical Arcs */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top Spark */}
          <div
            className="absolute w-1.5 h-1.5 bg-[#FFFFFF] rounded-full animate-spark-jump shadow-[0_0_10px_#00F0FF]"
            style={{ top: '15%', left: '13%' }}
          />
          {/* Middle Spark */}
          <div
            className="absolute w-2 h-2 bg-[#38BDF8] rounded-full animate-spark-jump shadow-[0_0_12px_#38BDF8]"
            style={{ top: '50%', left: '15%', animationDelay: '0.3s' }}
          />
          {/* Lower Spark */}
          <div
            className="absolute w-1.5 h-1.5 bg-[#00F0FF] rounded-full animate-spark-jump shadow-[0_0_10px_#00F0FF]"
            style={{ top: '80%', left: '18%', animationDelay: '0.6s' }}
          />
          {/* Text 'EX' Spark */}
          <div
            className="absolute w-1.5 h-1.5 bg-[#FFFFFF] rounded-full animate-spark-jump shadow-[0_0_10px_#38BDF8]"
            style={{ top: '45%', left: '88%', animationDelay: '0.9s' }}
          />
        </div>
      </div>

      {/* Optional Presents Tag */}
      {showPresents && (
        <div className="flex items-center gap-2">
          <span className="text-[#333] font-mono">/</span>
          <span className="text-[#858585] font-mono text-[11px] tracking-widest hidden sm:inline-block">
            PRESENTS
          </span>
        </div>
      )}
    </div>
  )
}
