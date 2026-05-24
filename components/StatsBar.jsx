'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function StatsBar() {
  const statRefs = useRef([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    statRefs.current.forEach(el => {
      if (!el) return
      const targetValStr = el.getAttribute('data-target')
      if (!targetValStr) return
      const target = parseInt(targetValStr, 10)
      const suffix = el.getAttribute('data-suffix') || ''
      if (isNaN(target)) return

      const countProgress = { val: 0 }
      gsap.to(countProgress, {
        val: target,
        duration: 1.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true
        },
        onUpdate: () => {
          if (target >= 1000) {
            el.textContent = Math.floor(countProgress.val).toLocaleString('es-SV') + suffix
          } else {
            el.textContent = Math.floor(countProgress.val) + suffix
          }
        }
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const stats = [
    {
      id: "stat-size",
      target: "200",
      suffix: " m²",
      label: "Tamaño del lote",
      isFixed: false,
      text: ""
    },
    {
      id: "stat-viviendas",
      target: "20000",
      suffix: "+",
      label: "Viviendas en la zona",
      isFixed: false,
      text: ""
    },
    {
      id: "stat-disponible",
      target: "1",
      suffix: "",
      label: "Lote disponible",
      isFixed: false,
      text: ""
    },
    {
      id: "stat-desarrollo",
      target: null,
      suffix: "",
      label: "Futuro desarrollo",
      isFixed: true,
      text: "Ciudad Calderas"
    }
  ]

  return (
    <div id="stats-section" className="bg-[#0A0A0A] border-y border-white/5 py-12 md:py-16">
      <div id="stats-container" className="max-w-6xl mx-auto px-6 md:px-12">
        <div id="stats-grid" className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.id} 
              id={stat.id} 
              className="flex flex-col justify-center items-center text-center md:items-start md:text-left border-r border-[#ffffff08] last:border-0 pr-4"
            >
              <div className="text-4xl md:text-5xl font-light text-white tracking-tight">
                {stat.isFixed ? (
                  <span id={`${stat.id}-fixed-val`}>{stat.text}</span>
                ) : (
                  <span
                    id={`${stat.id}-count-val`}
                    ref={el => { statRefs.current[index] = el }}
                    data-target={stat.target}
                    data-suffix={stat.suffix}
                  >
                    0{stat.suffix}
                  </span>
                )}
              </div>
              <span id={`${stat.id}-label`} className="text-sm text-gray-500 mt-2 uppercase tracking-widest font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
