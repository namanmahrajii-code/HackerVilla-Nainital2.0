import { useState, useRef, useEffect, useCallback } from 'react'

export function useAtmosphereAudio() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioCtxRef = useRef(null)
  const gainNodeRef = useRef(null)
  const isPlayingRef = useRef(false)

  const stopAudio = useCallback(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      const ct = audioCtxRef.current.currentTime
      gainNodeRef.current.gain.setTargetAtTime(0.0001, ct, 0.5)
      setTimeout(() => {
        if (!isPlayingRef.current && audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
          audioCtxRef.current.suspend()
        }
      }, 600)
    }
    isPlayingRef.current = false
    setIsPlaying(false)
  }, [])

  const startAudio = useCallback(async () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext
        audioCtxRef.current = new AudioContext()
      }

      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume()
      }

      const ctx = audioCtxRef.current

      // Master Gain
      const masterGain = ctx.createGain()
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime)
      masterGain.gain.setTargetAtTime(0.08, ctx.currentTime, 1.2)
      masterGain.connect(ctx.destination)
      gainNodeRef.current = masterGain

      // 1. Mountain Wind Noise Generator (Pink noise filter)
      const bufferSize = ctx.sampleRate * 2
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const output = noiseBuffer.getChannelData(0)
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1
        b0 = 0.99886 * b0 + white * 0.0555179
        b1 = 0.99332 * b1 + white * 0.0750759
        b2 = 0.96900 * b2 + white * 0.1538520
        b3 = 0.86650 * b3 + white * 0.3104856
        b4 = 0.55000 * b4 + white * 0.5329522
        b5 = -0.7616 * b5 - white * 0.0168980
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04
        b6 = white * 0.115926
      }

      const noiseSource = ctx.createBufferSource()
      noiseSource.buffer = noiseBuffer
      noiseSource.loop = true

      // Wind Bandpass filter with slow sweeping LFO
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(280, ctx.currentTime)
      filter.Q.setValueAtTime(1.8, ctx.currentTime)

      // LFO for breathing wind movement
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()
      lfo.frequency.setValueAtTime(0.12, ctx.currentTime)
      lfoGain.gain.setValueAtTime(140, ctx.currentTime)
      lfo.connect(lfoGain)
      lfoGain.connect(filter.frequency)

      noiseSource.connect(filter)
      filter.connect(masterGain)

      // 2. Subtle Himalayan Drone (Root chord: D minor / 110Hz + 165Hz)
      const osc1 = ctx.createOscillator()
      const oscGain1 = ctx.createGain()
      osc1.type = 'sine'
      osc1.frequency.setValueAtTime(110, ctx.currentTime) // A2
      oscGain1.gain.setValueAtTime(0.04, ctx.currentTime)
      osc1.connect(oscGain1)
      oscGain1.connect(masterGain)

      const osc2 = ctx.createOscillator()
      const oscGain2 = ctx.createGain()
      osc2.type = 'triangle'
      osc2.frequency.setValueAtTime(164.81, ctx.currentTime) // E3
      oscGain2.gain.setValueAtTime(0.02, ctx.currentTime)
      osc2.connect(oscGain2)
      oscGain2.connect(masterGain)

      noiseSource.start()
      lfo.start()
      osc1.start()
      osc2.start()

      isPlayingRef.current = true
      setIsPlaying(true)
    } catch (err) {
      console.warn('Audio autoplay prevented or error initializing audio:', err)
      setIsPlaying(false)
      isPlayingRef.current = false
    }
  }, [])

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopAudio()
    } else {
      startAudio()
    }
  }, [isPlaying, startAudio, stopAudio])

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  return { isPlaying, toggleAudio }
}
