import React from 'react'
import { AnimatedHeading, FadeInOnScroll, ScrambleLabel } from './AnimatedHeading'

export default function Location() {
  const peakElevations = [
    { peak: 'NAINA PEAK (CHEENA PEAK)', height: '2,615 M', note: 'Highest Ridge & Panoramic Views' },
    { peak: 'TIFFIN TOP (DOROTHY SEAT)', height: '2,292 M', note: 'Terraced Oak & Pine Slopes' },
    { peak: 'SNOW VIEW POINT', height: '2,270 M', note: 'Vistas of Trishul & Nanda Devi' },
    { peak: 'NAINI LAKE BASIN', height: '1,938 M', note: 'Sacred Emerald Crescent Waterway' },
  ]

  const telemetry = [
    { label: 'ELEVATION', value: '2,084 M', detail: 'Himalayan Ridge' },
    { label: 'AIR PURITY', value: 'AQI 14', detail: 'Pure Alpine Air' },
    { label: 'FOREST COVER', value: '88%', detail: 'Deodar & Oak' },
    { label: 'CLIMATE', value: '12°–18°C', detail: 'Crisp Mountain Breeze' },
    { label: 'FLOW STATE', value: '10X', detail: 'Zero Noise Zone' },
  ]

  const pillars = [
    {
      num: '01',
      tag: 'ALPINE WATERS',
      title: 'THE EMERALD EYE OF NAINI',
      desc: 'A crescent-shaped jewel cradled between seven steep green ridges. At sunrise, golden light breaks over Naina Peak, reflecting misty pine slopes across crystal alpine waters that reset the tired developer mind.',
    },
    {
      num: '02',
      tag: 'HIGH PEAKS & MIST',
      title: 'ANCIENT DEODAR FORESTS',
      desc: 'Dense canopies of century-old Himalayan cedar, cypress, and weeping willows. The brisk, pine-scented breeze sweeps through the villa windows, filling your lungs with pure mountain oxygen as you architect systems.',
    },
    {
      num: '03',
      tag: 'DEEP WORK SILENCE',
      title: 'RADICAL COGNITIVE CLARITY',
      desc: 'Free from the deafening sirens, traffic jams, and artificial rush of tech hubs. Nainital offers profound mountain stillness where complex algorithms, systems architecture, and creative visions become effortless to solve.',
    },
    {
      num: '04',
      tag: 'STARRY NIGHTS',
      title: 'MIDNIGHT COMMITS & BONFIRES',
      desc: 'When the Himalayan night settles, fog rolls across the valley and starlight illuminates the lake. Hackers huddle around crackling outdoor hearths with steaming mugs of pahadi chai, turning wild concepts into working software.',
    },
  ]

  return (
    <section id="nainital" className="relative w-full py-28 px-6 md:px-12 bg-[#F1EEE7] text-[#080808] overflow-hidden">
      {/* Subtle Topographical Background Pattern */}
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#080808_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="editorial-container relative z-10">
        {/* Section Label Header (Light Theme) */}
        <div className="flex items-center gap-6 font-mono text-xs tracking-widest text-[#666] mb-12">
          <span className="text-[#A51D1D] font-bold">[04]</span>
          <ScrambleLabel
            text="LOCATION GEOGRAPHY // ALPINE SANCTUARY"
            className="uppercase font-semibold tracking-widest"
          />
          <div className="flex-1 h-[1px] bg-[rgba(8,8,8,0.15)]" />
          <span className="text-[11px] font-mono text-[#555] hidden sm:inline">
            29.3919° N, 79.4542° E &bull; KUMAON HIMALAYAS
          </span>
        </div>

        {/* Big Editorial Headline */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline border-b-2 border-[#080808] pb-6">
            <AnimatedHeading
              as="h2"
              className="font-display text-[clamp(3.5rem,10vw,10rem)] leading-[0.85] tracking-[-0.02em] uppercase text-[#080808]"
            >
              NAINITAL
            </AnimatedHeading>
            <span className="font-display text-[clamp(1.75rem,3.5vw,3.5rem)] text-[#A51D1D] tracking-tight uppercase">
              UTTARAKHAND
            </span>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 font-mono text-xs sm:text-sm tracking-[0.25em] text-[#555] mt-4 uppercase">
            <span>THE SACRED EMERALD BASIN OF THE KUMAON HILLS</span>
            <span className="text-[#A51D1D] font-bold">ALTITUDE: 2,084 METERS</span>
          </div>
        </div>

        {/* Sensory Introduction Paragraph */}
        <FadeInOnScroll className="max-w-4xl mb-12">
          <p className="font-sans text-lg sm:text-xl md:text-2xl text-[#222] font-normal leading-relaxed">
            Perched high above the plains in the Kumaon Himalayas, Nainital is a breathtaking realm of tranquil emerald waters, rolling mountain mist, and timeless colonial estates. Surrounded by towering pine-covered peaks, it provides an unmatched haven where nature's grandeur awakens your highest creative intellect.
          </p>
        </FadeInOnScroll>

        {/* Clean Scenic Artwork Canvas (Uncluttered, showcasing illustration) */}
        <FadeInOnScroll delay={0.1} className="relative w-full overflow-hidden bg-[#E5DED2] border border-[rgba(8,8,8,0.2)] shadow-xl mb-6 group">
          <div className="w-full max-h-[660px] overflow-hidden">
            <img
              src="/assets/nainital_editorial.png"
              onError={(e) => {
                e.currentTarget.src = '/assets/asset_a_nainital_lake.jpg'
              }}
              alt="Nainital Emerald Lake and Himalayan Peaks Landscape"
              className="w-full h-full object-cover block filter contrast-[1.04] scale-[1.01] group-hover:scale-[1.025] transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>

          {/* Clean Editorial Caption Bar */}
          <div className="p-3 sm:p-4 bg-[#080808] text-[#F1EEE7] flex flex-wrap justify-between items-center font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C52B2B]" />
              <span className="font-bold text-[#F1EEE7]">MAP &amp; TOPOGRAPHY:</span>
              <span className="text-[#B5B1A8] hidden sm:inline">NAINI LAKE &bull; MALL ROAD &bull; KUMAON RANGE</span>
            </div>
            <span className="text-[#A51D1D] font-semibold">29.3919° N, 79.4542° E</span>
          </div>
        </FadeInOnScroll>

        {/* Peak Elevations Bar (Clean, readable, dedicated section) */}
        <FadeInOnScroll delay={0.12} className="w-full mb-6 bg-[#080808] text-[#F1EEE7] p-5 sm:p-6 border-l-4 border-[#A51D1D] shadow-md">
          <div className="font-mono text-xs text-[#A51D1D] font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
            <span>// HIMALAYAN PEAK ELEVATIONS &amp; LANDMARKS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono">
            {peakElevations.map((p, idx) => (
              <div key={idx} className="flex flex-col border-t border-[rgba(241,238,231,0.12)] pt-3">
                <span className="text-xs text-[#B5B1A8] uppercase tracking-wider mb-1">
                  {p.peak}
                </span>
                <span className="font-display text-2xl text-[#C52B2B] tracking-wide mb-0.5">
                  {p.height}
                </span>
                <span className="font-sans text-[11px] text-[#858585]">
                  {p.note}
                </span>
              </div>
            ))}
          </div>
        </FadeInOnScroll>

        {/* Alpine Atmosphere Telemetry Strip */}
        <FadeInOnScroll delay={0.15} className="w-full mb-16 bg-[#E5DED2] border border-[rgba(8,8,8,0.15)] p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {telemetry.map((t, idx) => (
            <div key={idx} className="flex flex-col border-l-2 border-[#A51D1D] pl-3">
              <span className="font-mono text-[10px] tracking-widest text-[#666] uppercase">
                {t.label}
              </span>
              <strong className="font-display text-xl sm:text-2xl text-[#080808] my-0.5">
                {t.value}
              </strong>
              <span className="font-sans text-[11px] text-[#555]">
                {t.detail}
              </span>
            </div>
          ))}
        </FadeInOnScroll>

        {/* 4-Column Rich Editorial Storytelling Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
          {pillars.map((pillar, idx) => (
            <FadeInOnScroll
              key={pillar.num}
              delay={idx * 0.06}
              className="group flex flex-col justify-between p-6 bg-[#EBE5DB] border border-[rgba(8,8,8,0.12)] hover:border-[#A51D1D] hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="flex justify-between items-baseline font-mono mb-4">
                  <span className="text-[#A51D1D] font-bold text-sm sm:text-base">
                    [{pillar.num}]
                  </span>
                  <span className="text-[10px] tracking-widest text-[#777] uppercase">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-[#080808] mb-3 uppercase tracking-wide group-hover:text-[#A51D1D] transition-colors">
                  {pillar.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#444] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[rgba(8,8,8,0.1)] flex items-center gap-2 font-mono text-[10px] text-[#777] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A51D1D]" />
                <span>RESIDENCY GEOGRAPHY</span>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
