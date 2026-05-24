'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function NarrativeSection() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Reveal elements with scroll trigger
    const reveals = gsap.utils.toArray('#narrative-section [data-reveal]')
    reveals.forEach(el => {
      gsap.fromTo(el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const specItems = [
    'Lote Selecto 10 × 20 metros (200 m²)',
    'Topografía de Uso Residencial Premium',
    'Colindancia Inmediata a Residencial Cádiz',
    'Vista Escénica al Valle y Sierra de Apaneca',
    'Villas y Quintas de San Luis',
    'Conectividad Directa con Futura Ciudad Calderas',
    'Santa Ana Oeste, El Salvador',
    'Entorno Consolidado de +20,000 Residencias',
    'Plusvalía Acelerada en Etapa Semilla'
  ]

  return (
    <section id="narrative-section" className="bg-[#060606] py-24 md:py-32 border-t border-white/5">
      <div id="narrative-container" className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left emotional story column */}
        <div id="narrative-left-col">
          <span 
            id="narrative-eyebrow" 
            data-reveal="true" 
            className="block text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-4"
          >
            Horizonte de Inversión
          </span>
          
          <h2 
            id="narrative-headline" 
            data-reveal="true" 
            className="text-4xl md:text-5xl font-light text-white leading-tight mb-8"
            style={{ letterSpacing: '-0.03em' }}
          >
            Las grandes ciudades<br />no avisan cuando despegan.
          </h2>
          
          <div id="narrative-paragraphs" data-reveal="true" className="space-y-6 mb-8">
            <p id="narrative-p1" className="text-gray-400 text-lg leading-relaxed">
              Pocas veces coinciden el tiempo, la ubicación y el precio en un solo lugar. Este lote representa el umbral de entrada a uno de los ecosistemas urbanos de mayor expansión y prestigio del occidente salvadoreño.
            </p>
            <p id="narrative-p2" className="text-gray-400 text-lg leading-relaxed">
              Adquirir en la fase más temprana de Villas y Quintas de San Luis es un privilegio estratégico. Es anticipar la curva del mercado: mientras la infraestructura vial y la densificación comercial avanzan, la plusvalía de tu suelo trabaja de manera silenciosa pero constante.
            </p>
            <p id="narrative-p3" className="text-gray-400 text-lg leading-relaxed">
              Quienes saben descifrar el futuro del territorio ya están consolidando su patrimonio. ¿Aseguras tu espacio o serás espectador del próximo gran polo metropolitano?
            </p>
          </div>
          
          <div id="narrative-cta-wrapper" data-reveal="true">
            <a 
              id="narrative-reserve-btn"
              href="https://wa.me/50370910883?text=Hola%2C%20quiero%20reservar%20el%20lote%20en%20Villas%20y%20Quintas%20de%20San%20Luis"
              className="inline-block bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Reservar mi patrimonio ahora →
            </a>
          </div>
        </div>

        {/* Right card summary column */}
        <div id="narrative-right-col" data-reveal="true">
          <div id="narrative-summary-card" className="bg-[#111111] border border-white/[0.08] rounded-2xl p-8 shadow-2xl">
            <h3 id="narrative-summary-title" className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-medium">
              Ficha Técnica del Inmueble
            </h3>
            
            <ul id="narrative-spec-list" className="divide-y divide-white/5">
              {specItems.map((item, index) => (
                <li 
                  key={index} 
                  id={`narrative-item-${index}`} 
                  className="flex items-start gap-4 py-3 border-b border-white/5 last:border-0"
                >
                  <span className="text-[#C9A84C] font-semibold text-sm mt-0.5 flex-shrink-0" id={`narrative-item-check-${index}`}>
                    ✓
                  </span>
                  <span className="text-gray-300 text-sm" id={`narrative-item-text-${index}`}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  )
}
