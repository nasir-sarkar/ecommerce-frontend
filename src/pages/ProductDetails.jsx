import { useState, useEffect, useRef } from 'react'
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom'
import Container from '../components/common/Container'
import { useAuth } from '../context/AuthContext'

const PH      = '/images/Placeholder.png'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'


/* Star row */
function StarRow({ filled = 0, size = 14, interactive = false, onSelect }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <svg
          key={s}
          width={size} height={size} viewBox="0 0 20 20"
          fill={(interactive ? (hovered || filled) : filled) >= s ? '#f5a623' : '#d1d5db'}
          className={interactive ? 'cursor-pointer' : ''}
          onMouseEnter={interactive ? () => setHovered(s) : undefined}
          onMouseLeave={interactive ? () => setHovered(0) : undefined}
          onClick={interactive && onSelect ? () => onSelect(s) : undefined}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}


/* Add-to-Cart popup modal */
function CartModal({ productTitle, onVisitCart, onContinue }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-6 text-center">
        {/* Success icon */}
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-[15px] font-bold text-[#292933] mb-1">Added to Cart!</h3>
        <p className="text-[13px] text-[#6b7280] mb-5 line-clamp-2">{productTitle}</p>
        <div className="flex gap-3">
          <button
            onClick={onContinue}
            className="flex-1 py-2.5 border border-[#d1d5db] text-[13px] font-semibold text-[#374151] rounded-lg hover:bg-[#f9fafb] transition-colors"
          >
            Continue Shopping
          </button>
          <button
            onClick={onVisitCart}
            className="flex-1 py-2.5 bg-[#0080FF] text-white text-[13px] font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Visit Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProductDetails() {
  const { id }   = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn } = useAuth()

  const flashDiscountedPrice = location.state?.discountedPrice ?? null

  const [product,         setProduct]         = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [loading,         setLoading]         = useState(true)
  const [error,           setError]           = useState(null)
  const [mainImg,         setMainImg]         = useState(PH)
  const [selectedColor,   setSelectedColor]   = useState(null)
  const [selectedAttr,    setSelectedAttr]    = useState(null)
  const [qty,             setQty]             = useState(1)
  const [isAdding,        setIsAdding]        = useState(false)
  const [isBuying,        setIsBuying]        = useState(false)
  const [activeTab,       setActiveTab]       = useState('description')
  const [showCartModal,   setShowCartModal]   = useState(false)
  const [loginAlert,      setLoginAlert]      = useState(false)

  // Reviews state
  const [reviews,    setReviews]    = useState([])
  const [avgRating,  setAvgRating]  = useState(0)
  const [reviewsLoading, setReviewsLoading] = useState(false)

  const descRef    = useRef(null)
  const relatedRef = useRef(null)
  const reviewsRef = useRef(null)

  const scrollToSection = (ref, tab) => {
    setActiveTab(tab)
    if (ref.current) {
      const top = ref.current.getBoundingClientRect().top + window.scrollY - 90
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const res  = await fetch(`${API_URL}/products/${id}`)
        if (!res.ok) throw new Error('Product not found')
        const data = await res.json()
        setProduct(data)
        setMainImg(data.image || PH)
        if (data.category) {
          const r  = await fetch(`${API_URL}/products?category=${encodeURIComponent(data.category)}&limit=7`)
          if (r.ok) {
            const rd = await r.json()
            setRelatedProducts((rd.products || []).filter(p => p._id !== id).slice(0, 6))
          }
        }
      } catch (err) {
        setError(err.message || 'Failed to load')
      } finally {
        setLoading(false)
      }
    }
    if (id) load()
  }, [id])

  // Load product reviews
  useEffect(() => {
    if (!id) return
    const loadReviews = async () => {
      setReviewsLoading(true)
      try {
        const r    = await fetch(`${API_URL}/product-reviews/${id}`)
        const data = await r.json()
        if (data.success) {
          setReviews(data.reviews || [])
          setAvgRating(data.avgRating || 0)
        }
      } catch { /* ignore */ }
      finally { setReviewsLoading(false) }
    }
    loadReviews()
  }, [id])

  const isOutOfStock = product && (product.stockCount === 0 || product.stockCount == null)

  // Product-level discount (discount / discountType / discountDateRange)
  const isProductDiscountActive = (() => {
    if (!product || !product.discount || product.discount <= 0) return false
    if (!product.discountDateRange || !product.discountDateRange.trim()) return true
    const parts = product.discountDateRange.split(/\s+to\s+/i)
    if (parts.length !== 2) return true
    const now   = new Date()
    const start = new Date(parts[0].trim())
    const end   = new Date(parts[1].trim())
    end.setHours(23, 59, 59, 999)
    return now >= start && now <= end
  })()

  const productDiscountedPrice = (() => {
    if (!isProductDiscountActive || !product) return null
    if (product.discountType === 'percent') {
      return Math.max(0, product.price - (product.price * product.discount) / 100)
    }
    return Math.max(0, product.price - product.discount)
  })()

  const effectivePrice = flashDiscountedPrice !== null
    ? flashDiscountedPrice
    : (productDiscountedPrice !== null ? productDiscountedPrice : product?.price)

  // Get selected variant string for cart
  const getSelectedVariantString = () => {
    const variants = []
    if (selectedColor) variants.push(selectedColor)
    if (selectedAttr) variants.push(selectedAttr)
    return variants.join(' / ')
  }

  /*  Guard: must be logged in */
  const guardLogin = () => {
    if (!isLoggedIn) {
      setLoginAlert(true)
      setTimeout(() => setLoginAlert(false), 3500)
      return false
    }
    return true
  }


  /* Add to cart (localStorage) */
  const saveToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const selectedVariant = getSelectedVariantString()
    const idx  = cart.findIndex(i => i._id === product._id && i.selectedVariant === selectedVariant)
    if (idx !== -1) cart[idx].quantity = (cart[idx].quantity || 1) + qty
    else cart.push({
      _id:             product._id,
      title:           product.title,
      image:           product.image,
      price:           effectivePrice,          // ← discounted price if from flash sale
      originalPrice:   (flashDiscountedPrice !== null || productDiscountedPrice !== null) ? product.price : undefined,
      stockCount:      product.stockCount,
      seller:          product.seller || '',
      selectedVariant: selectedVariant,
      quantity:        qty,
      brand:           product.brand || '',
      category:        product.category || '',
    })
    localStorage.setItem('cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const handleAddToCart = () => {
    if (isOutOfStock || !guardLogin()) return
    setIsAdding(true)
    try {
      saveToCart()
      setShowCartModal(true)
    } catch { /* ignore */ }
    finally { setIsAdding(false) }
  }

  const handleBuyNow = () => {
    if (isOutOfStock || !guardLogin()) return
    setIsBuying(true)
    try {
      const item = {
        _id:             product._id,
        title:           product.title,
        image:           product.image,
        price:           effectivePrice,         // ← discounted price if from flash sale
        originalPrice:   (flashDiscountedPrice !== null || productDiscountedPrice !== null) ? product.price : undefined,
        stockCount:      product.stockCount,
        seller:          product.seller || '',
        selectedVariant: getSelectedVariantString(),
        quantity:        qty,
        brand:           product.brand || '',
        category:        product.category || '',
      }
      localStorage.setItem('buyNowItem', JSON.stringify(item))
      navigate('/checkout?mode=buynow')
    } catch { /* ignore */ }
    finally { setIsBuying(false) }
  }

  const fmt = p => Number(p).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  // Get colors and attributes from the new variation structure
  const getColors = () => {
    if (!product?.variation?.colors || !Array.isArray(product.variation.colors)) return []
    return product.variation.colors.filter(c => c && c.trim())
  }

  const getAttributes = () => {
    if (!product?.variation?.attributes || !Array.isArray(product.variation.attributes)) return []
    return product.variation.attributes.filter(a => a && a.trim())
  }

  const hasVariations = getColors().length > 0 || getAttributes().length > 0

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0080FF] mx-auto" />
        <p className="mt-2 text-sm text-[#6b7280]">Loading product...</p>
      </div>
    </div>
  )

  if (error || !product) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <p className="text-red-500 text-sm mb-3">{error || 'Product not found'}</p>
        <Link to="/" className="text-[#0080FF] text-sm hover:underline">← Back home</Link>
      </div>
    </div>
  )

  const images   = [product.image, product.image2, product.image3].filter(x => x?.trim())
  const colors   = getColors()
  const attrs    = getAttributes()

  const tabs = [
    { key: 'description', label: 'Description',       ref: descRef    },
    { key: 'related',     label: 'Related products',  ref: relatedRef },
    { key: 'reviews',     label: 'Reviews & Ratings', ref: reviewsRef },
  ]

  const hasFlashDiscount = flashDiscountedPrice !== null && flashDiscountedPrice < product.price
  const hasProductDiscount = productDiscountedPrice !== null && productDiscountedPrice < product.price
  const hasDiscount = hasFlashDiscount || hasProductDiscount
