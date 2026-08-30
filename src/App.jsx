import React, { useState } from 'react'
import { useLenis } from './hooks/useLenis'
import { useAtmosphereAudio } from './hooks/useAtmosphereAudio'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Architecture from './components/Architecture'
import DisplayAwakening from './components/DisplayAwakening'
import BattlefieldThemes from './components/BattlefieldThemes'
import Immersion from './components/Immersion'
import Location from './components/Location'
import ResidencyHQ from './components/ResidencyHQ'
import ResidencyCycle from './components/ResidencyCycle'
import VisualArchive from './components/VisualArchive'
import Participants from './components/Participants'
import Specifications from './components/Specifications'
import ApplicationCTA from './components/ApplicationCTA'
import ApplicationModal from './components/ApplicationModal'
import Footer from './components/Footer'

export default function App() {
  // Initialize Lenis smooth scroll with GSAP ScrollTrigger sync
  useLenis()

  // Atmospheric audio synthesizer hook
  const { isPlaying: isPlayingAudio, toggleAudio: onToggleAudio } = useAtmosphereAudio()

  // Registration modal state
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F1EEE7] overflow-x-hidden selection:bg-[#A51D1D] selection:text-white">
      {/* Halftone & Paper Grain Noise Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Navigation Header */}
      <Navigation
        onOpenRegister={() => setIsModalOpen(true)}
        isPlayingAudio={isPlayingAudio}
        onToggleAudio={onToggleAudio}
      />

      {/* Main Scroll Content Stream */}
      <main id="app" className="relative w-full">
        {/* 00 / HERO */}
        <Hero />

        {/* 01 / ARCHITECTURE */}
        <Architecture />

        {/* 02 / DISPLAY AWAKENING (HERO PINNED SCROLL ANIMATION) */}
        <DisplayAwakening />

        {/* 03 / ROUND 01 — THEMES: CHOOSE YOUR BATTLEFIELD */}
        <BattlefieldThemes onOpenRegister={() => setIsModalOpen(true)} />

        {/* 04 / IMMERSION */}
        <Immersion />

        {/* 04 / LOCATION */}
        <Location />

        {/* 05 / THE RESIDENCY HQ */}
        <ResidencyHQ />

        {/* 06 / THE RESIDENCY CYCLE */}
        <ResidencyCycle />

        {/* 07 / VISUAL ARCHIVE & ARTIFACTS */}
        <VisualArchive />

        {/* 08 / TARGET PARTICIPANTS */}
        <Participants />

        {/* 09 / EVENT SPECIFICATIONS */}
        <Specifications />

        {/* 10 / APPLICATION CALL */}
        <ApplicationCTA onOpenRegister={() => setIsModalOpen(true)} />

        {/* FOOTER */}
        <Footer />
      </main>

      {/* Interactive Registration Modal */}
      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
