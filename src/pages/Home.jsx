import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import ProductCard from '../components/features/ProductCard'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const PH = '/images/Placeholder.png'

const encodeCategoryName = (name) => encodeURIComponent(name)

/* Hero Slider */
function HeroSlider({ heroBanners = [] }) {
  const [cur, setCur] = useState(0)
  useEffect(() => {
    if (!heroBanners.length) return
    const t = setInterval(() => setCur(c => (c + 1) % heroBanners.length), 4000)
    return () => clearInterval(t)
  }, [heroBanners.length])
  if (!heroBanners.length) return <div className="relative overflow-hidden rounded-[6px] h-[400px] xl:h-[516px] bg-[#f3f4f6]" />
  return (
    <div className="relative overflow-hidden rounded-[6px] h-[400px] xl:h-[516px] bg-[#f3f4f6]">
      {heroBanners.map((src, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === cur ? 'opacity-100' : 'opacity-0'}`}>
          <img src={src} alt={`Slide ${i+1}`} className="w-full h-full object-cover rounded-[6px]"
            onError={e => { e.target.src = PH }} />
        </div>
      ))}
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
        {heroBanners.map((_, i) => (
          <button key={i} onClick={() => setCur(i)}
            className={`h-2 rounded-full transition-all ${i === cur ? 'bg-primary w-4' : 'bg-white/70 w-2'}`} />
        ))}
      </div>
    </div>
  )
}


/* Countdown */
function CountdownTimer({ endTime }) {
  const calcRemaining = () => {
    if (!endTime) return { d: 0, h: 0, m: 0, s: 0 }
    const diff = Math.max(0, Math.floor((new Date(endTime) - Date.now()) / 1000))
    const d = Math.floor(diff / 86400)
    const h = Math.floor((diff % 86400) / 3600)
    const m = Math.floor((diff % 3600) / 60)
    const s = diff % 60
    return { d, h, m, s }
  }

  const [t, setT] = useState(calcRemaining)
  useEffect(() => {
    const id = setInterval(() => setT(calcRemaining), 1000)
    return () => clearInterval(id)
  }, [endTime])
  const p2 = n => String(n).padStart(2,'0')
  return (
    <div className="flex gap-1 justify-center">
      {[['d',t.d,'days'],['h',t.h,'hrs'],['m',t.m,'mins'],['s',t.s,'secs']].map(([k,v,l]) => (
        <div key={k} className="bg-white rounded shadow text-center px-1.5 py-1 min-w-[40px]">
          <div className="text-[14px] font-bold text-[#1f2937] leading-none">{p2(v)}</div>
          <div className="text-[8px] text-[#6b7280] uppercase mt-0.5">{l}</div>
        </div>
      ))}
    </div>
  )
}

// Helper to get badge color based on label
function getBadgeColor(badgeLabel) {
  if (!badgeLabel) return 'bg-[#0080FF]' 
  const label = badgeLabel.toLowerCase()
  if (label === 'new') return 'bg-green-500'
  if (label === 'flash sale' || label === 'flash') return 'bg-orange-500'
  if (label === 'hot sale' || label === 'hot') return 'bg-red-500'
  return 'bg-[#0080FF]' 
}

function ProductCardWithBadge({ product, showBadge = true }) {
  const navigate = useNavigate()
  const [hovered, setHovered] = useState(false)
  const badgeColor = product.badge ? getBadgeColor(product.badge) : null
  const hoverImage = product.image2 || null
  
  return (
    <div className="cursor-pointer group" onClick={() => navigate(`/product/${product._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative bg-white rounded-lg overflow-hidden border border-[#f3f4f6] group-hover:border-[#0080FF]/30 transition-all">
        {showBadge && product.badge && (
          <span className={`absolute top-2 left-2 z-10 text-[10px] font-bold px-2 py-1 text-white rounded ${badgeColor}`}>
            {product.badge}
          </span>
        )}
        <div className="aspect-square overflow-hidden bg-[#f9fafb]">
          <img 
            src={(hovered && hoverImage) ? hoverImage : (product.image || PH)} 
            alt={product.title}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            onError={e => { e.target.src = PH }}
          />
        </div>
        <div className="p-3">
          <p className="text-[13px] font-medium text-[#374151] line-clamp-2 min-h-[40px]">{product.title}</p>
          <p className="text-[15px] font-bold text-[#111827] mt-1">${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</p>
          {product.oldPrice && (
            <p className="text-[11px] text-[#9ca3af] line-through">${typeof product.oldPrice === 'number' ? product.oldPrice.toFixed(2) : product.oldPrice}</p>
          )}
        </div>
      </div>
    </div>
  )
}


/* Featured Products Row */
function FeaturedProductsRow({ products, navigate }) {
  const rowRef = useRef(null)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    if (!rowRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = rowRef.current
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4)
  }

  useEffect(() => {
    const el = rowRef.current
    if (el) {
      el.addEventListener('scroll', checkScroll)
      checkScroll()
      return () => el.removeEventListener('scroll', checkScroll)
    }
  }, [products])

  const scrollRight = () => {
    if (rowRef.current) rowRef.current.scrollBy({ left: 220, behavior: 'smooth' })
  }

  return (
    <div className="md:col-span-2">
      <div className="bg-white border border-[#f3f4f6] rounded p-3 relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[14px] font-bold text-[#1f2937]">Featured Products</h3>
        </div>
        <div className="relative flex items-center">
          <div
            ref={rowRef}
            className="flex gap-2 overflow-x-auto no-scrollbar"
            style={{ scrollbarWidth: 'none' }}
          >
            {products.map(p => (
              <FeaturedProductItem key={p._id} p={p} navigate={navigate} />
            ))}
          </div>
          {canScrollRight && (
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-[26px] h-[26px] rounded-full bg-white border border-[#e5e7eb] shadow flex items-center justify-center hover:bg-[#0080FF] hover:text-white hover:border-[#0080FF] transition-all z-10 flex-shrink-0"
              style={{ marginLeft: 4 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}


/* Featured Product Item */
function FeaturedProductItem({ p, navigate }) {
  const [hovered, setHovered] = useState(false)
  const hoverImage = p.image2 || null
  return (
    <div
      className="flex items-center gap-2 p-2 border border-[#f3f4f6] rounded hover:border-[#0080FF]/30 transition-colors cursor-pointer flex-shrink-0"
      style={{ minWidth: 195, maxWidth: 210 }}
      onClick={() => navigate(`/product/${p._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="w-[50px] h-[50px] flex-shrink-0 bg-[#f9fafb] rounded overflow-hidden">
        <img
          src={(hovered && hoverImage) ? hoverImage : (p.image || PH)}
          alt={p.title}
          className="w-full h-full object-contain transition-transform duration-300"
          onError={e => { e.target.src = PH }}
        />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-[#374151] font-medium leading-tight line-clamp-2" style={{ maxWidth: 120 }}>
          {p.title}
        </p>
        <p className="text-[13px] font-bold text-[#111827] mt-0.5">
          ${typeof p.price === 'number' ? p.price.toFixed(2) : p.price}
        </p>
        {p.oldPrice && (
          <p className="text-[10px] text-[#9ca3af] line-through">
            ${typeof p.oldPrice === 'number' ? p.oldPrice.toFixed(2) : p.oldPrice}
          </p>
        )}
      </div>
    </div>
  )
}


/* Classified Ad Card */
function ClassifiedAdCard({ item, navigate }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div className="flex-shrink-0 w-[160px] cursor-pointer group"
      onClick={() => navigate(`/product/${item._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      <div className="relative w-full aspect-square rounded-[6px] overflow-hidden bg-white border border-[#e5e7eb] group-hover:border-[#0080FF]/30 transition-colors mx-auto">
        {item.badge && (
          <span className={`absolute top-1.5 left-1.5 z-10 text-[10px] font-bold px-1.5 py-0.5 text-white rounded ${getBadgeColor(item.badge)}`}>
            {item.badge}
          </span>
        )}
        <img src={(hovered && item.image2) ? item.image2 : (item.image || PH)} alt={item.title}
          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform"
          onError={e => { e.target.src = PH }} />
      </div>
      <div className="text-center mt-1.5">
        <p className="text-[11px] font-normal text-[#374151] line-clamp-2 leading-tight mb-1">{item.title}</p>
        <p className="text-[13px] font-bold text-[#111827]">${typeof item.price === 'number' ? item.price.toFixed(2) : item.price}</p>
      </div>
    </div>
  )
}


/* PreOrder Card */
function PreOrderCard({ p, navigate }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div className="cursor-pointer group border border-[#f3f4f6] rounded p-2 hover:border-[#0080FF]/30 transition-colors"
      onClick={() => navigate(`/product/${p._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      <div className="relative">
        {p.badge && (
          <span className={`absolute top-0 left-0 z-10 text-[10px] font-bold px-1.5 py-0.5 text-white rounded ${getBadgeColor(p.badge)}`}>
            {p.badge}
          </span>
        )}
        <div className="aspect-square overflow-hidden bg-[#f9fafb] rounded mb-2">
          <img src={(hovered && p.image2) ? p.image2 : (p.image || PH)} alt={p.title}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform"
            onError={e => { e.target.src = PH }} />
        </div>
      </div>
      <p className="text-[11px] text-[#4b5563] line-clamp-2 leading-tight">{p.title}</p>
      <p className="text-[13px] font-bold text-[#111827] mt-1">${typeof p.price === 'number' ? p.price.toFixed(2) : p.price}</p>
    </div>
  )
}
