'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const features = [
  {
    id: "feat-vista",
    title: "Vista privilegiada",
    desc: "Despierta cada mañana con el Valle y la Sierra de Apaneca en tu horizonte. Una vista que no tiene precio — literalmente.",
    svg: (
      <svg id="feat-vista-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#C9A84C" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    )
  },
  {
    id: "feat-ubica",
    title: "Ubicación estratégica",
    desc: "A la par de Residencial Cádiz, en el corazón de Santa Ana Oeste. Acceso inmediato a servicios, comercio y vías principales.",
    svg: (
      <svg id="feat-ubica-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#C9A84C" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    )
  },
  {
    id: "feat-ciudad",
    title: "Ciudad del futuro",
    desc: "Formarás parte de la futura Ciudad Calderas, el desarrollo urbano moderno más ambicioso del occidente salvadoreño.",
    svg: (
      <svg id="feat-ciudad-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#C9A84C" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.97 5.97 0 0 0-.75-2.985m-.3-3.007a3 3 0 1 0-5.9 0m5.9 0a3.001 3.001 0 1 1-5.9 0m-9.75 3.577a3.001 3.001 0 0 1 4.682-2.72m0 0a5.97 5.97 0 0 1 .75-2.985m-.3-3.007a3 3 0 1 0-5.9 0m5.9 0a3 3 0 1 1-5.9 0" />
      </svg>
    )
  },
  {
    id: "feat-plusvalia",
    title: "Plusvalía garantizada",
    desc: "Entras en la etapa más temprana. Cada calle pavimentada y cada vecino nuevo hace crecer tu inversión.",
    svg: (
      <svg id="feat-plusvalia-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#C9A84C" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
      </svg>
    )
  },
  {
    id: "feat-comunidad",
    title: "Comunidad establecida",
    desc: "Más de 20,000 viviendas en la zona te dan un entorno consolidado y seguro desde el primer día.",
    svg: (
      <svg id="feat-comunidad-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#C9A84C" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.97 5.97 0 0 0-.75-2.985m-.3-3.007a3 3 0 1 0-5.9 0m5.9 0a3.001 3.001 0 1 1-5.9 0m-9.75 3.577a3.001 3.001 0 0 1 4.682-2.72m0 0a5.97 5.97 0 0 1 .75-2.985m-.3-3.007a3 3 0 1 0-5.9 0m5.9 0a3 3 0 1 1-5.9 0" />
      </svg>
    )
  },
  {
    id: "feat-uso",
    title: "Uso residencial",
    desc: "Diseñado para construir la casa de tus sueños en una de las zonas de mayor crecimiento de El Salvador.",
    svg: (
      <svg id="feat-uso-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#C9A84C" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h18" strokeWidth={1.5} />
      </svg>
    )
  }
]

export default function FeaturesSection() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    gsap.registerPlugin(ScrollTrigger)

    const cards = document.querySelectorAll('.feature-card')

    cards.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true,
          },
          delay: i * 0.07,
        }
      )
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return (
    <section id="features-section" className="bg-[#0A0A0A] py-16 md:py-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Header container */}
        <div id="features-header-block" className="text-center mb-10 md:mb-12">
          <h2 id="features-headline" className="text-4xl md:text-5xl font-light text-white mb-3 tracking-tight">
            ¿Por qué este lote es diferente?
          </h2>
          <p id="features-subheadline" className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            No compras metros cuadrados — compras un estilo de vida, una vista sin precio y una inversión que trabaja por ti.
          </p>
        </div>

        {/* Bento grid container */}
        <div id="features-grid-el" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((card, idx) => (
            <div
              key={idx}
              id={card.id}
              className="feature-card bg-[#111111] border border-white/[0.07] rounded-2xl p-7 hover:border-white/[0.15] hover:-translate-y-1 transition-all duration-300 ease-out shadow-lg"
              style={{ opacity: 1 }}
            >
              <div className="mb-5 inline-block p-3 rounded-xl bg-[#1A1A1A] border border-white/5" id={`${card.id}-icon-bg`}>
                {card.svg}
              </div>
              <h3 className="text-xl font-medium text-white mb-3" id={`${card.id}-title`}>
                {card.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed" id={`${card.id}-description`}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
