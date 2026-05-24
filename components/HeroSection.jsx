'use client'

import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Internal Helper Component for Sequential Letter-Reveal
export function AnimatedHeading({ lines, mounted }) {
  return (
    <h1 
      id="hero-heading" 
      className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal text-white mb-6 uppercase" 
      style={{ letterSpacing: '-0.04em', lineHeight: '1.05' }}
    >
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block whitespace-nowrap overflow-hidden" id={`hero-heading-line-${lineIndex}`}>
          {Array.from(line).map((char, charIndex) => {
            const isSpace = char === ' '
            const calculatedDelay = 200 + (lineIndex * line.length * 30) + (charIndex * 30)
            return (
              <span
                key={charIndex}
                id={`hero-char-${lineIndex}-${charIndex}`}
                style={{
                  display: 'inline-block',
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateX(0)' : 'translateX(-18px)',
                  transition: 'opacity 500ms ease, transform 500ms ease',
                  transitionDelay: `${calculatedDelay}ms`
                }}
              >
                {isSpace ? '\u00A0' : char}
              </span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true)
    }, 50)
    gsap.registerPlugin(ScrollTrigger)

    // Subtitle parallax and header animations
    gsap.to('.hero-content', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    return () => {
      clearTimeout(timer)
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const headingLines = ["Tu terreno.", "Tu legado.", "Tu vista."]

  const handleScrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      id="hero" 
      className="hero-section relative h-screen min-h-[650px] flex flex-col justify-between overflow-hidden bg-black"
    >
      {/* BACKGROUND VIDEO - RAW WITH ZERO OVERLAYS */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover z-0"
        id="hero-bg-video"
      >
        <source src="https://res.cloudinary.com/dsthjkt6f/video/upload/f_ed_d_bc_a_ec_mp__mcmdmg.mp4" type="video/mp4" />
      </video>

      {/* NAVBAR */}
      <nav id="main-nav" className="relative z-10 px-6 md:px-12 lg:px-16 pt-6">
        <div className="liquid-glass rounded-xl px-6 py-4 flex items-center justify-between" id="nav-inner-bar">
          <span 
            id="brand-name" 
            className="text-2xl font-semibold tracking-tight text-white cursor-pointer select-none"
            onClick={() => handleScrollTo('hero')}
          >
            VQS
          </span>
          
          <div id="nav-links" className="hidden md:flex gap-8 items-center">
            <button 
              id="nav-link-lote" 
              onClick={() => handleScrollTo('narrative-section')}
              className="text-sm text-white/80 hover:text-white transition-colors cursor-pointer bg-transparent border-none outline-none"
            >
              Lote
            </button>
            <button 
              id="nav-link-ubicacion" 
              onClick={() => handleScrollTo('narrative-section')}
              className="text-sm text-white/80 hover:text-white transition-colors cursor-pointer bg-transparent border-none outline-none"
            >
              Ubicación
            </button>
            <button 
              id="nav-link-carac" 
              onClick={() => handleScrollTo('features-section')}
              className="text-sm text-white/80 hover:text-white transition-colors cursor-pointer bg-transparent border-none outline-none"
            >
              Características
            </button>
            <button 
              id="nav-link-contact" 
              onClick={() => handleScrollTo('final-cta')}
              className="text-sm text-white/80 hover:text-white transition-colors cursor-pointer bg-transparent border-none outline-none"
            >
              Contacto
            </button>
          </div>

          <button 
            id="nav-action-btn" 
            className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors cursor-pointer"
            onClick={() => handleScrollTo('narrative-section')}
          >
            Ver Lote →
          </button>
        </div>
      </nav>

      {/* HERO CONTENT CONTAINER */}
      <div className="hero-content relative z-10 px-6 md:px-12 lg:px-16 flex-1 flex flex-col justify-end pb-12 lg:pb-16 select-none">
        <div className="lg:grid lg:grid-cols-2 lg:items-end gap-12">
          
          {/* Columna izquierda — Text & Buttons */}
          <div id="hero-left-column">
            
            {/* Animated heading */}
            <AnimatedHeading lines={headingLines} mounted={mounted} />

            {/* Subheadline (stretches with FadeIn delay 800ms) */}
            <p 
              id="hero-subtitle"
              className="text-base md:text-lg text-gray-200 mb-6 drop-shadow-md text-balance leading-relaxed"
              style={{
                transition: 'opacity 1000ms ease, transform 1000ms ease',
                transitionDelay: '800ms',
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(10px)'
              }}
            >
              Lote 10 × 20 en Villas y Quintas de San Luis — con vista al Valle y la Sierra de Apaneca.
            </p>

            {/* CTA Buttons (FadeIn delay 1200ms) */}
            <div 
              id="hero-actions"
              className="flex flex-wrap gap-4"
              style={{
                transition: 'opacity 1000ms ease, transform 1000ms ease',
                transitionDelay: '1200ms',
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(10px)'
              }}
            >
              <button
                id="hero-cta-btn"
                className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors text-center cursor-pointer shadow-lg"
                onClick={() => handleScrollTo('final-cta')}
              >
                Quiero este lote →
              </button>
              <a
                id="hero-whatsapp-btn"
                href="https://wa.me/50370910883?text=Hola%2C%20me%20interesa%20el%20lote%20en%20Villas%20y%20Quintas%20de%20San%20...%20Luis"
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors text-center flex items-center justify-center gap-2"
              >
                Ver en WhatsApp
              </a>
            </div>

          </div>

          {/* Columna derecha — Location Badge (FadeIn delay 1400ms) */}
          <div 
            id="hero-right-column"
            className="flex items-end justify-start lg:justify-end mt-8 lg:mt-0"
            style={{
              transition: 'opacity 1000ms ease, transform 1000ms ease',
              transitionDelay: '1400ms',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(10px)'
            }}
          >
            <div id="hero-badge-card" className="liquid-glass border border-white/20 px-6 py-4 rounded-xl shadow-2xl">
              <span id="hero-badge-main" className="text-xl md:text-2xl font-light text-white block">
                Villas y Quintas de San Luis
              </span>
              <span id="hero-badge-sub" className="text-sm text-white/70 block mt-1">
                Santa Ana Oeste · El Salvador
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
