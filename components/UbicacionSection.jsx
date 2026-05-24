'use client'

import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps'

// Simple controller to handle smooth map panning when locations are selected
function MapController({ center }) {
  const map = useRef(null)
  
  // Custom hook or direct access to map instance can be done here or in-element via onMapInstance
  return null
}

export default function UbicacionSection({ apiKey }) {
  const hasKey = Boolean(apiKey) && apiKey !== 'YOUR_API_KEY' && apiKey !== '';
  
  const landmarks = [
    {
      id: 'lote',
      title: 'Lote - Villas y Quintas de San Luis',
      desc: 'El lote premium de 10x20m (200 m²) con vista privilegiada a la Sierra.',
      coord: { lat: 13.9823, lng: -89.5761 },
      tag: '0 min',
      color: '#C9A84C',
    },
    {
      id: 'cadiz',
      title: 'Residencial Cádiz',
      desc: 'Proyecto residencial colindante consolidado que aporta seguridad y vecindario selecto.',
      coord: { lat: 13.9845, lng: -89.5742 },
      tag: 'A la par',
      color: '#4285F4',
    },
    {
      id: 'calderas',
      title: 'Futura Ciudad Calderas',
      desc: 'El desarrollo urbano planificado más ambicioso y moderno del occidente del país.',
      coord: { lat: 13.9775, lng: -89.5850 },
      tag: '2 min',
      color: '#25D366',
    },
    {
      id: 'santa-ana',
      title: 'Santa Ana Oeste Centro',
      desc: 'Acceso inmediato a supermercados, centros médicos, colegios y comercio vital.',
      coord: { lat: 13.9912, lng: -89.5530 },
      tag: '10 min',
      color: '#EA4335',
    }
  ]

  const [selectedLocation, setSelectedLocation] = useState(landmarks[0])
  const [mapInstance, setMapInstance] = useState(null)

  // Smooth transition of map center
  useEffect(() => {
    if (mapInstance && selectedLocation) {
      mapInstance.panTo(selectedLocation.coord)
      mapInstance.setZoom(15)
    }
  }, [mapInstance, selectedLocation])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Scroll reveal animation for typography elements
    const elements = gsap.utils.toArray('#ubicacion-section [data-reveal]')
    elements.forEach(el => {
      gsap.fromTo(el,
        { y: 30, opacity: 0 },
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
    <section id="ubicacion-section" className="bg-[#080808] py-24 md:py-32 border-t border-white/5 relative">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* SECTION HEADER */}
        <div id="ubicacion-header" className="mb-16 md:mb-20">
          <span 
            id="ubicacion-eyebrow" 
            data-reveal="true" 
            className="block text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-4"
          >
            Conectividad & Entorno
          </span>
          <h2 
            id="ubicacion-headline" 
            data-reveal="true" 
            className="text-4xl md:text-5xl font-light text-white tracking-tight"
            style={{ letterSpacing: '-0.03em' }}
          >
            Ubicación Estratégica
          </h2>
          <p 
            id="ubicacion-subheadline" 
            data-reveal="true" 
            className="text-gray-400 text-lg mt-4 max-w-2xl leading-relaxed"
          >
            Tu patrimonio en el punto de mayor plusvalía del occidente. Junto a polos de desarrollo habitacional de primer nivel y rodeado de naturaleza.
          </p>
        </div>

        {/* INTERACTIVE ROW */}
        <div id="ubicacion-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LANDMARKS LIST - LEFT COLUMN */}
          <div id="landmarks-list-col" className="lg:col-span-5 flex flex-col gap-4">
            <h3 id="landmarks-title" className="text-sm uppercase tracking-widest text-gray-500 mb-2 font-medium">
              Lugares Clave Cercanos
            </h3>
            
            {landmarks.map((loc) => {
              const isSelected = selectedLocation.id === loc.id
              return (
                <button
                  key={loc.id}
                  id={`landmark-card-${loc.id}`}
                  onClick={() => setSelectedLocation(loc)}
                  className={`text-left p-5 rounded-xl border transition-all duration-300 relative overflow-hidden flex flex-col gap-2 ${
                    isSelected 
                      ? 'bg-[#121212] border-[#C9A84C]/50 shadow-lg shadow-[#C9A84C]/5' 
                      : 'bg-[#0E0E0E] border-white/[0.04] hover:border-white/10'
                  }`}
                  style={{ touchAction: 'manipulation' }}
                >
                  <div className="flex items-center justify-between w-full">
                    <span 
                      id={`landmark-title-${loc.id}`} 
                      className={`font-medium transition-colors ${isSelected ? 'text-white' : 'text-gray-300'}`}
                    >
                      {loc.title}
                    </span>
                    <span 
                      id={`landmark-tag-${loc.id}`} 
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 font-mono"
                    >
                      {loc.tag}
                    </span>
                  </div>
                  <p id={`landmark-desc-${loc.id}`} className="text-gray-500 text-sm leading-relaxed">
                    {loc.desc}
                  </p>
                  
                  {/* Small colored indicator */}
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-1 transition-transform" 
                    style={{ 
                      backgroundColor: loc.color,
                      transform: isSelected ? 'scaleY(1)' : 'scaleY(0)' 
                    }} 
                  />
                </button>
              )
            })}
          </div>

          {/* GOOGLE MAPS SHOWCASE - RIGHT COLUMN */}
          <div id="map-showcase-col" className="lg:col-span-7 min-h-[450px] lg:min-h-auto flex flex-col">
            <div 
              id="map-container-wrap" 
              className="w-full h-full min-h-[450px] rounded-2xl overflow-hidden liquid-glass border border-white/[0.08] shadow-2xl relative flex flex-col justify-center items-center"
            >
              {hasKey ? (
                <APIProvider apiKey={apiKey} version="weekly">
                  <Map
                    defaultCenter={landmarks[0].coord}
                    defaultZoom={15}
                    mapId="DEMO_MAP_ID"
                    onMapInstance={(map) => setMapInstance(map)}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                    gestureHandling={'cooperative'}
                    disableDefaultUI={false}
                  >
                    {landmarks.map((loc) => (
                      <AdvancedMarker
                        key={loc.id}
                        position={loc.coord}
                        title={loc.title}
                        onClick={() => setSelectedLocation(loc)}
                      >
                        <Pin 
                          background={loc.color} 
                          glyphColor="#000" 
                          borderColor="transparent"
                        />
                      </AdvancedMarker>
                    ))}
                  </Map>
                </APIProvider>
              ) : (
                /* LUXURY PLACERHOLDER ON MISSING KEY */
                <div id="map-mock-placeholder" className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex flex-col justify-between p-8">
                  {/* Decorative map style vector illustration background */}
                  <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-color-dodge select-none z-0">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                      <circle cx="50%" cy="50%" r="150" fill="none" stroke="#C9A84C" strokeWidth="2" strokeDasharray="5,5" />
                      <circle cx="50%" cy="50%" r="280" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      <circle cx="50%" cy="50%" r="8" fill="#C9A84C" />
                    </svg>
                  </div>

                  {/* Header overlay */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#C9A84C] animate-pulse" />
                      <span className="text-gray-400 font-mono text-xs uppercase tracking-widest">Coordenadas exactas registradas</span>
                    </div>
                    <span className="bg-[#121212] border border-white/10 px-3 py-1 rounded text-xs text-gray-500 font-mono select-none">
                      13.9823° N, 89.5761° W
                    </span>
                  </div>

                  {/* Active Destination Card view inside placeholder */}
                  <div className="relative z-10 bg-[#121212] border border-[#C9A84C]/20 p-6 rounded-xl max-w-md mx-auto my-auto text-center shadow-2xl backdrop-blur-md">
                    <div className="mx-auto w-12 h-12 rounded-full bg-[#C9A84C]/10 flex items-center justify-center mb-4 border border-[#C9A84C]/30 text-[#C9A84C] text-lg font-bold">
                      📍
                    </div>
                    <h4 className="text-white text-lg font-normal mb-2">Google Maps Interactivo</h4>
                    <p className="text-gray-400 text-sm leading-relaxed mb-5">
                      Visualiza las colindancias, Residencial Cádiz y el epicentro de la futura Ciudad Calderas en tiempo real.
                    </p>
                    
                    {/* Setup step instructions directly aligned with Skill guides */}
                    <div className="text-left bg-black/40 rounded-lg p-4 border border-white/5 space-y-2.5">
                      <p className="text-gray-400 font-medium text-xs uppercase tracking-wider mb-1">Para activar este mapa:</p>
                      <div className="flex items-start gap-2.5 text-xs text-gray-400">
                        <span className="bg-[#1C1C1C] text-gray-300 w-5 h-5 rounded-full flex items-center justify-center font-mono flex-shrink-0">1</span>
                        <span>Obtén una clave en la <a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener noreferrer" className="text-[#C9A84C] hover:underline">Google Cloud Console</a>.</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-gray-400">
                        <span className="bg-[#1C1C1C] text-gray-300 w-5 h-5 rounded-full flex items-center justify-center font-mono flex-shrink-0">2</span>
                        <span>Abre <strong>Ajustes</strong> (⚙️ gear icon, esquina superior derecha).</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-gray-400">
                        <span className="bg-[#1C1C1C] text-gray-300 w-5 h-5 rounded-full flex items-center justify-center font-mono flex-shrink-0">3</span>
                        <span>Selecciona <strong>Secrets</strong>, crea la clave <code>GOOGLE_MAPS_PLATFORM_KEY</code> y pega tu API key.</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Footer on Placeholder */}
                  <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between border-t border-white/5 pt-4 text-xs text-gray-600 gap-2">
                    <span>V Villas y Quintas de San Luis — Santa Ana Oeste</span>
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${selectedLocation.coord.lat},${selectedLocation.coord.lng}`}
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-[#C9A84C] hover:underline flex items-center gap-1 font-medium"
                    >
                      Abrir en Google Maps externo →
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
