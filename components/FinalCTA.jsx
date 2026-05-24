'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function FinalCTA() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    
    // Reveal animation
    const reveals = gsap.utils.toArray('#final-cta [data-reveal]')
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

  return (
    <section id="final-cta" className="bg-gradient-to-b from-[#0A0A0A] to-[#111111] py-32 md:py-40 border-t border-white/5">
      <div className="text-center max-w-3xl mx-auto px-6">
        <span 
          id="cta-eyebrow" 
          data-reveal="true" 
          className="inline-block text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-6"
        >
          Disponibilidad limitada
        </span>
        
        <h2 
          id="cta-headline" 
          data-reveal="true" 
          className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight tracking-tight"
          style={{ letterSpacing: '-0.03em' }}
        >
          Tu terreno en El Salvador<br />te está esperando.
        </h2>
        
        <p 
          id="cta-subheadline" 
          data-reveal="true" 
          className="text-gray-400 text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Los lotes en etapa de desarrollo se van rápido — y este no será la excepción. Contáctanos hoy para precio, condiciones y disponibilidad.
        </p>
        
        <div 
          id="cta-buttons-container" 
          data-reveal="true" 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            id="cta-whatsapp-btn"
            href="https://wa.me/50370910883?text=Hola%2C%20me%20interesa%20el%20lote%20en%20Villas%20y%20Quintas%20de%20San%20Luis%2C%20%C2%BFpuede%20darme%20m%C3%A1s%20informaci%C3%B3n%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#25D366] text-white px-10 py-4 rounded-xl text-lg font-medium hover:bg-[#20BD5C] transition-colors flex items-center gap-3 justify-center shadow-lg hover:shadow-emerald-500/20"
          >
            {/* WhatsApp Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24" className="flex-shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Escribir por WhatsApp
          </a>
          
          <a
            id="cta-phone-btn"
            href="tel:+50370910883"
            className="w-full sm:w-auto border border-white/20 text-white px-10 py-4 rounded-xl text-lg font-medium hover:bg-white/5 transition-colors flex items-center gap-3 justify-center hover:border-white/40"
          >
            {/* Phone Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="24" height="24" className="flex-shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 0 1-7.108-7.108c-.115-.44.05-1.213.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
            </svg>
            Llamar: 7091-0883
          </a>
        </div>
        
        <p 
          id="cta-location" 
          data-reveal="true" 
          className="text-gray-600 text-sm mt-8"
        >
          📍 Villas y Quintas de San Luis — Santa Ana Oeste, El Salvador
        </p>
      </div>
    </section>
  )
}
