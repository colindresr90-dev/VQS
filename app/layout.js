import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata = {
  title: 'Lote en Villas y Quintas de San Luis — Santa Ana, El Salvador',
  description: 'Lote 10×20 con vista al Valle y Sierra de Apaneca. Futuro Ciudad Calderas, Santa Ana Oeste. Zona con +20,000 viviendas. Contacta: 7091-0883',
  openGraph: {
    title: 'Lote Premium — Villas y Quintas de San Luis',
    description: 'Tu terreno en la futura Ciudad Calderas, Santa Ana Oeste, El Salvador. Vista privilegiada, ubicación estratégica, plusvalía garantizada.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased bg-[#080808] text-white`}>
        {children}
      </body>
    </html>
  )
}
