import React, { useState } from 'react'
import RewireLogo from './components/RewireLogo'
import Footer from './components/Footer'
import { ScrambleLabel } from './components/AnimatedHeading'
import {
  Sparkles,
  Building2,
  Cpu,
  Zap,
  Target,
  Users,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  Phone,
  MessageSquare,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Gift,
  Layers,
  Terminal,
  Compass,
  MapPin,
  Laptop,
  Flame,
  Award,
  Globe,
  Radio
} from 'lucide-react'

export default function SponsorsApp() {
  // Form State
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    partnershipType: [],
    estimatedBudget: 'Discuss / Custom',
    message: '',
  })
  const [copiedField, setCopiedField] = useState(null)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('ALL')
  const [selectedTechTab, setSelectedTechTab] = useState('CLOUD')

  // Copy helper
  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text)
    setCopiedField(fieldName)
    setTimeout(() => setCopiedField(null), 2500)
  }

  // Toggle partnership tags
  const toggleTag = (tag) => {
    setFormData((prev) => {
      const exists = prev.partnershipType.includes(tag)
      return {
        ...prev,
        partnershipType: exists
          ? prev.partnershipType.filter((t) => t !== tag)
          : [...prev.partnershipType, tag],
      }
    })
  }

  // Handle submit - launches preformatted mailto and shows confirmation
  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `[SPONSORSHIP INQUIRY] ${formData.companyName || 'Partnership'} // HackerVilla Nainital 2026`
    )
    const body = encodeURIComponent(
      `Hello HackerVilla Organizers,\n\n` +
      `We are interested in partnering with HackerVilla Nainital 2026.\n\n` +
      `ORGANIZATION: ${formData.companyName}\n` +
      `CONTACT PERSON: ${formData.contactName}\n` +
      `EMAIL: ${formData.email}\n` +
      `PHONE / WHATSAPP: ${formData.phone}\n` +
      `AREAS OF INTEREST: ${formData.partnershipType.join(', ') || 'General / Tier Discussion'}\n` +
      `ESTIMATED CONTRIBUTION / MODEL: ${formData.estimatedBudget}\n\n` +
      `DETAILS & PROPOSAL:\n${formData.message}\n\n` +
      `Looking forward to connecting.\n`
    )

    // Open mail client
    window.location.href = `mailto:dheerajkhetwal1599@gmail.com?subject=${subject}&body=${body}`
    setFormSubmitted(true)
  }

  // WhatsApp quick trigger
  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Dheeraj, I'm reaching out regarding Sponsorship & Partnership opportunities for HackerVilla Nainital 2026 on behalf of ${formData.companyName || 'our company'}. Let's discuss!`
    )
    window.open(`https://wa.me/917417592469?text=${text}`, '_blank')
  }

  // 18 Ways data with categories
  const waysData = [
    { id: '01', title: 'CASH / FINANCIAL', desc: 'Direct monetary support to fuel hacker accommodation, prizes, logistics, and production.', cat: 'FINANCIAL' },
    { id: '02', title: 'FOOD', desc: 'Meals, breakfast, energy snacks, and midnight fuel for 36-hour sprint hackers.', cat: 'LOGISTICS' },
    { id: '03', title: 'BEVERAGE', desc: 'Continuous Himalayan tea, specialty coffee, energy drinks, and hydration bars.', cat: 'LOGISTICS' },
    { id: '04', title: 'ON-GROUND ACTIVATION', desc: 'Branded booths, VR/AR kiosks, interactive developer playgrounds in the villa grounds.', cat: 'EXPERIENCE' },
    { id: '05', title: 'TECHNOLOGY / HARDWARE', desc: 'Keyboards, testing laptops, GPUs, sensors, monitors, and dev peripherals.', cat: 'TECH' },
    { id: '06', title: 'CLOUD / COMPUTE', desc: 'Cloud credits, VM instances, object storage, serverless compute, and DB clusters.', cat: 'TECH' },
    { id: '07', title: 'API / SOFTWARE', desc: 'Developer tool access, API licenses, testing suites, SDK integration, and analytics.', cat: 'TECH' },
    { id: '08', title: 'AI / GPU', desc: 'Inference credits, foundation model access, LLM fine-tuning compute, and vector DBs.', cat: 'TECH' },
    { id: '09', title: 'PRIZE / REWARD', desc: 'Cash bounties, high-end consumer hardware, gaming consoles, and gift vouchers.', cat: 'FINANCIAL' },
    { id: '10', title: 'GOODIES / MERCH', desc: 'Custom oversized builder hoodies, hacker tees, custom tote bags, pins, and sticker packs.', cat: 'EXPERIENCE' },
    { id: '11', title: 'INTERNET / CONNECTIVITY', desc: 'Dedicated high-speed fiber lines, failover starlink/mesh backup, low-latency routers.', cat: 'INFRA' },
    { id: '12', title: 'INFRASTRUCTURE', desc: 'Power backup generators, audio/visual stage rigs, lighting, and ergonomic furniture.', cat: 'INFRA' },
    { id: '13', title: 'TRAVEL / MOBILITY', desc: 'Chartered bus transit from Delhi/NCR to Nainital hills and local convoy shuttles.', cat: 'LOGISTICS' },
    { id: '14', title: 'STAY / HOSPITALITY', desc: 'Luxury heritage villa booking, mountain cabins, sleeping pods, and wellness perks.', cat: 'LOGISTICS' },
    { id: '15', title: 'RECRUITMENT / TALENT', desc: 'Fast-track engineering hiring, summer/fall internships, resume book access, and 1-on-1 interviews.', cat: 'TALENT' },
    { id: '16', title: 'COMMUNITY / DEVELOPER', desc: 'Co-branded marketing across university dev clubs, open-source communities, and discord servers.', cat: 'COMMUNITY' },
    { id: '17', title: 'CHALLENGE / TRACK', desc: 'Exclusive problem statement track with custom judging criteria and product evangelism.', cat: 'TECH' },
    { id: '18', title: 'STARTUP / PRODUCT', desc: 'Live beta testing, real-time stress testing, product feedback, and dev advocacy.', cat: 'EXPERIENCE' },
  ]

  const filteredWays = activeCategoryFilter === 'ALL'
    ? waysData
    : waysData.filter((w) => w.cat === activeCategoryFilter)

  // Tech categories
  const techCategories = {
    CLOUD: {
      title: 'CLOUD / COMPUTE',
      items: ['Cloud credits', 'GPU credits', 'Hosting & edge compute', 'Object storage & CDNs', 'Managed databases', 'Cloud dev environments (IDEs)'],
    },
    SOFTWARE: {
      title: 'API / SOFTWARE',
      items: ['AI APIs & endpoints', 'SaaS subscriptions & credits', 'Developer tooling & CI/CD', 'Automated testing suites', 'Product analytics & telemetry', 'Security & design tool licenses'],
    },
    HARDWARE: {
      title: 'HARDWARE & DEVICES',
      items: ['Laptops & testing machines', 'High refresh rate monitors', 'Mechanical keyboards & mice', 'Noise-canceling headphones', 'High-speed NVMe SSDs & drives', 'High-wattage power banks & adapters'],
    },
    AIGPU: {
      title: 'AI / GPU INFRASTRUCTURE',
      items: ['Foundation model token credits', 'Low-latency inference access', 'Dedicated GPU cluster time', 'Developer platform SDKs', 'AI evaluation & observability tooling', 'Dedicated technical mentor support'],
    },
  }

  // Tiers Data
  const tiers = [
    {
      name: 'PRESENTING PARTNER',
      tag: '■ [TITLE INTEGRATION]',
      type: 'Largest strategic contribution',
      desc: 'Highest-level event integration; co-branded as "HackerVilla Presented by [Your Brand]". Customized on-ground villa activation, keynote slot, and overarching ecosystem presence.',
      highlight: true,
      perks: [
        'Exclusive "Presented By" title integration across all online & on-ground assets',
        'Prime physical activation lounge in Nainital Villa',
        'Direct keynote / presentation to all finalists & judges',
        'Unrestricted talent access & direct hiring fast-track',
        'Dedicated challenge track + main prize pool branding',
      ],
    },
    {
      name: 'MAJOR FINANCIAL PARTNER',
      tag: '■ [DISCUSS]',
      type: 'Significant cash support',
      desc: 'High-visibility integration tied to an agreed primary event component (e.g. prize stage, grand dinner, or hacker gear).',
      highlight: false,
      perks: [
        'Prominent logo presence on stage, badges, livestream & website',
        'Dedicated booth or demo space at the villa',
        'Full participant resume database access',
        'Opportunity to host a sponsored workshop or lightning talk',
      ],
    },
    {
      name: 'TECH / AI PARTNER',
      tag: 'IN-KIND / ■ [DISCUSS]',
      type: 'Cloud, AI, APIs, hardware',
      desc: 'Technical integration, API/GPU credits, developer access, interactive product demos, and hands-on tooling support.',
      highlight: false,
      perks: [
        'API/SDK mandates or integration incentives in hackathon tracks',
        'Dedicated technical mentor desk at the hackathon',
        'Product feedback report from 150+ top builders',
        'Sponsored tool challenge with custom bounties',
      ],
    },
    {
      name: 'ACTIVATION PARTNER',
      tag: '■ [DISCUSS] / IN-KIND',
      type: 'Booth / tent / physical experience',
      desc: 'Dedicated activation space and participant engagement (gaming lounge, VR arena, developer wellness zone, or live brand showcase).',
      highlight: false,
      perks: [
        'Exclusive rights to an on-ground experience zone in Nainital',
        'High participant footfall & direct product interactions',
        'Photo & video content featuring brand activation',
        'Direct sampling & experiential branding',
      ],
    },
    {
      name: 'CHALLENGE PARTNER',
      tag: '■ [DISCUSS] / IN-KIND',
      type: 'Track + challenge resources',
      desc: 'Branded technical track around your specific API, SDK, database, or problem statement with custom judging & talent discovery.',
      highlight: false,
      perks: [
        'Full naming rights to one of the 6 core problem tracks',
        'Set your own problem statement & scoring rubric',
        'Provide custom bounties & award track winners',
        'First-look access to projects built on your stack',
      ],
    },
    {
      name: 'EXPERIENCE / IN-KIND PARTNER',
      tag: 'IN-KIND / ■ [DISCUSS]',
      type: 'Food, beverage, stay, infra, goodies',
      desc: 'Category integration and tangible participant experience through hospitality, travel, energy drinks, hoodies, or connectivity.',
      highlight: false,
      perks: [
        'Official Category Partner designation (e.g. Official Energy Drink / Cloud Host)',
        'Direct product distribution to 150+ selected elite hackers',
        'High social media reach through unboxing and swag posts',
        'Logo placement on official hackathon website and banners',
      ],
    },
  ]

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F1EEE7] overflow-x-hidden selection:bg-[#A51D1D] selection:text-white">
      {/* Halftone & Paper Grain Noise Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Top Header / Sticky Nav */}
      <header className="sticky top-0 left-0 w-full flex justify-between items-center px-4 sm:px-8 md:px-12 py-3.5 sm:py-4 bg-[#080808]/90 backdrop-blur-md border-b border-[rgba(241,238,231,0.08)] z-50 font-mono text-xs tracking-wider">
        <a
          href="/"
          className="flex items-center gap-2 text-[#B5B1A8] hover:text-[#F1EEE7] transition-colors no-underline group"
        >
          <span className="text-[#C52B2B] font-bold group-hover:-translate-x-1 transition-transform">&larr;</span>
          <span className="tracking-widest hidden sm:inline">BACK TO MAIN RESIDENCY</span>
          <span className="tracking-widest sm:hidden">RESIDENCY</span>
        </a>

        <div className="flex items-center">
          <RewireLogo className="h-6 sm:h-7" showPresents={true} />
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact-form"
            className="group flex items-center gap-1.5 sm:gap-2 border border-[rgba(241,238,231,0.2)] bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-mono text-[11px] sm:text-xs px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 rounded-[2px] no-underline shadow-lg"
          >
            <span className="tracking-widest font-bold">BECOME A SPONSOR</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>
      </header>

      {/* Main Content Stream */}
      <main className="w-full">
        {/* ========================================================================= */}
        {/* 00 / HERO BANNER */}
        {/* ========================================================================= */}
        <section className="relative w-full min-h-[85vh] flex flex-col justify-between px-4 sm:px-8 md:px-12 pt-16 sm:pt-20 pb-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)] overflow-hidden">
          {/* Ambient red glow */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[800px] h-[400px] sm:h-[800px] rounded-full bg-[#A51D1D]/12 blur-[140px] pointer-events-none -z-0" />

          {/* Top Metadata Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 font-mono text-[11px] sm:text-xs tracking-widest text-[#B5B1A8] border-b border-[rgba(241,238,231,0.08)] pb-3 z-10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C52B2B] shadow-[0_0_8px_#C52B2B] animate-pulse" />
              <ScrambleLabel text="SPONSORSHIP PROSPECTUS // 2026" className="font-semibold" />
            </div>
            <div className="text-[10px] sm:text-xs text-[#858585] font-mono">
              OFFLINE RESIDENCY IN NAINITAL, HIMALAYAS &bull; 2,084M ELEVATION
            </div>
          </div>

          {/* Center Hero Block */}
          <div className="relative my-auto flex flex-col items-center text-center py-10 select-none z-10">
            {/* Background Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[clamp(2.5rem,10vw,9rem)] text-[#F1EEE7]/[0.03] tracking-[0.25em] pointer-events-none whitespace-nowrap z-0">
              SPONSORSHIP 2026
            </div>

            {/* Kicker */}
            <div className="relative z-10 font-mono text-xs sm:text-sm tracking-[0.3em] text-[#B5B1A8] mb-3 uppercase">
              <ScrambleLabel text="VYRONEX × REWIRE AI PRESENT" />
            </div>

            {/* Kinetic Title */}
            <h1 className="font-display text-[clamp(2.8rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-[#F1EEE7]">
              HACKER<span className="text-[#C52B2B] drop-shadow-[0_0_40px_rgba(165,29,29,0.5)]">VILLA</span>
            </h1>
            <div className="font-display text-[clamp(1.8rem,6vw,5rem)] leading-[0.95] tracking-[0.05em] uppercase text-[#F1EEE7] mt-1">
              NAINITAL PROSPECTUS
            </div>

            {/* Sub-tagline */}
            <p className="relative z-10 mt-6 max-w-2xl font-sans text-sm sm:text-base md:text-lg text-[#B5B1A8] leading-relaxed">
              A builder-first hackathon experience in the hills of Nainital. Put your technology, APIs, and brand directly in the hands of India's sharpest software craftsmen.
            </p>

            {/* Scope badges */}
            <div className="relative z-10 mt-6 flex flex-wrap justify-center items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-xs tracking-wider">
              <span className="px-3 py-1 bg-[#141414] border border-[#C52B2B]/40 text-[#F1EEE7] rounded-[2px]">
                FINANCIAL
              </span>
              <span className="text-[#858585]">&bull;</span>
              <span className="px-3 py-1 bg-[#141414] border border-[#C52B2B]/40 text-[#F1EEE7] rounded-[2px]">
                TECHNICAL &amp; AI
              </span>
              <span className="text-[#858585]">&bull;</span>
              <span className="px-3 py-1 bg-[#141414] border border-[#C52B2B]/40 text-[#F1EEE7] rounded-[2px]">
                ON-GROUND ACTIVATION
              </span>
              <span className="text-[#858585]">&bull;</span>
              <span className="px-3 py-1 bg-[#141414] border border-[#C52B2B]/40 text-[#F1EEE7] rounded-[2px]">
                HARDWARE
              </span>
            </div>

            {/* Action Buttons */}
            <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#contact-form"
                className="w-full sm:w-auto px-8 py-4 bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-mono text-xs font-bold tracking-widest uppercase rounded-[2px] transition-all duration-300 shadow-[0_10px_30px_rgba(165,29,29,0.4)] hover:shadow-[0_15px_40px_rgba(197,43,43,0.6)] hover:-translate-y-0.5 no-underline flex items-center justify-center gap-2"
              >
                <span>INITIATE PARTNERSHIP</span>
                <span>&rarr;</span>
              </a>

              <a
                href="#tiers"
                className="w-full sm:w-auto px-6 py-4 bg-[#121212] hover:bg-[#1c1c1c] border border-[rgba(241,238,231,0.15)] hover:border-[#C52B2B] text-[#B5B1A8] hover:text-[#F1EEE7] font-mono text-xs tracking-widest uppercase rounded-[2px] transition-all no-underline flex items-center justify-center gap-2"
              >
                <span>VIEW PARTNERSHIP TIERS</span>
                <span>&darr;</span>
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-4 border-t border-[rgba(241,238,231,0.1)] z-10 font-mono text-[10px] text-[#858585]">
            <div>// THE PRINCIPLE: REAL CONTRIBUTION &rarr; REAL INTEGRATION &rarr; REAL VALUE</div>
            <div className="text-[#C52B2B] font-bold">CONTACT: dheerajkhetwal1599@gmail.com &bull; +91 7417592469</div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 01 / MORE THAN ANOTHER HACKATHON */}
        {/* ========================================================================= */}
        <section className="relative w-full py-16 sm:py-24 px-4 sm:px-8 md:px-12 bg-[#0C0C0C] border-b border-[rgba(241,238,231,0.1)]">
          <div className="editorial-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[rgba(241,238,231,0.08)] gap-4">
              <div>
                <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-2 font-bold uppercase">
                  // THE FORMAT &bull; 02 / HACKERVILLA NAINITAL
                </div>
                <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F1EEE7]">
                  MORE THAN ANOTHER HACKATHON.
                </h2>
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] max-w-md leading-relaxed">
                HackerVilla Nainital is designed as an immersive builder experience: a focused environment where developers, students, innovators and problem-solvers build, collaborate, learn and connect.
              </p>
            </div>

            {/* 6 Stage Process Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 font-mono">
              {[
                { step: '01', title: 'IDEA', desc: 'Online idea submission & technical blueprint' },
                { step: '02', title: 'SHORTLIST', desc: 'Top teams advance to exclusive cohort' },
                { step: '03', title: 'NAINITAL', desc: 'Offline luxury villa mountain experience' },
                { step: '04', title: 'BUILD', desc: '36-hour intense uninterrupted build sprint' },
                { step: '05', title: 'PITCH', desc: 'Live stage demo & founder evaluation' },
                { step: '06', title: 'WIN', desc: 'Prizes, bounties & venture opportunities' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-[#121212] border border-[rgba(241,238,231,0.08)] p-4 sm:p-5 rounded-[2px] hover:border-[#C52B2B] transition-all group"
                >
                  <div className="text-xs text-[#C52B2B] font-bold mb-2 group-hover:translate-x-1 transition-transform">
                    {item.step}
                  </div>
                  <div className="font-display text-lg sm:text-xl text-[#F1EEE7] uppercase mb-1">
                    {item.title}
                  </div>
                  <div className="font-sans text-[11px] sm:text-xs text-[#858585] leading-snug">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 02 / VERIFIED EVENT SCALE (THE FUNNEL IS THE STORY) */}
        {/* ========================================================================= */}
        <section id="scale" className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)]">
          <div className="editorial-container">
            <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#C52B2B] mb-3 uppercase font-bold">
              <span className="w-2 h-2 bg-[#C52B2B] inline-block" />
              <span>// VERIFIED EVENT SCALE &bull; 03 / HACKERVILLA NAINITAL</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F1EEE7] mb-3">
              THE FUNNEL IS THE STORY.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#B5B1A8] max-w-2xl mb-12">
              Organizer-confirmed scale for the 2026 edition. We prioritize dense, zero-fluff talent over vanity metrics:
            </p>

            {/* Metrics Counter Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
              <div className="bg-[#101010] border border-[rgba(241,238,231,0.1)] p-6 sm:p-8 rounded-[2px] relative overflow-hidden group hover:border-[#C52B2B] transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#C52B2B]/5 rounded-bl-full pointer-events-none" />
                <div className="font-display text-4xl sm:text-6xl text-[#C52B2B] mb-2 group-hover:scale-105 transition-transform">
                  2,000+
                </div>
                <div className="font-mono text-xs font-bold tracking-widest text-[#F1EEE7] uppercase mb-1">
                  ROUND 1 PARTICIPANTS
                </div>
                <div className="font-sans text-xs text-[#858585]">
                  Engineers, AI devs &amp; designers across India
                </div>
              </div>

              <div className="bg-[#101010] border border-[rgba(241,238,231,0.1)] p-6 sm:p-8 rounded-[2px] relative overflow-hidden group hover:border-[#C52B2B] transition-all">
                <div className="font-display text-4xl sm:text-6xl text-[#F1EEE7] mb-2 group-hover:scale-105 transition-transform">
                  500+
                </div>
                <div className="font-mono text-xs font-bold tracking-widest text-[#F1EEE7] uppercase mb-1">
                  ROUND 1 TEAMS
                </div>
                <div className="font-sans text-xs text-[#858585]">
                  Multi-disciplinary squads submitting blueprints
                </div>
              </div>

              <div className="bg-[#101010] border border-[rgba(241,238,231,0.1)] p-6 sm:p-8 rounded-[2px] relative overflow-hidden group hover:border-[#C52B2B] transition-all">
                <div className="font-display text-4xl sm:text-6xl text-[#C52B2B] mb-2 group-hover:scale-105 transition-transform">
                  40+
                </div>
                <div className="font-mono text-xs font-bold tracking-widest text-[#F1EEE7] uppercase mb-1">
                  ROUND 2 TEAMS
                </div>
                <div className="font-sans text-xs text-[#858585]">
                  Heavily vetted top finalists selected for the villa
                </div>
              </div>

              <div className="bg-[#101010] border border-[#C52B2B]/60 p-6 sm:p-8 rounded-[2px] relative overflow-hidden group shadow-[0_0_30px_rgba(197,43,43,0.2)]">
                <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#C52B2B] text-white font-mono text-[9px] font-bold tracking-wider rounded-[1px]">
                  ON-GROUND
                </div>
                <div className="font-display text-4xl sm:text-6xl text-[#F1EEE7] mb-2 group-hover:scale-105 transition-transform">
                  150+
                </div>
                <div className="font-mono text-xs font-bold tracking-widest text-[#C52B2B] uppercase mb-1">
                  ROUND 2 BUILDERS
                </div>
                <div className="font-sans text-xs text-[#B5B1A8]">
                  Exclusive offline residency in the Nainital hills
                </div>
              </div>
            </div>

            {/* Visual Funnel Bar */}
            <div className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 sm:p-8 rounded-[2px]">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 font-mono text-xs tracking-widest text-[#B5B1A8]">
                <span className="font-bold text-[#F1EEE7]">ONLINE &rarr; OFFLINE FUNNEL VISUALIZATION</span>
                <span className="text-[#C52B2B]">FIRST WEEK OF OCTOBER &bull; NAINITAL VENUE</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center font-mono">
                <div className="p-4 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                  <div className="text-2xl font-display text-[#F1EEE7]">2,000+</div>
                  <div className="text-[10px] text-[#858585] tracking-wider mt-1">ONLINE APPLICANTS</div>
                </div>
                <div className="p-4 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                  <div className="text-2xl font-display text-[#F1EEE7]">500+</div>
                  <div className="text-[10px] text-[#858585] tracking-wider mt-1">COMPETING TEAMS</div>
                </div>
                <div className="p-4 bg-[#1f1616] border border-[#C52B2B]/40 rounded-[2px]">
                  <div className="text-2xl font-display text-[#C52B2B]">40+</div>
                  <div className="text-[10px] text-[#B5B1A8] tracking-wider mt-1">SHORTLISTED SQUADS</div>
                </div>
                <div className="p-4 bg-[#A51D1D] text-[#F1EEE7] rounded-[2px] shadow-lg">
                  <div className="text-2xl font-display text-white">150+</div>
                  <div className="text-[10px] text-white/90 tracking-wider mt-1 font-bold">ON-GROUND BUILDERS</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 03 / WHY PARTNER — ACCESS THE PEOPLE BUILDING TOMORROW */}
        {/* ========================================================================= */}
        <section id="why-partner" className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[#0A0A0A] border-b border-[rgba(241,238,231,0.1)]">
          <div className="editorial-container">
            <div className="max-w-3xl mb-12">
              <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-3 font-bold uppercase">
                // WHY PARTNER &bull; 04 / HACKERVILLA NAINITAL
              </div>
              <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F1EEE7] mb-4">
                ACCESS THE PEOPLE BUILDING TOMORROW.
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#B5B1A8] leading-relaxed">
                The sponsorship proposition is built around <span className="text-[#F1EEE7] font-semibold">direct access, technical ecosystem integration and physical engagement</span> — not an influencer-style passive media package.
              </p>
            </div>

            {/* 6 Core Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
              {[
                {
                  id: '01',
                  title: 'DIRECT ACCESS',
                  desc: 'Meet top-tier software engineers, AI developers, product builders and innovators in person in an intimate mountain setting.',
                  icon: Users,
                },
                {
                  id: '02',
                  title: 'ON-GROUND ENGAGEMENT',
                  desc: 'Create an unforgettable physical brand experience through dedicated booths, interactive kiosks, demos and hacking challenges.',
                  icon: Target,
                },
                {
                  id: '03',
                  title: 'TECHNICAL ECOSYSTEM',
                  desc: 'Put your APIs, cloud platforms, AI models, developer tooling or hardware directly into the high-pressure builder environment.',
                  icon: Cpu,
                },
                {
                  id: '04',
                  title: 'TALENT DISCOVERY',
                  desc: 'Engage with pre-vetted, high-intent technical talent for full-time engineering hires, internships, and developer relations pipelines.',
                  icon: ShieldCheck,
                },
                {
                  id: '05',
                  title: 'PRODUCT EXPERIENCE',
                  desc: 'Let 150+ builders use, stress-test, and deploy production software with your product during a 36-hour live sprint.',
                  icon: Laptop,
                },
                {
                  id: '06',
                  title: 'CHALLENGE OWNERSHIP',
                  desc: 'Sponsor an exclusive technical track around your specific problem statement, SDK, product or cutting-edge technology.',
                  icon: Award,
                },
              ].map((item) => {
                const IconComponent = item.icon
                return (
                  <div
                    key={item.id}
                    className="bg-[#121212] border border-[rgba(241,238,231,0.08)] p-6 sm:p-8 rounded-[2px] hover:border-[#C52B2B] transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <span className="font-mono text-xs font-bold text-[#C52B2B] group-hover:scale-110 transition-transform">
                          // {item.id}
                        </span>
                        <div className="w-9 h-9 rounded-[2px] bg-[#1a1a1a] border border-[rgba(241,238,231,0.1)] flex items-center justify-center text-[#B5B1A8] group-hover:text-[#C52B2B] group-hover:border-[#C52B2B] transition-colors">
                          <IconComponent className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl text-[#F1EEE7] uppercase mb-3">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#858585] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[rgba(241,238,231,0.06)] font-mono text-[10px] text-[#555] group-hover:text-[#C52B2B] transition-colors flex items-center gap-1">
                      <span>INTEGRATION READY</span>
                      <span>&rarr;</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 04 / ON-GROUND ACTIVATIONS — OWN AN EXPERIENCE */}
        {/* ========================================================================= */}
        <section id="activations" className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)]">
          <div className="editorial-container">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-4 pb-6 border-b border-[rgba(241,238,231,0.08)]">
              <div>
                <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-2 font-bold uppercase">
                  // ON-GROUND ACTIVATIONS &bull; 05 / HACKERVILLA NAINITAL
                </div>
                <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F1EEE7]">
                  DON'T JUST SPONSOR. OWN AN EXPERIENCE.
                </h2>
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] max-w-md leading-relaxed">
                Brands can support or purchase a dedicated physical activation at the offline HackerVilla experience in Nainital.
              </p>
            </div>

            {/* Two Column Activation Format vs Partner Value */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 font-mono">
              {/* Activation Formats */}
              <div className="bg-[#101010] border border-[rgba(241,238,231,0.1)] p-6 sm:p-8 rounded-[2px]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C52B2B] tracking-widest uppercase mb-6 pb-3 border-b border-[rgba(241,238,231,0.08)]">
                  <Flame className="w-4 h-4" />
                  <span>ACTIVATION FORMATS</span>
                </div>

                <div className="space-y-3 font-sans text-xs sm:text-sm">
                  {[
                    'Brand booth / custom mountain tent / experiential kiosk',
                    'Interactive installation & hardware testing rigs',
                    'Dedicated product demonstration & live debugging zone',
                    'Developer playground & late-night speedrun arena',
                    'Recruitment / interview & private executive lounge',
                    'Product sampling (swag, beverages, energy snacks)',
                    'Mini hacker challenge / algorithmic side-quest',
                    'Hands-on technical onboarding & developer workshops',
                  ].map((format, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-[#B5B1A8] hover:text-[#F1EEE7] transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C52B2B] mt-2 flex-shrink-0" />
                      <span>{format}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partner Value */}
              <div className="bg-[#101010] border border-[rgba(241,238,231,0.1)] p-6 sm:p-8 rounded-[2px]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C52B2B] tracking-widest uppercase mb-6 pb-3 border-b border-[rgba(241,238,231,0.08)]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>PARTNER VALUE &amp; DELIVERABLES</span>
                </div>

                <div className="space-y-3 font-sans text-xs sm:text-sm">
                  {[
                    'Dedicated physical footprint in prime villa zones',
                    'Direct 1-on-1 participant conversations without noise',
                    'Hands-on developer adoption & genuine product feedback',
                    'High-quality lead generation for developer programs',
                    'Exclusive sampling & tangible developer mindshare',
                    'Constant video & photo presence in event coverage',
                    'Dedicated technical workshops & stage time',
                    'Post-event telemetry & developer sentiment report',
                  ].map((val, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-[#B5B1A8] hover:text-[#F1EEE7] transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C52B2B] mt-2 flex-shrink-0" />
                      <span>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 text-center font-mono text-[10px] text-[#858585] tracking-widest">
              SPACE, DIMENSIONS, DURATION &amp; LOCATION: TAILORED &bull; TO BE FINALIZED PER PARTNER
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 05 / TECHNOLOGY PARTNERSHIPS */}
        {/* ========================================================================= */}
        <section id="tech-partners" className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[#0C0C0C] border-b border-[rgba(241,238,231,0.1)]">
          <div className="editorial-container">
            <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-2 font-bold uppercase">
              // TECHNOLOGY PARTNERSHIPS &bull; 06 / HACKERVILLA NAINITAL
            </div>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F1EEE7] mb-3">
              PUT YOUR TECHNOLOGY IN THE HANDS OF BUILDERS.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#B5B1A8] max-w-2xl mb-10">
              Provide developer tools, cloud infrastructure, AI models, and hardware that powers the 36-hour sprint:
            </p>

            {/* 4 Interactive Category Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono">
              {Object.entries(techCategories).map(([key, cat]) => (
                <div
                  key={key}
                  className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 rounded-[2px] hover:border-[#C52B2B] transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="text-xs font-bold text-[#C52B2B] tracking-wider uppercase mb-4 pb-2 border-b border-[rgba(241,238,231,0.08)]">
                      {cat.title}
                    </div>
                    <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-[#B5B1A8]">
                      {cat.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 hover:text-[#F1EEE7] transition-colors">
                          <span className="text-[#C52B2B] text-xs font-mono">&bull;</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[rgba(241,238,231,0.06)] font-mono text-[10px] text-[#555] group-hover:text-[#F1EEE7] transition-colors">
                    POSSIBLE INTEGRATION: PARTICIPANT USE &bull; BOUNTIES
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-[#141414] border border-[rgba(241,238,231,0.08)] rounded-[2px] flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-[#858585] gap-3">
              <span>POSSIBLE INTEGRATIONS: Participant Use &bull; Infrastructure &bull; Challenges &bull; Live Demos &bull; Mentorship &bull; Custom Prizes</span>
              <a href="#contact-form" className="text-[#C52B2B] hover:text-white font-bold no-underline flex items-center gap-1">
                <span>OFFER TECH CREDITS</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 06 / 18 WAYS TO ADD REAL VALUE */}
        {/* ========================================================================= */}
        <section id="18-ways" className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)]">
          <div className="editorial-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 pb-4 border-b border-[rgba(241,238,231,0.08)]">
              <div>
                <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-2 font-bold uppercase">
                  // PARTNER ECOSYSTEM &bull; 07 / HACKERVILLA NAINITAL
                </div>
                <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F1EEE7]">
                  18 WAYS TO ADD REAL VALUE.
                </h2>
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] max-w-md leading-relaxed">
                Whether through funding, high-compute resources, gourmet mountain hospitality, or hardware giveaways, there are diverse avenues to make an impact.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-8 font-mono text-xs">
              {[
                { id: 'ALL', label: 'ALL WAYS (18)' },
                { id: 'FINANCIAL', label: 'FINANCIAL & PRIZES' },
                { id: 'TECH', label: 'TECH & COMPUTE' },
                { id: 'EXPERIENCE', label: 'EXPERIENCE & MERCH' },
                { id: 'LOGISTICS', label: 'FOOD & HOSPITALITY' },
                { id: 'INFRA', label: 'INFRASTRUCTURE' },
                { id: 'TALENT', label: 'TALENT & HIRING' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setActiveCategoryFilter(pill.id)}
                  className={`px-3 py-1.5 rounded-[2px] transition-all cursor-pointer ${
                    activeCategoryFilter === pill.id
                      ? 'bg-[#C52B2B] text-white font-bold shadow-md'
                      : 'bg-[#141414] border border-[rgba(241,238,231,0.1)] text-[#B5B1A8] hover:text-[#F1EEE7] hover:border-[#C52B2B]'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* 18 Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono">
              {filteredWays.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#101010] border border-[rgba(241,238,231,0.08)] p-5 rounded-[2px] hover:border-[#C52B2B] transition-all group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-[#C52B2B] font-bold">{item.id} {item.title}</span>
                    <span className="text-[9px] px-2 py-0.5 bg-[#181818] border border-[rgba(241,238,231,0.08)] text-[#858585] rounded-[1px]">
                      {item.cat}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-[#B5B1A8] leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 07 / CHALLENGE PARTNERSHIPS — SPONSOR A PROBLEM */}
        {/* ========================================================================= */}
        <section id="challenges" className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[#0A0A0A] border-b border-[rgba(241,238,231,0.1)]">
          <div className="editorial-container">
            <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-2 font-bold uppercase">
              // CHALLENGE PARTNERSHIPS &bull; 08 / HACKERVILLA NAINITAL
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F1EEE7] mb-4">
              DON'T JUST SPONSOR A PRIZE. SPONSOR A PROBLEM.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#B5B1A8] max-w-3xl mb-12">
              A company can own a dedicated challenge or track and provide the resources participants need to build around a real problem, technology, SDK or product.
            </p>

            {/* 3 Column Comparison: Partner Provides, Partner Gets, Example Tracks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
              {/* Partner Provides */}
              <div className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 sm:p-8 rounded-[2px]">
                <div className="text-xs font-bold text-[#C52B2B] tracking-wider uppercase mb-4 pb-2 border-b border-[rgba(241,238,231,0.08)]">
                  PARTNER PROVIDES
                </div>
                <ul className="space-y-3 font-sans text-xs sm:text-sm text-[#B5B1A8]">
                  {[
                    'Challenge problem statement & rubric',
                    'Dedicated prize pool / bounty award',
                    'APIs, SDKs & developer tool access',
                    'Technical resources & documentation',
                    'Subject matter experts & mentors',
                    'Early product or beta access',
                  ].map((p, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#C52B2B] rounded-full" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Partner Gets */}
              <div className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 sm:p-8 rounded-[2px]">
                <div className="text-xs font-bold text-[#C52B2B] tracking-wider uppercase mb-4 pb-2 border-b border-[rgba(241,238,231,0.08)]">
                  PARTNER GETS
                </div>
                <ul className="space-y-3 font-sans text-xs sm:text-sm text-[#B5B1A8]">
                  {[
                    'Direct developer engagement & stress testing',
                    'Accelerated product adoption & developer feedback',
                    'Fresh innovative solution prototypes & architectures',
                    'Direct talent discovery for track domain specialists',
                    'Exclusive on-ground challenge stage presence',
                    'Full ownership & PR rights of track winners',
                  ].map((g, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#C52B2B] rounded-full" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Example Tracks */}
              <div className="bg-[#121212] border border-[#C52B2B]/40 p-6 sm:p-8 rounded-[2px] shadow-[0_0_20px_rgba(197,43,43,0.1)]">
                <div className="text-xs font-bold text-[#F1EEE7] tracking-wider uppercase mb-4 pb-2 border-b border-[rgba(241,238,231,0.08)] flex justify-between items-center">
                  <span>EXAMPLE TRACKS</span>
                  <span className="text-[#C52B2B] text-[10px]">ROUND 01/02</span>
                </div>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                  {[
                    'AI / ML & Agents',
                    'FinTech & DeFi',
                    'HealthTech',
                    'Cloud Infra & DBs',
                    'Developer Tools',
                    'Sustainability',
                  ].map((track, i) => (
                    <div key={i} className="p-3 bg-[#181818] border border-[rgba(241,238,231,0.08)] rounded-[2px] text-center font-bold text-[#F1EEE7] hover:border-[#C52B2B] transition-colors">
                      {track}
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-[rgba(241,238,231,0.06)] text-[10px] text-[#858585] text-center">
                  CUSTOM TRACKS CAN BE DESIGNED AROUND YOUR PRODUCT
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 08 / PARTNERSHIP TIERS — BUILT AROUND CONTRIBUTION */}
        {/* ========================================================================= */}
        <section id="tiers" className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[#080808] border-b border-[rgba(241,238,231,0.12)]">
          <div className="editorial-container">
            <div className="max-w-3xl mb-12">
              <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-2 font-bold uppercase">
                // SPONSORSHIP STRUCTURE &bull; 09 / HACKERVILLA NAINITAL
              </div>
              <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F1EEE7] mb-3">
                PARTNERSHIP TIERS — BUILT AROUND CONTRIBUTION.
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#B5B1A8] leading-relaxed">
                We intentionally avoid generic Bronze / Silver / Gold packages. Partnership level is defined by the real contribution and the scale of integration.
              </p>
            </div>

            {/* Tiers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono mb-16">
              {tiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`bg-[#101010] border p-6 sm:p-8 rounded-[2px] flex flex-col justify-between transition-all duration-300 ${
                    tier.highlight
                      ? 'border-[#C52B2B] shadow-[0_0_35px_rgba(197,43,43,0.25)] ring-1 ring-[#C52B2B]/40'
                      : 'border-[rgba(241,238,231,0.1)] hover:border-[#C52B2B]'
                  }`}
                >
                  <div>
                    {tier.highlight && (
                      <div className="mb-4 inline-block px-2.5 py-0.5 bg-[#A51D1D] text-white font-mono text-[9px] font-bold tracking-widest uppercase rounded-[1px]">
                        PREMIER TITLE INTEGRATION
                      </div>
                    )}
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="font-display text-2xl text-[#F1EEE7] uppercase">{tier.name}</h3>
                    </div>
                    <div className="text-xs text-[#C52B2B] font-bold tracking-wider mb-2">{tier.tag}</div>
                    <div className="text-[11px] text-[#858585] uppercase tracking-wider mb-4 pb-3 border-b border-[rgba(241,238,231,0.08)]">
                      {tier.type}
                    </div>
                    <p className="font-sans text-xs text-[#B5B1A8] leading-relaxed mb-6">
                      {tier.desc}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-[rgba(241,238,231,0.06)] mb-6">
                      <div className="text-[10px] font-bold text-[#F1EEE7] uppercase tracking-wider mb-2">
                        KEY DELIVERABLES:
                      </div>
                      {tier.perks.map((perk, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2 font-sans text-xs text-[#858585]">
                          <Check className="w-3.5 h-3.5 text-[#C52B2B] mt-0.5 flex-shrink-0" />
                          <span>{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#contact-form"
                    onClick={() => toggleTag(tier.name)}
                    className="w-full py-3 bg-[#161616] hover:bg-[#A51D1D] hover:text-white border border-[rgba(241,238,231,0.15)] text-[#F1EEE7] font-mono text-xs font-bold text-center tracking-widest uppercase transition-all rounded-[2px] no-underline block"
                  >
                    DISCUSS THIS TIER &rarr;
                  </a>
                </div>
              ))}
            </div>

            {/* Custom Sponsorships: Combine Cash + Capability */}
            <div className="bg-[#121212] border border-[rgba(241,238,231,0.12)] p-6 sm:p-10 rounded-[2px]">
              <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-2 font-bold uppercase">
                // CUSTOM SPONSORSHIPS &bull; 10 / HACKERVILLA NAINITAL
              </div>
              <h3 className="font-display text-2xl sm:text-4xl text-[#F1EEE7] uppercase mb-3">
                COMBINE CASH + CAPABILITY.
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] max-w-3xl mb-8 leading-relaxed">
                Sponsors do not need to fit a single category. We can structure a partnership around the resources, objectives and activation model that makes the most sense for your brand.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs mb-6">
                <div className="p-4 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                  <div className="text-[#C52B2B] font-bold">CASH + PRODUCTS</div>
                  <div className="text-[11px] text-[#858585] mt-1 font-sans">Financial support + hardware or prizes</div>
                </div>
                <div className="p-4 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                  <div className="text-[#C52B2B] font-bold">CASH + ACTIVATION</div>
                  <div className="text-[11px] text-[#858585] mt-1 font-sans">Financial support + dedicated on-ground booth</div>
                </div>
                <div className="p-4 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                  <div className="text-[#C52B2B] font-bold">CLOUD + CHALLENGE</div>
                  <div className="text-[11px] text-[#858585] mt-1 font-sans">Compute resources + branded technical track</div>
                </div>
                <div className="p-4 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                  <div className="text-[#C52B2B] font-bold">RECRUITMENT + BOOTH</div>
                  <div className="text-[11px] text-[#858585] mt-1 font-sans">Hiring campaign + dedicated talent zone</div>
                </div>
              </div>

              <div className="p-4 bg-[#1A1111] border border-[#C52B2B]/30 rounded-[2px] font-mono text-xs text-[#F1EEE7] flex flex-col sm:flex-row justify-between items-center gap-2">
                <span><strong className="text-[#C52B2B]">THE PRINCIPLE:</strong> REAL CONTRIBUTION &rarr; REAL INTEGRATION &rarr; REAL VALUE</span>
                <span className="text-[#858585]">FINAL PRICING &amp; DELIVERABLES CUSTOMIZABLE</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 09 / CLEAR EXPECTATIONS & DELIVERABLES */}
        {/* ========================================================================= */}
        <section className="relative w-full py-16 sm:py-20 px-4 sm:px-8 md:px-12 bg-[#0A0A0A] border-b border-[rgba(241,238,231,0.1)]">
          <div className="editorial-container">
            <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-2 font-bold uppercase">
              // SPONSOR EXPERIENCE &bull; 11 / HACKERVILLA NAINITAL
            </div>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#F1EEE7] mb-2">
              CLEAR EXPECTATIONS. REALISTIC DELIVERABLES.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] max-w-2xl mb-8">
              Every partnership is finalized through a written scope so both sides know exactly what is being contributed, activated and delivered.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs">
              <div className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 rounded-[2px]">
                <div className="text-[#C52B2B] font-bold tracking-wider mb-4 pb-2 border-b border-[rgba(241,238,231,0.08)]">
                  WHAT WE CONFIRM WITH PARTNERS
                </div>
                <ul className="space-y-2 font-sans text-xs text-[#B5B1A8]">
                  <li>&bull; Contribution type &amp; financial / in-kind value</li>
                  <li>&bull; Activation format and physical space dimensions</li>
                  <li>&bull; On-ground duration, stage timing &amp; schedule</li>
                  <li>&bull; Digital &amp; physical branding placement specs</li>
                  <li>&bull; Technical API / SDK integration workflow</li>
                  <li>&bull; Participant-facing deliverables and bounties</li>
                </ul>
              </div>

              <div className="bg-[#121212] border border-[rgba(241,238,231,0.1)] p-6 rounded-[2px]">
                <div className="text-[#C52B2B] font-bold tracking-wider mb-4 pb-2 border-b border-[rgba(241,238,231,0.08)]">
                  CURRENTLY TO BE CONFIRMED PER SPONSOR
                </div>
                <ul className="space-y-2 font-sans text-xs text-[#B5B1A8]">
                  <li>&bull; Exact Round 2 dates (First week of October)</li>
                  <li>&bull; Exact Himalayan villa &amp; outdoor lawn layout</li>
                  <li>&bull; Custom booth dimensions &amp; power/AV supply</li>
                  <li>&bull; Final sponsor inventory allocation</li>
                  <li>&bull; Final judge &amp; mentor lineup inclusion</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 10 / INTERACTIVE SPONSORSHIP CONTACT & PROPOSAL FORM */}
        {/* ========================================================================= */}
        <section id="contact-form" className="relative w-full py-20 sm:py-32 px-4 sm:px-8 md:px-12 bg-[#080808]">
          {/* Ambient Glow */}
          <div className="absolute top-1/2 right-10 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-[#A51D1D]/15 blur-[150px] pointer-events-none" />

          <div className="editorial-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              {/* Left Column: Direct Contact Details & Info */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs tracking-widest text-[#C52B2B] mb-3 font-bold uppercase flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#C52B2B] animate-ping" />
                    <span>// PARTNERSHIP INVITATION 2026</span>
                  </div>

                  <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-[#F1EEE7] mb-6">
                    BUILD WITH <span className="text-[#C52B2B]">HACKERVILLA.</span>
                  </h2>

                  <p className="font-sans text-sm sm:text-base text-[#B5B1A8] leading-relaxed mb-8">
                    We are looking for partners who want to contribute real value to the hackathon ecosystem — while gaining meaningful, measurable, on-ground access to an engaged student and developer audience.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="font-display text-xl sm:text-2xl text-[#F1EEE7] tracking-wider uppercase">
                      REAL ACCESS &bull; REAL ENGAGEMENT &bull; REAL VALUE
                    </div>
                  </div>

                  {/* Organizer Direct Contact Cards */}
                  <div className="bg-[#121212] border border-[rgba(241,238,231,0.12)] p-6 rounded-[2px] mb-6 space-y-4 font-mono text-xs">
                    <div className="text-[#C52B2B] font-bold tracking-widest uppercase">
                      DIRECT ORGANIZER LINE
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between p-3 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                        <div>
                          <div className="text-[#F1EEE7] font-bold">DHEERAJ KHETWAL</div>
                          <div className="text-[#858585] text-[11px] font-sans">Lead Organizer &bull; HackerVilla</div>
                          <div className="text-[#B5B1A8] text-[11px] mt-1">+91 7417592469</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleCopy('+917417592469', 'dheeraj_phone')}
                            className="p-2 bg-[#222] hover:bg-[#C52B2B] text-white rounded-[2px] transition-colors"
                            title="Copy Phone Number"
                          >
                            {copiedField === 'dheeraj_phone' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                          <a
                            href="tel:+917417592469"
                            className="p-2 bg-[#222] hover:bg-[#C52B2B] text-white rounded-[2px] transition-colors"
                            title="Call Dheeraj"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                        <div>
                          <div className="text-[#F1EEE7] font-bold">HARSHIT SINGH</div>
                          <div className="text-[#858585] text-[11px] font-sans">Co-Organizer &bull; Vyronex</div>
                          <div className="text-[#B5B1A8] text-[11px] mt-1">+91 7302203921</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleCopy('+917302203921', 'harshit_phone')}
                            className="p-2 bg-[#222] hover:bg-[#C52B2B] text-white rounded-[2px] transition-colors"
                            title="Copy Phone Number"
                          >
                            {copiedField === 'harshit_phone' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                          <a
                            href="tel:+917302203921"
                            className="p-2 bg-[#222] hover:bg-[#C52B2B] text-white rounded-[2px] transition-colors"
                            title="Call Harshit"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-[#181818] border border-[rgba(241,238,231,0.06)] rounded-[2px]">
                        <div className="truncate mr-2">
                          <div className="text-[#F1EEE7] font-bold">OFFICIAL EMAIL</div>
                          <div className="text-[#C52B2B] text-[11px] truncate">dheerajkhetwal1599@gmail.com</div>
                        </div>
                        <button
                          onClick={() => handleCopy('dheerajkhetwal1599@gmail.com', 'email')}
                          className="p-2 bg-[#222] hover:bg-[#C52B2B] text-white rounded-[2px] transition-colors flex-shrink-0"
                          title="Copy Email"
                        >
                          {copiedField === 'email' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Instant WhatsApp Quick Button */}
                  <button
                    onClick={handleWhatsApp}
                    className="w-full py-3.5 bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/50 font-mono text-xs font-bold tracking-widest uppercase transition-all rounded-[2px] flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>CHAT DIRECTLY ON WHATSAPP &rarr;</span>
                  </button>
                </div>

                <div className="mt-8 font-mono text-[10px] text-[#858585]">
                  WEBSITE: hackervilla-nainital.online &bull; NAINITAL, UTTARAKHAND, INDIA
                </div>
              </div>

              {/* Right Column: Interactive Proposal & Inquiry Form */}
              <div className="lg:col-span-7">
                <div className="bg-[#101010] border border-[rgba(241,238,231,0.12)] p-6 sm:p-10 rounded-[2px] relative shadow-2xl">
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-[rgba(241,238,231,0.08)] font-mono text-xs">
                    <span className="text-[#F1EEE7] font-bold tracking-widest uppercase">
                      SPONSORSHIP INQUIRY FORM
                    </span>
                    <span className="text-[#C52B2B] font-semibold">[STEP 1 OF 1]</span>
                  </div>

                  {formSubmitted && (
                    <div className="mb-8 p-4 bg-[#1b2b1b] border border-[#34D399] rounded-[2px] text-xs font-mono text-[#34D399] flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold">INQUIRY DRAFTED &amp; SENT TO YOUR MAIL CLIENT</div>
                        <div className="text-[11px] text-[#A7F3D0] mt-1 font-sans">
                          Thank you! We have formatted your proposal for Dheeraj Khetwal &amp; the HackerVilla organizing team. If your mail client didn't open, reach out directly at <strong>dheerajkhetwal1599@gmail.com</strong> or WhatsApp <strong>+91 7417592469</strong>.
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6 font-mono text-xs">
                    {/* Organization & Contact Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#B5B1A8] mb-2 uppercase tracking-wider">
                          ORGANIZATION / COMPANY <span className="text-[#C52B2B]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="e.g. Anthropic, Google Cloud, Red Bull"
                          className="w-full bg-[#181818] border border-[rgba(241,238,231,0.15)] focus:border-[#C52B2B] text-[#F1EEE7] px-3.5 py-3 rounded-[2px] outline-none font-sans text-sm transition-colors placeholder:text-[#555]"
                        />
                      </div>

                      <div>
                        <label className="block text-[#B5B1A8] mb-2 uppercase tracking-wider">
                          CONTACT PERSON NAME <span className="text-[#C52B2B]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.contactName}
                          onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                          placeholder="e.g. Alex Sharma (DevRel Lead)"
                          className="w-full bg-[#181818] border border-[rgba(241,238,231,0.15)] focus:border-[#C52B2B] text-[#F1EEE7] px-3.5 py-3 rounded-[2px] outline-none font-sans text-sm transition-colors placeholder:text-[#555]"
                        />
                      </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#B5B1A8] mb-2 uppercase tracking-wider">
                          WORK EMAIL <span className="text-[#C52B2B]">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="w-full bg-[#181818] border border-[rgba(241,238,231,0.15)] focus:border-[#C52B2B] text-[#F1EEE7] px-3.5 py-3 rounded-[2px] outline-none font-sans text-sm transition-colors placeholder:text-[#555]"
                        />
                      </div>

                      <div>
                        <label className="block text-[#B5B1A8] mb-2 uppercase tracking-wider">
                          PHONE / WHATSAPP NUMBER <span className="text-[#C52B2B]">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full bg-[#181818] border border-[rgba(241,238,231,0.15)] focus:border-[#C52B2B] text-[#F1EEE7] px-3.5 py-3 rounded-[2px] outline-none font-sans text-sm transition-colors placeholder:text-[#555]"
                        />
                      </div>
                    </div>

                    {/* Partnership Interests Multi-select */}
                    <div>
                      <label className="block text-[#B5B1A8] mb-2 uppercase tracking-wider">
                        PARTNERSHIP CATEGORY (SELECT ALL THAT APPLY)
                      </label>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {[
                          'Title / Presenting Partner',
                          'Financial Cash Sponsorship',
                          'Tech / Cloud / API Credits',
                          'AI & GPU Infrastructure',
                          'Hardware & Peripherals',
                          'On-Ground Villa Activation',
                          'Sponsored Challenge Track',
                          'Food & Hospitality Support',
                          'Swag & Merch Sponsor',
                          'Hiring & Recruitment Access',
                        ].map((tag) => {
                          const active = formData.partnershipType.includes(tag)
                          return (
                            <button
                              type="button"
                              key={tag}
                              onClick={() => toggleTag(tag)}
                              className={`px-3 py-2 rounded-[2px] text-xs font-mono transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#C52B2B] text-white font-bold border border-[#C52B2B]'
                                  : 'bg-[#181818] border border-[rgba(241,238,231,0.1)] text-[#B5B1A8] hover:border-[#C52B2B] hover:text-[#F1EEE7]'
                              }`}
                            >
                              {active ? '✓ ' : '+ '}
                              {tag}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Budget / Contribution Estimate */}
                    <div>
                      <label className="block text-[#B5B1A8] mb-2 uppercase tracking-wider">
                        ESTIMATED CONTRIBUTION MODEL / BUDGET
                      </label>
                      <select
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        className="w-full bg-[#181818] border border-[rgba(241,238,231,0.15)] focus:border-[#C52B2B] text-[#F1EEE7] px-3.5 py-3 rounded-[2px] outline-none font-sans text-sm transition-colors"
                      >
                        <option value="Discuss / Custom">To Be Discussed / Custom Structure</option>
                        <option value="INR 50K – 1.5 Lakhs (Tier Support / Bounties)">INR 50K – 1.5 Lakhs (Track / Bounty Support)</option>
                        <option value="INR 1.5 Lakhs – 3 Lakhs (Major Sponsor / Activation)">INR 1.5 Lakhs – 3 Lakhs (Major Sponsor / Activation)</option>
                        <option value="INR 3 Lakhs+ (Presenting / Title Integration)">INR 3 Lakhs+ (Presenting / Title Integration)</option>
                        <option value="In-Kind: Cloud & AI Compute Credits ($5k - $50k+)">In-Kind: Cloud &amp; AI Compute Credits ($5k - $50k+)</option>
                        <option value="In-Kind: Hardware, Devices & Swag">In-Kind: Hardware, Devices &amp; Swag</option>
                        <option value="In-Kind: Food, Beverage & Hospitality">In-Kind: Food, Beverage &amp; Hospitality</option>
                      </select>
                    </div>

                    {/* Custom Message / Proposal */}
                    <div>
                      <label className="block text-[#B5B1A8] mb-2 uppercase tracking-wider">
                        PROPOSAL DETAILS, CHALLENGE IDEAS OR QUESTIONS
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your brand goals, preferred track ideas, API integration, or on-ground booth concepts..."
                        className="w-full bg-[#181818] border border-[rgba(241,238,231,0.15)] focus:border-[#C52B2B] text-[#F1EEE7] px-3.5 py-3 rounded-[2px] outline-none font-sans text-sm transition-colors placeholder:text-[#555]"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-4 bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-mono text-xs font-bold tracking-widest uppercase rounded-[2px] transition-all duration-300 shadow-[0_10px_30px_rgba(165,29,29,0.4)] hover:shadow-[0_15px_40px_rgba(197,43,43,0.7)] cursor-pointer flex items-center justify-center gap-2 group"
                      >
                        <Mail className="w-4 h-4" />
                        <span>SUBMIT SPONSORSHIP PROPOSAL</span>
                        <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                      </button>
                      <p className="text-[10px] text-[#858585] text-center mt-3 font-mono">
                        Direct connection with the core HackerVilla leadership team within 24 hours.
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Footer */}
        <Footer />
      </main>
    </div>
  )
}
