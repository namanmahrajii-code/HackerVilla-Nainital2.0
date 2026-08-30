import React, { useRef, useState, useEffect, useCallback } from 'react'
import { ScrambleLabel } from './AnimatedHeading'

export default function VisualArchive() {
  const containerRef = useRef(null)
  const stageRef = useRef(null)
  const isDraggingRef = useRef(false)
  const startXRef = useRef(0)
  const lastXRef = useRef(0)

  const [is3DActive, setIs3DActive] = useState(false)
  const [rotation, setRotation] = useState(0)
  const targetRotationRef = useRef(0)
  const currentRotationRef = useRef(0)
  const rafIdRef = useRef(null)
  const [radius, setRadius] = useState(480)

  // Scroll animation state for Kumaoni Folk Art illustration
  const artContainerRef = useRef(null)
  const [artScrollProgress, setArtScrollProgress] = useState(0.5)

  useEffect(() => {
    const handleScroll = () => {
      if (!artContainerRef.current) return
      const rect = artContainerRef.current.getBoundingClientRect()
      const winHeight = window.innerHeight
      const progress = Math.max(0, Math.min(1, (winHeight - rect.top) / (winHeight + rect.height)))
      setArtScrollProgress(progress)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const plates = [
    {
      id: '01.A',
      title: 'KUMAONI TEXTILES & WEAVING',
      subtitle: 'HERITAGE // HANDLOOM & WOOLENS',
      image: '/assets/nainital_shops.png',
      fallbackImage: '/assets/asset_e_market.jpg',
      story: 'The rich tactile soul of Nainital and the Kumaon hills. Local artisans craft authentic hand-loomed pashmina shawls, Himalayan tweed jackets, sheep wool carpets, and vibrant dyed stoles — preserving centuries of Himalayan textile traditions.',
      telemetry: 'CRAFT: HANDLOOM WOOLENS &bull; ORIGIN: KUMAON VALLEY &bull; TEXTURE: FINE ALPACA & PASHMINA',
      badge: 'HERITAGE TEXTILE',
      tag: 'TEXTILE & WEAVE',
    },
    {
      id: '02.B',
      title: 'BHOTIA TIBETAN MARKET',
      subtitle: 'CULTURE // HIMALAYAN BAZAAR',
      image: '/assets/asset_e_market.jpg',
      fallbackImage: '/assets/nainital_shops.png',
      story: 'The vibrant cultural heartbeat of Nainital nestled against green slopes. Hackers stroll through colorful open-air stalls filled with Kumaoni handicrafts, handwoven shawls, momos, and aromatic spiced chai — recharging between deep coding sprints.',
      telemetry: 'LOCATION: TALLITAL FLATS &bull; ELEV: 1,940M &bull; VIBE: COLORFUL BAZAAR',
      badge: 'BAZAAR CHRONICLE',
      tag: 'MARKET STREET',
    },
    {
      id: '03.C',
      title: 'EYE OF NAINI LAKE',
      subtitle: 'TOPOLOGICAL ALPINE BASIN',
      image: '/assets/nainital_aerial.png',
      fallbackImage: '/assets/asset_a_nainital_lake.jpg',
      story: 'A breathtaking emerald crescent sculpted directly into the Kumaon Himalayas. Nested between seven towering ridges, this sacred mountain basin reflects shifting alpine clouds and deep indigo skies.',
      telemetry: 'COORDS: 29.3919° N, 79.4542° E &bull; DEPTH: 27.3M &bull; WATERS: EMERALD',
      badge: 'TOPOLOGY // 2,084M',
      tag: 'LAKE EMBANKMENT',
    },
    {
      id: '04.D',
      title: 'MALL ROAD AT 02:00 AM',
      subtitle: 'POST-COMMIT PROMENADE WALK',
      image: '/assets/nainital_night.png',
      fallbackImage: '/assets/asset_e_market.jpg',
      story: 'When nocturnal sprint sessions pause, hackers step out into the ethereal silence of Mall Road. Vintage amber streetlamps cast shimmering golden trails across the dark glassy surface of the lake, while mountain mist drifts silently off the slopes.',
      telemetry: 'TIME: 02:00 AM &bull; TEMP: 9°C &bull; LAKE REFLECTIONS: AMBER &bull; SILENCE: ABSOLUTE',
      badge: 'NOCTURNAL VIBE',
      tag: 'MIDNIGHT WALK',
    },
    {
      id: '05.E',
      title: 'LAKESIDE PROMENADE',
      subtitle: 'DAWN RECHARGE & REFLECTION',
      image: '/assets/nainital_promenade.png',
      fallbackImage: '/assets/asset_a_nainital_lake.jpg',
      story: 'Dawn breaks over the Kumaon ridges, casting gentle pastel hues across the waterfront promenade. Wooden rowing skiffs sway gently on the calm water, offering a peaceful walking meditation before daily build standups.',
      telemetry: 'DAWN: 06:15 AM &bull; LIGHT: PASTEL ALPINE &bull; CLARITY: OPTIMAL',
      badge: 'DAWN RECHARGE',
      tag: 'ALPINE DAWN',
    },
    {
      id: '06.F',
      title: 'HIMALAYAN CEDAR & CRAFT',
      subtitle: 'KUMAONI HERITAGE & TEXTURE',
      image: '/assets/nainital_shops.png',
      fallbackImage: '/assets/asset_e_market.jpg',
      story: 'The warm soul of Uttarakhand mountain culture. Hand-loomed wool shawls, carved cedarwood artifacts, and bustling hillside market lanes infuse the high-tech residency with rich tactile heritage and authenticity.',
      telemetry: 'HERITAGE: KUMAON &bull; ESSENCE: CEDAR &amp; PINE &bull; CRAFT: TIMELESS',
      badge: 'ALPINE CRAFT',
      tag: 'WOOD & STONE',
    },
    {
      id: '07.G',
      title: 'CRESCENT BASIN RETREAT',
      subtitle: 'SANCTUARY // MISTY RIDGES',
      image: '/assets/nainital_editorial.png',
      fallbackImage: '/assets/asset_a_nainital_lake.jpg',
      story: 'Surrounded by ancient deodars and high mountain passes, the entire Nainital valley forms a sheltered sanctuary for deep technological breakthroughs and lifelong creative connections.',
      telemetry: 'RIDGE: KUMAON HIMALAYAS &bull; AIR AQI: 14 &bull; FOCUS: UNRESTRICTED',
      badge: 'SANCTUARY PANORAMA',
      tag: 'SANCTUARY VIEW',
    },
  ]

  const totalPlates = plates.length
  const angleStep = 360 / totalPlates

  // Calculate dynamic radius according to screen width
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth
      if (w < 480) {
        setRadius(220)
      } else if (w < 768) {
        setRadius(310)
      } else if (w < 1024) {
        setRadius(390)
      } else {
        setRadius(500)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Smooth 60fps animation loop with spring lerping
  useEffect(() => {
    let prev = performance.now()
    const loop = (now) => {
      const dt = Math.min((now - prev) / 1000, 0.1)
      prev = now

      // Smooth lerp towards target rotation
      const diff = targetRotationRef.current - currentRotationRef.current
      currentRotationRef.current += diff * Math.min(1, dt * 10)

      setRotation(currentRotationRef.current)
      rafIdRef.current = requestAnimationFrame(loop)
    }

    rafIdRef.current = requestAnimationFrame(loop)
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current)
    }
  }, [])

  // Wheel listener: Only captures scroll when is3DActive is true
  useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl) return

    const onWheel = (e) => {
      if (!is3DActive) {
        // Let page scroll naturally when not in 3D active mode!
        return
      }

      // 3D mode is active: prevent page scroll and spin 3D cylinder
      e.preventDefault()
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      targetRotationRef.current -= delta * 0.22
    }

    stageEl.addEventListener('wheel', onWheel, { passive: false })
    return () => stageEl.removeEventListener('wheel', onWheel)
  }, [is3DActive])

  // Global click outside & keyboard controls to release 3D mode
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIs3DActive(false)
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIs3DActive(false)
      }
      if (is3DActive) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          targetRotationRef.current -= angleStep
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          targetRotationRef.current += angleStep
        }
      }
    }

    window.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [is3DActive, angleStep])

  // Mouse & Touch Drag handlers for smooth 3D rotation
  const handleDragStart = (clientX) => {
    isDraggingRef.current = true
    startXRef.current = clientX
    lastXRef.current = clientX
  }

  const handleDragMove = (clientX) => {
    if (!isDraggingRef.current) return
    const delta = clientX - lastXRef.current
    lastXRef.current = clientX
    targetRotationRef.current += delta * 0.4
  }

  const handleDragEnd = () => {
    isDraggingRef.current = false
  }

  // Rotate to specific plate index
  const rotateToPlate = useCallback((index) => {
    setIs3DActive(true)
    const currentRot = targetRotationRef.current
    const targetBase = -index * angleStep
    // Find nearest equivalent angle to minimize rotation distance
    const currentAngle = currentRot % 360
    let diff = (targetBase - currentAngle) % 360
    if (diff > 180) diff -= 360
    if (diff < -180) diff += 360
    targetRotationRef.current = currentRot + diff
  }, [angleStep])

  // Next / Prev step rotation
  const rotateStep = (direction) => {
    setIs3DActive(true)
    if (direction === 'next') {
      targetRotationRef.current -= angleStep
    } else {
      targetRotationRef.current += angleStep
    }
  }

  // Calculate current active front-facing plate index
  const rawActiveIndex = Math.round(-rotation / angleStep)
  const activeIndex = ((rawActiveIndex % totalPlates) + totalPlates) % totalPlates
  const activePlate = plates[activeIndex] || plates[0]

  // Release 3D active mode automatically if user scrolls past or away from the section
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.25) {
          setIs3DActive(false)
        }
      },
      { threshold: [0, 0.25, 0.5] }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  // Scroll down to the next section smooth function & release 3D focus
  const scrollToNextSection = () => {
    setIs3DActive(false)
    const nextEl = document.querySelector('#audience') || document.querySelector('#specs')
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={containerRef}
      id="archive"
      className="relative w-full bg-[#080808] text-[#F1EEE7] border-b border-[rgba(241,238,231,0.12)] py-16 md:py-24 px-4 sm:px-6 md:px-12 overflow-hidden select-none transition-colors duration-500"
    >
      {/* Ambient Radial Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full bg-[#A51D1D]/7 blur-[180px] pointer-events-none -z-0" />
      <div className="absolute top-10 right-10 w-[400px] h-[400px] rounded-full bg-[#C52B2B]/4 blur-[140px] pointer-events-none -z-0" />

      {/* Top Editorial Header & Scroll Down Bypass */}
      <div className="editorial-container w-full relative z-20 mb-8 md:mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[rgba(241,238,231,0.1)] pb-4">
          <div className="flex items-center gap-4">
            <span className="text-[#C52B2B] font-bold font-mono text-sm">[07]</span>
            <ScrambleLabel
              text="VISUAL ARCHIVE // 3D TEXTURE & TEXTILE CYLINDER"
              className="font-mono text-xs uppercase tracking-widest text-[#B5B1A8]"
            />
          </div>

          {/* Quick Actions Header: 3D Mode Toggle & Scroll Down Shortcut */}
          <div className="flex items-center gap-4 sm:gap-6 font-mono text-xs">
            {/* Scroll Down To Next Section Button */}
            <button
              onClick={scrollToNextSection}
              aria-label="Scroll down to next section"
              className="group flex items-center gap-2 px-3.5 py-1.5 bg-[#121212] border border-[rgba(241,238,231,0.18)] hover:border-[#C52B2B] hover:bg-[#1A1A1A] text-[#F1EEE7] transition-all cursor-pointer shadow-sm text-[11px]"
            >
              <span className="text-[#C52B2B] group-hover:translate-y-0.5 transition-transform font-bold">&darr;</span>
              <span className="tracking-wider">SCROLL DOWN</span>
            </button>

            {/* Mode Indicator Badge */}
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  is3DActive ? 'bg-[#C52B2B] animate-ping' : 'bg-[#555]'
                }`}
              />
              <span className="text-[#888] hidden md:inline uppercase text-[10px] tracking-widest">
                {is3DActive ? '3D SCROLL ACTIVE' : 'NORMAL SCROLL'}
              </span>
            </div>
          </div>
        </div>

        {/* Section Headline & Interaction Guide */}
        <div className="mt-6 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4">
          <div>
            <div className="font-mono text-xs tracking-widest text-[#C52B2B] uppercase mb-1.5 flex items-center gap-2">
              <span>✦ HIMALAYAN HERITAGE, HANDLOOMS & TOPOGRAPHY</span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.9] tracking-[-0.01em] uppercase text-[#F1EEE7]">
              THE TEXTURE OF <span className="text-[#A51D1D]">NAINITAL.</span>
            </h2>
          </div>

          {/* Interactive State HUD Badge */}
          <div className="flex flex-wrap items-center gap-3">
            {is3DActive ? (
              <button
                onClick={() => setIs3DActive(false)}
                className="flex items-center gap-2 px-4 py-2 bg-[#A51D1D]/20 border border-[#C52B2B] text-[#F1EEE7] text-xs font-mono tracking-widest uppercase hover:bg-[#A51D1D]/40 transition-all cursor-pointer animate-hud-pulse"
              >
                <span>✕ RELEASE 3D MODE (RESUME PAGE SCROLL)</span>
                <span className="text-[10px] text-[#C52B2B] bg-[#080808] px-1.5 py-0.5 border border-[#C52B2B]/40">ESC</span>
              </button>
            ) : (
              <button
                onClick={() => setIs3DActive(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#121212] border border-[rgba(241,238,231,0.2)] hover:border-[#C52B2B] hover:bg-[#181818] text-[#B5B1A8] hover:text-[#F1EEE7] text-xs font-mono tracking-widest uppercase transition-all cursor-pointer"
              >
                <span className="text-[#C52B2B]">✦</span>
                <span>CLICK PHOTO TO ENGAGE 3D SCROLL</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Kumaoni Folk Art Animated Showcase (Cut-out transparent illustration with scroll animation) */}
      <div
        ref={artContainerRef}
        className="editorial-container w-full relative z-20 my-8 md:my-12 overflow-hidden bg-[#0A0A0A] border border-[rgba(241,238,231,0.14)] p-6 md:p-10 shadow-2xl rounded-sm group transition-all duration-500 hover:border-[#C52B2B]/40"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Editorial Info */}
          <div className="flex-1 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#A51D1D]/15 border border-[#C52B2B]/40 text-[#C52B2B] font-mono text-[11px] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C52B2B] animate-pulse" />
              <span>KUMAONI FOLK ART & HERITAGE WEAVING</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F1EEE7] uppercase tracking-wide leading-tight">
              TRADITIONAL HIMALAYAN <span className="text-[#C52B2B]">FOLK TROUPE</span> & TEXTILES
            </h3>

            <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed max-w-xl">
              Illustrating centuries of Kumaoni mountain soul — from handcrafted vibrant handloom woolens and pashminas to traditional Himalayan musicians playing the turhi horn, bagpipe, and dhol in mountain celebrations.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2 font-mono text-[10px] text-[#888] uppercase tracking-widest">
              <span className="px-2.5 py-1 bg-[#141414] border border-[rgba(241,238,231,0.1)] text-[#C52B2B]">✦ HANDLOOM WEAVING</span>
              <span className="px-2.5 py-1 bg-[#141414] border border-[rgba(241,238,231,0.1)] text-[#B5B1A8]">✦ FOLK TROUPE</span>
              <span className="px-2.5 py-1 bg-[#141414] border border-[rgba(241,238,231,0.1)] text-[#B5B1A8]">✦ NAINITAL HERITAGE</span>
            </div>
          </div>

          {/* Right Animated Artwork Display (Background removed, animated on scroll) */}
          <div className="relative flex-1 flex items-center justify-center min-h-[280px] sm:min-h-[340px] w-full max-w-[540px] overflow-hidden">
            {/* Dynamic Ambient Crimson/Orange Glow backdrop */}
            <div className="absolute w-[300px] h-[300px] rounded-full bg-[#A51D1D]/15 blur-[70px] pointer-events-none" />
            <div className="absolute w-[220px] h-[220px] rounded-full bg-[#D48D1D]/10 blur-[60px] pointer-events-none -bottom-5" />

            {/* Cutout Image with Scroll Driven Parallax & Float Animation */}
            <div
              className="relative z-10 w-full flex items-center justify-center transition-transform duration-300 ease-out"
              style={{
                transform: `translateY(${(0.5 - artScrollProgress) * 60}px) scale(${0.92 + artScrollProgress * 0.12}) rotate(${(artScrollProgress - 0.5) * 3}deg)`,
              }}
            >
              <img
                src="/assets/kumaoni_folk_art.png"
                alt="Kumaoni Folk Dancers and Musicians Traditional Art"
                className="w-full max-w-[460px] h-auto object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.95)] hover:drop-shadow-[0_25px_50px_rgba(197,43,43,0.35)] transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            {/* Floating Badge Label */}
            <div className="absolute bottom-2 right-2 z-20 bg-[#080808]/90 border border-[#C52B2B]/50 px-2.5 py-1 font-mono text-[10px] text-[#F1EEE7] tracking-widest uppercase backdrop-blur-md">
              SCROLL ANIMATED ARTWORK
            </div>
          </div>
        </div>
      </div>

      {/* 3D Revolving Cylinder Stage */}
      <div
        ref={stageRef}
        onClick={() => !is3DActive && setIs3DActive(true)}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
        className={`relative w-full max-w-[1300px] mx-auto h-[440px] sm:h-[500px] md:h-[560px] perspective-3d-stage flex items-center justify-center cursor-${
          is3DActive ? 'grab active:cursor-grabbing' : 'pointer'
        } transition-all duration-500 my-4`}
      >
        {/* Subtle Cyber Focus Ring Backdrop */}
        <div
          className={`absolute inset-0 border transition-all duration-500 pointer-events-none rounded-sm ${
            is3DActive
              ? 'border-[#C52B2B]/30 ring-active-glow bg-[#080808]/40'
              : 'border-[rgba(241,238,231,0.04)] bg-transparent'
          }`}
        >
          {/* Cybernetic HUD Corner Crosshairs */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#C52B2B]" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#C52B2B]" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#C52B2B]" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#C52B2B]" />

          {/* Active 3D Orbit Helper overlay */}
          {is3DActive && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-[#C52B2B] bg-[#080808]/90 px-3 py-1 border border-[#C52B2B]/40 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C52B2B] animate-pulse" />
              <span>3D ORBIT ENGAGED &bull; SCROLL WHEEL OR DRAG TO ROTATE CIRCLE</span>
            </div>
          )}

          {!is3DActive && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-[#888] bg-[#080808]/85 px-3 py-1 border border-[rgba(241,238,231,0.1)] uppercase flex items-center gap-2">
              <span>✦ CLICK ANY IMAGE TO ACTIVATE 3D ROTATION</span>
            </div>
          )}
        </div>

        {/* 3D Rotating Cylinder Ring Container */}
        <div
          className="relative w-full h-full flex items-center justify-center preserve-3d will-change-transform"
          style={{
            transform: 'translateZ(0px)',
          }}
        >
          {plates.map((plate, index) => {
            const baseAngle = index * angleStep
            const cardAngle = (baseAngle + rotation) % 360
            const normalizedAngle = ((cardAngle + 180) % 360) - 180 // [-180, 180]
            const rad = (normalizedAngle * Math.PI) / 180
            const cosVal = Math.cos(rad)

            const isFront = Math.abs(normalizedAngle) < 35
            const isBack = cosVal < -0.2

            // Calculate 3D card scale, opacity, blur, and lighting depth
            const scale = Math.max(0.65, 0.72 + 0.33 * Math.max(0, cosVal))
            const opacity = Math.max(0.2, (cosVal + 1.1) / 2.1)
            const zIndex = Math.round((cosVal + 1) * 500)
            const brightness = Math.max(0.35, 0.45 + 0.6 * Math.max(0, cosVal))
            const blur = isFront ? 0 : Math.max(0, (1 - cosVal) * 2.5)

            return (
              <div
                key={plate.id}
                onClick={(e) => {
                  e.stopPropagation()
                  rotateToPlate(index)
                }}
                className={`absolute w-[270px] sm:w-[320px] md:w-[380px] h-[340px] sm:h-[400px] md:h-[460px] preserve-3d transition-[box-shadow,border-color] duration-300 ${
                  isFront
                    ? 'border border-[#C52B2B] shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_35px_rgba(165,29,29,0.3)] ring-1 ring-[#C52B2B]/40'
                    : 'border border-[rgba(241,238,231,0.12)] shadow-[0_15px_35px_rgba(0,0,0,0.8)]'
                } bg-[#101010] p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden select-none`}
                style={{
                  transform: `rotateY(${baseAngle + rotation}deg) translateZ(${radius}px) scale(${scale})`,
                  opacity: opacity,
                  zIndex: zIndex,
                  filter: `brightness(${brightness}) blur(${blur}px)`,
                  pointerEvents: isBack ? 'none' : 'auto',
                }}
              >
                {/* Visual Corner Crosshairs */}
                <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#C52B2B]" />
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#C52B2B]" />
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#C52B2B]" />
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#C52B2B]" />

                {/* Card Top Image View */}
                <div className="relative w-full h-[180px] sm:h-[230px] md:h-[270px] overflow-hidden bg-[#080808]">
                  <img
                    src={plate.image}
                    onError={(e) => {
                      if (plate.fallbackImage) {
                        e.currentTarget.src = plate.fallbackImage
                      }
                    }}
                    alt={`${plate.title} — ${plate.subtitle}`}
                    className="w-full h-full object-cover block transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                    draggable={false}
                  />

                  {/* Overlaid Badges */}
                  <div className="absolute top-2.5 left-2.5 bg-[#080808]/90 backdrop-blur-md px-2 py-0.5 font-mono text-[9px] sm:text-[10px] tracking-widest text-[#F1EEE7] border-l-2 border-[#C52B2B]">
                    FIG {plate.id}
                  </div>
                  <div className="absolute top-2.5 right-2.5 bg-[#080808]/90 backdrop-blur-md px-2 py-0.5 font-mono text-[9px] sm:text-[10px] tracking-widest text-[#C52B2B] font-bold">
                    {plate.badge}
                  </div>

                  {/* Active Indicator Overlay */}
                  {isFront && (
                    <div className="absolute bottom-2 left-2 bg-[#C52B2B] text-black font-mono font-bold text-[9px] tracking-widest px-2 py-0.5">
                      ACTIVE FOCUS
                    </div>
                  )}
                </div>

                {/* Card Captions & Info */}
                <div className="mt-3 flex flex-col justify-between flex-1">
                  <div>
                    <div className="font-mono text-[9px] sm:text-[10px] tracking-widest text-[#C52B2B] uppercase mb-0.5">
                      {plate.subtitle}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl text-[#F1EEE7] uppercase tracking-wide leading-tight line-clamp-1">
                      {plate.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-xs text-[#A8A49C] leading-snug line-clamp-2 sm:line-clamp-3">
                      {plate.story}
                    </p>
                  </div>

                  {/* Bottom Mini Meta */}
                  <div className="mt-2 pt-2 border-t border-[rgba(241,238,231,0.08)] flex justify-between items-center font-mono text-[9px] text-[#777]">
                    <span className="tracking-wider text-[#A51D1D] font-bold">{plate.tag}</span>
                    <span className="text-[#C52B2B] font-bold">&rarr;</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Manual Left / Right Jump Arrow Controls */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            rotateStep('prev')
          }}
          aria-label="Rotate previous image"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 bg-[#101010]/85 border border-[rgba(241,238,231,0.2)] hover:border-[#C52B2B] hover:bg-[#181818] text-[#F1EEE7] flex items-center justify-center font-mono text-lg transition-all cursor-pointer shadow-lg backdrop-blur-md"
        >
          &larr;
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            rotateStep('next')
          }}
          aria-label="Rotate next image"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 bg-[#101010]/85 border border-[rgba(241,238,231,0.2)] hover:border-[#C52B2B] hover:bg-[#181818] text-[#F1EEE7] flex items-center justify-center font-mono text-lg transition-all cursor-pointer shadow-lg backdrop-blur-md"
        >
          &rarr;
        </button>
      </div>

      {/* Active Plate Telemetry Storyboard & Quick Selector */}
      <div className="editorial-container w-full relative z-20 mt-8">
        <div className="bg-[#121212] border border-[rgba(241,238,231,0.12)] p-4 sm:p-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-2xl">
          {/* Active Story Details */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-xs mb-1">
              <span className="text-[#C52B2B] font-bold">FIG {activePlate.id}</span>
              <span className="text-[#555]">/</span>
              <span className="text-[#F1EEE7] font-semibold tracking-wider uppercase">{activePlate.title}</span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed">
              {activePlate.story}
            </p>
            <div className="mt-2 font-mono text-[10px] text-[#777] tracking-wider uppercase">
              <span dangerouslySetInnerHTML={{ __html: activePlate.telemetry }} />
            </div>
          </div>

          {/* Quick Direct Dot Selectors & Scroll Down Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 self-stretch lg:self-auto justify-between border-t lg:border-t-0 pt-4 lg:pt-0 border-[rgba(241,238,231,0.08)]">
            {/* Direct Plate Buttons */}
            <div className="flex items-center gap-1.5">
              {plates.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => rotateToPlate(idx)}
                  aria-label={`Jump to ${p.title}`}
                  className={`h-7 px-2.5 font-mono text-[10px] transition-all cursor-pointer border ${
                    idx === activeIndex
                      ? 'bg-[#C52B2B] text-black border-[#C52B2B] font-bold'
                      : 'bg-[#181818] text-[#888] border-[rgba(241,238,231,0.1)] hover:border-[#C52B2B] hover:text-[#F1EEE7]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            {/* Scroll Down Trigger */}
            <button
              onClick={scrollToNextSection}
              className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] border border-[rgba(241,238,231,0.2)] hover:border-[#C52B2B] hover:bg-[#222] text-[#F1EEE7] text-xs font-mono tracking-widest uppercase transition-all cursor-pointer"
            >
              <span>NEXT: COHORT CRITERIA</span>
              <span className="text-[#C52B2B] font-bold">&darr;</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
