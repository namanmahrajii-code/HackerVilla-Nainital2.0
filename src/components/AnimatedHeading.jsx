import React, { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function AnimatedHeading({
  children,
  className = '',
  as: Component = 'h2',
  delay = 0,
  stagger = 0.04,
  direction = 'up', // 'up', 'down', 'fade'
}) {
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return

    const words = el.querySelectorAll('.anim-word')
    if (words.length === 0) return

    let yOffset = 35
    if (direction === 'down') yOffset = -35
    if (direction === 'fade') yOffset = 0

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          y: yOffset,
          opacity: 0,
          rotateX: direction === 'fade' ? 0 : -20,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: stagger,
          delay: delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [delay, stagger, direction])

  // Split plain text into wrapped words while preserving React children formatting
  const renderContent = () => {
    if (typeof children === 'string') {
      return children.split(' ').map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <span className="anim-word inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))
    }
    return children
  }

  return (
    <Component ref={containerRef} className={className}>
      {renderContent()}
    </Component>
  )
}

export function FadeInOnScroll({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = 0.8,
}) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          y: y,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: duration,
          delay: delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [delay, y, duration])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export function ScrambleLabel({
  text,
  className = '',
  tag: Tag = 'span',
}) {
  const [currentText, setCurrentText] = React.useState(text)
  const isScrambling = React.useRef(false)

  const handleHover = () => {
    if (isScrambling.current) return
    isScrambling.current = true

    const chars = '!<>-_\\/[]{}—=+*^?#________0123456789'
    let iteration = 0
    const interval = setInterval(() => {
      setCurrentText(
        text
          .split('')
          .map((letter, index) => {
            if (letter === ' ') return ' '
            if (index < iteration) {
              return text[index]
            }
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join('')
      )

      if (iteration >= text.length) {
        clearInterval(interval)
        isScrambling.current = false
      }
      iteration += 1 / 2
    }, 25)
  }

  return (
    <Tag
      onMouseEnter={handleHover}
      className={`cursor-default transition-colors duration-200 ${className}`}
    >
      {currentText}
    </Tag>
  )
}
