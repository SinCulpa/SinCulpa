import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'

const FAVORITO_ID = 'snack-energetico'
const BADGE_TEXT = 'EL MÁS ELEGIDO • LIBRE DE CULPA • '

const SPECS = [
  { label: 'Ideal para', value: 'media tarde' },
  { label: 'Sin', value: 'azúcares procesados' },
  { label: 'Formato', value: 'individual' },
]

export function Favorito() {
  const product = products.find((p) => p.id === FAVORITO_ID)
  const { items, setQty } = useCartStore()
  if (!product) return null

  const qty = items.find((i) => i.productId === product.id)?.qty ?? 0

  return (
    <section id="favorito" style={{ scrollMarginTop: '70px' }}>
      <h2 className="text-xs font-semibold text-[#8a7560] uppercase tracking-widest mb-3 pl-1">
        El favorito
      </h2>

      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-[#d4c9b0] overflow-hidden shadow-sm">
        {/* Imagen + badge circular */}
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-[4/3] object-cover"
          />
          <div className="absolute -bottom-10 right-5 w-24 h-24 rounded-full bg-[#4a3728] shadow-lg flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full favorito-spin">
              <defs>
                <path id="favorito-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text fill="#f5f0e8" fontSize="9.2" fontWeight="600" letterSpacing="1.2">
                <textPath href="#favorito-circle" textLength="228" lengthAdjust="spacing">{BADGE_TEXT}</textPath>
              </text>
            </svg>
            <span className="text-2xl">⭐</span>
          </div>
        </div>

        {/* Texto */}
        <div className="p-5 pt-6">
          <span className="inline-block text-xs bg-[#e8dfd0] text-[#8a6e4b] font-semibold px-2.5 py-1 rounded-full mb-3">
            El más elegido
          </span>
          <h3 className="text-[#3a2a1a] font-bold text-2xl leading-tight mb-2">
            {product.name}
          </h3>
          <p className="text-[#6b5040] text-sm leading-relaxed mb-4">
            El snack que más piden. Práctico para llevar a donde vayas y perfecto para
            recargar energía entre comidas, sin resignar sabor.
          </p>

          <dl className="grid grid-cols-3 gap-2 mb-5">
            {SPECS.map((spec) => (
              <div key={spec.label} className="bg-[#fdf8f2] border border-[#ede5d8] rounded-xl px-2 py-2.5 text-center">
                <dt className="text-[10px] uppercase tracking-widest text-[#9a8878]">{spec.label}</dt>
                <dd className="text-[#4a3728] text-xs font-semibold mt-0.5">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex items-center justify-between gap-4">
            <p className="text-[#4a3728] font-bold text-2xl">
              ${product.price.toLocaleString('es-AR')}
            </p>
            <button
              onClick={() => setQty(product.id, qty + 1)}
              className="flex-1 max-w-[220px] bg-[#4a3728] text-[#f5f0e8] font-semibold text-sm py-3 rounded-full hover:bg-[#3a2a1a] active:scale-[0.98] transition-all"
            >
              {qty > 0 ? `Sumar otro (${qty} en tu pedido)` : 'Sumar a tu pedido'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
