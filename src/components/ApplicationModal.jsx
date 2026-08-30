import React, { useState } from 'react'

export default function ApplicationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'developer',
    teamStatus: 'solo',
    portfolio: '',
    idea: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 600)
  }

  const handleReset = () => {
    setSubmitted(false)
    setFormData({
      name: '',
      email: '',
      role: 'developer',
      teamStatus: 'solo',
      portfolio: '',
      idea: '',
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/85 backdrop-blur-md transition-opacity duration-300"
      onClick={onClose}
    >
      {/* Slide-over Panel */}
      <div
        className="w-full max-w-xl h-full bg-[#101010] border-l border-[rgba(241,238,231,0.15)] p-8 sm:p-12 overflow-y-auto relative text-[#F1EEE7] shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center border border-[rgba(241,238,231,0.15)] hover:bg-[#A51D1D] hover:border-[#C52B2B] text-[#F1EEE7] font-mono text-sm transition-colors"
          aria-label="Close Registration Modal"
        >
          ✕
        </button>

        <div>
          {/* Header */}
          <div className="mb-8">
            <div className="font-mono text-xs text-[#C52B2B] tracking-[0.2em] mb-2 uppercase font-bold">
              REWIRE AI // INVITATION APPLICATION
            </div>
            <h3 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#F1EEE7] mb-2">
              HACKER VILLA<br />
              <span className="text-[#A51D1D]">WAITLIST</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed">
              Register your squad or apply as a solo builder. Invitations sent in rolling batches.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 bg-[#080808] border border-[#4ADE80]/30 text-center my-8">
              <div className="w-12 h-12 rounded-full bg-[#4ADE80]/10 border border-[#4ADE80] text-[#4ADE80] flex items-center justify-center mx-auto mb-4 font-mono text-xl">
                ✓
              </div>
              <h4 className="font-display text-2xl uppercase tracking-wider text-[#F1EEE7] mb-2">
                APPLICATION RECEIVED
              </h4>
              <p className="font-sans text-xs sm:text-sm text-[#B5B1A8] leading-relaxed mb-6">
                Your entry has been indexed. The REWIRE AI evaluation team will review your portfolio and reach out with villa invitation credentials.
              </p>
              <button
                onClick={handleReset}
                className="bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-mono text-xs px-6 py-3 tracking-widest uppercase transition-colors"
              >
                RETURN TO SITE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11px] tracking-wider text-[#B5B1A8] uppercase">
                  FULL NAME *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Saurabh Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#161616] border border-[rgba(241,238,231,0.12)] focus:border-[#C52B2B] text-[#F1EEE7] px-4 py-3 font-sans text-sm outline-none transition-colors"
                />
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11px] tracking-wider text-[#B5B1A8] uppercase">
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  required
                  placeholder="builder@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-[#161616] border border-[rgba(241,238,231,0.12)] focus:border-[#C52B2B] text-[#F1EEE7] px-4 py-3 font-sans text-sm outline-none transition-colors"
                />
              </div>

              {/* Role & Team Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[11px] tracking-wider text-[#B5B1A8] uppercase">
                    PRIMARY ROLE
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="bg-[#161616] border border-[rgba(241,238,231,0.12)] focus:border-[#C52B2B] text-[#F1EEE7] px-3 py-3 font-sans text-sm outline-none transition-colors"
                  >
                    <option value="developer">Full-Stack / Backend</option>
                    <option value="frontend">Frontend / Creative Dev</option>
                    <option value="ai">AI / ML Researcher</option>
                    <option value="designer">UI / UX / Motion</option>
                    <option value="founder">Product / Founder</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[11px] tracking-wider text-[#B5B1A8] uppercase">
                    APPLICATION TYPE
                  </label>
                  <select
                    value={formData.teamStatus}
                    onChange={(e) => setFormData({ ...formData, teamStatus: e.target.value })}
                    className="bg-[#161616] border border-[rgba(241,238,231,0.12)] focus:border-[#C52B2B] text-[#F1EEE7] px-3 py-3 font-sans text-sm outline-none transition-colors"
                  >
                    <option value="solo">Solo Builder (Match me)</option>
                    <option value="duo">Duo (2 members)</option>
                    <option value="squad">Squad (3-4 members)</option>
                  </select>
                </div>
              </div>

              {/* Portfolio / Github */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11px] tracking-wider text-[#B5B1A8] uppercase">
                  GITHUB / PORTFOLIO / TWITTER
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/yourhandle"
                  value={formData.portfolio}
                  onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                  className="bg-[#161616] border border-[rgba(241,238,231,0.12)] focus:border-[#C52B2B] text-[#F1EEE7] px-4 py-3 font-sans text-sm outline-none transition-colors"
                />
              </div>

              {/* Project Idea */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11px] tracking-wider text-[#B5B1A8] uppercase">
                  WHAT WOULD YOU BUILD IN THE VILLA? (OPTIONAL)
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about a technical challenge or product you want to bring to life..."
                  value={formData.idea}
                  onChange={(e) => setFormData({ ...formData, idea: e.target.value })}
                  className="bg-[#161616] border border-[rgba(241,238,231,0.12)] focus:border-[#C52B2B] text-[#F1EEE7] px-4 py-3 font-sans text-sm outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-4 bg-[#A51D1D] hover:bg-[#C52B2B] text-[#F1EEE7] font-mono text-xs sm:text-sm font-bold tracking-widest py-4 flex items-center justify-center gap-3 transition-colors disabled:opacity-50"
              >
                <span>{loading ? 'TRANSMITTING...' : 'SUBMIT APPLICATION'}</span>
                <span>→</span>
              </button>
            </form>
          )}
        </div>

        {/* Footer Note in Modal */}
        <div className="mt-8 pt-6 border-t border-[rgba(241,238,231,0.08)] font-mono text-[10px] text-[#858585] flex justify-between">
          <span>ENCRYPTED PROTOCOL</span>
          <span>© 2026 REWIRE AI</span>
        </div>
      </div>
    </div>
  )
}
