import HeroSection from '@/components/HeroSection'
import StatsBar from '@/components/StatsBar'
import FeaturesSection from '@/components/FeaturesSection'
import UbicacionSection from '@/components/UbicacionSection'
import NarrativeSection from '@/components/NarrativeSection'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export default function Home() {
  const mapsKey = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

  return (
    <main id="app-home">
      <div className="grain-overlay" aria-hidden="true" id="grain" />
      <HeroSection />
      <StatsBar />
      <FeaturesSection />
      <UbicacionSection apiKey={mapsKey} />
      <NarrativeSection />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
