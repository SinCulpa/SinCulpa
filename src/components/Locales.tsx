const locales = [
  { nombre: 'Level 360', direccion: 'Alem 951', mapa: 'Alem 951, Tandil' },
  { nombre: 'El Cimarrón', direccion: 'Av. Brasil 581', mapa: 'Av. Brasil 581, Tandil' },
  { nombre: 'Epicúreo', direccion: 'Av. Don Bosco 536', mapa: 'Av. Don Bosco 536, Tandil' },
  { nombre: 'Carnicería Alberdi', direccion: 'Esquina Alberdi y Pinto', mapa: 'Alberdi y Pinto, Tandil' },
  { nombre: 'Almacén Don Martin', direccion: 'Pinto 137', mapa: 'Pinto 137, Tandil' },
  { nombre: 'Vitalcer', direccion: '9 de Julio 444', mapa: '9 de Julio 444, Tandil' },
  { nombre: 'La Despensa', direccion: 'Av. España 407', mapa: 'Av. España 407, Tandil' },
  { nombre: 'La Moviola', direccion: 'Av. Bolívar 307', mapa: 'Av. Bolívar 307, Tandil' },
]

export function Locales() {
  return (
    <section id="locales" style={{ scrollMarginTop: '70px' }}>
      <h2 className="text-xs font-semibold text-[#8a7560] uppercase tracking-widest mb-3 pl-1">
        Dónde encontrarnos
      </h2>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-[#d4c9b0] overflow-hidden shadow-sm">
        <div className="divide-y divide-[#ede5d8]">
          {locales.map((local) => (
            <a
              key={local.nombre}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(local.mapa)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 px-5 py-4 hover:bg-[#fdf8f2] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#f5ede0] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#6b5040]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[#3a2a1a] font-semibold text-sm">{local.nombre}</p>
                <p className="text-[#9a8878] text-xs mt-0.5">{local.direccion}</p>
              </div>
              <span className="ml-auto text-xs text-[#8a6e4b] font-medium flex-shrink-0">Ver mapa</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
