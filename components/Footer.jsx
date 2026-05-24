export default function Footer() {
  return (
    <footer id="main-footer" className="bg-[#050505] border-t border-white/5 py-12">
      <div id="footer-container" className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div id="footer-logo-section">
          <span id="footer-logo" className="text-xl font-semibold text-white">VQS</span>
          <p id="footer-tagline" className="text-gray-500 text-sm mt-1">Villas y Quintas de San Luis · Santa Ana, El Salvador</p>
        </div>
        <div id="footer-copy-section">
          <p id="footer-copyright" className="text-gray-600 text-xs">© 2025 Villas y Quintas de San Luis. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
