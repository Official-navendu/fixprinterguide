import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { ProductCard } from '../components/ui/ProductCard'
import { productsData } from '../data/products'
import { useCart } from '../context/CartContext'
import {
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingCart,
  Check,
  Package,
  ArrowRight,
  Wifi,
  Sparkles,
  Briefcase,
  HelpCircle,
  ChevronDown,
  Heart,
  ZoomIn,
  X
} from 'lucide-react'

export function ProductDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isInWishlist } = useCart()

  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('overview')
  const [addedFeedback, setAddedFeedback] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const product =
    productsData.find((p) => p.slug === slug || String(p.id) === slug) || productsData[0]

  useEffect(() => {
    if (product) {
      document.title = product.metaTitle || `${product.name} | FixPrinterGuide`

      const schemaId = 'fixprinterguide-product-schema'
      let scriptEl = document.getElementById(schemaId)
      if (!scriptEl) {
        scriptEl = document.createElement('script')
        scriptEl.id = schemaId
        scriptEl.type = 'application/ld+json'
        document.head.appendChild(scriptEl)
      }
      const schemaData = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: product.image,
        description: product.shortDescription || product.subtitle,
        sku: product.sku,
        brand: {
          '@type': 'Brand',
          name: product.brand || 'HP'
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          price: product.price.toFixed(2),
          availability: product.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock'
        },
        ...(product.rating && product.reviewCount
          ? {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: String(product.rating),
                reviewCount: String(product.reviewCount)
              }
            }
          : {})
      }
      scriptEl.textContent = JSON.stringify(schemaData)

      return () => {
        const existing = document.getElementById(schemaId)
        if (existing) existing.remove()
      }
    }
  }, [product])

  useEffect(() => {
    if (product && slug && !isNaN(Number(slug))) {
      navigate(`/product/${product.slug}`, { replace: true })
    }
  }, [product, slug, navigate])

  useEffect(() => {
    setSelectedImageIndex(0)
    setQuantity(1)
    setActiveTab('overview')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  const galleryImages =
    product.images && product.images.length > 0 ? product.images : [product.image]

  const relatedProducts = productsData
    .filter((p) => p.category === product.category && p.slug !== product.slug && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setAddedFeedback(true)
    setTimeout(() => setAddedFeedback(false), 1800)
  }

  const handleBuyNow = () => {
    addToCart(product, quantity)
    navigate('/checkout')
  }

  // Build technical specifications strictly from verified product data
  const specsTable = [
    { label: 'Brand', value: product.brand },
    { label: 'Model Number', value: product.modelNumber },
    { label: 'SKU / Part Number', value: product.sku },
    { label: 'Category', value: product.categoryName },
    { label: 'Print Technology', value: product.specs?.technology },
    { label: 'Functions', value: product.specs?.functions },
    { label: 'Print Speed', value: product.specs?.speed },
    { label: 'Automatic Document Feeder', value: product.specs?.adf },
    { label: 'Connectivity', value: product.specs?.connectivity },
    { label: 'Paper Sizes Supported', value: product.specs?.paperSupport },
    { label: 'Included Ink / Toner Yield', value: product.specs?.yield },
    { label: 'Warranty', value: product.specs?.warranty || product.warranty }
  ].filter((row) => Boolean(row.value))

  const featureList = product.features || []
  const whatsIncluded = product.whatsIncluded || []
  const overviewParagraphs = (product.longDescription || product.overview || product.shortDescription || '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  const savings =
    product.originalPrice > product.price ? (product.originalPrice - product.price).toFixed(2) : null

  const productFaqs = [
    {
      q: `What comes in the box with the ${product.name}?`,
      a: whatsIncluded.length > 0
        ? `Included items: ${whatsIncluded.join(', ')}.`
        : 'Includes the printer hardware, power cord, starter supplies, and manufacturer documentation.'
    },
    ...(product.specs?.connectivity
      ? [{
          q: `How does the ${product.name} connect to computers and devices?`,
          a: `Supported connectivity options for this model: ${product.specs.connectivity}.`
        }]
      : []),
    ...(product.specs?.warranty || product.warranty
      ? [{
          q: 'What warranty coverage is included?',
          a: `This model includes: ${product.specs?.warranty || product.warranty}.`
        }]
      : []),
    {
      q: 'What is the return policy if I need to return an unopened item?',
      a: 'Eligible products may be returned in accordance with our Return & Refund Policy. Please review our Return Policy page for eligibility and instructions.'
    }
  ]

  return (
    <div className="min-h-screen bg-[#E3DAC9]/20 text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-neutral-600">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1 text-[#183630] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <span>/</span>
            <Link to="/shop" className="hover:text-[#183630]">Shop</Link>
            <span>/</span>
            <Link to={`/categories/${product.category}`} className="hover:text-[#183630]">
              {product.categoryName || product.category}
            </Link>
            <span>/</span>
            <span className="text-[#183630] truncate max-w-xs sm:max-w-md">{product.name}</span>
          </nav>

          {/* Top Product Showcase */}
          <div className="bg-white rounded-2xl border border-[#E3DAC9] p-5 sm:p-8 lg:p-10 shadow-sm mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Gallery with Hover Zoom & Lightbox */}
              <div className="lg:col-span-6 space-y-4">
                <div
                  onClick={() => setLightboxOpen(true)}
                  className="group relative aspect-[4/3] w-full bg-[#FAF8F4] rounded-xl border border-[#E3DAC9] flex items-center justify-center p-6 overflow-hidden cursor-zoom-in"
                >
                  {product.discountBadge && (
                    <span className="absolute top-4 left-4 z-10 text-[11px] font-bold uppercase tracking-wider bg-[#E5C690] text-[#183630] px-3 py-1 rounded-md">
                      {product.discountBadge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/90 border border-[#E3DAC9] text-[11px] font-semibold text-[#183630]">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Zoom</span>
                  </span>
                  <img
                    src={galleryImages[selectedImageIndex] || product.image}
                    alt={product.name}
                    className="w-4/5 h-4/5 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {galleryImages.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {galleryImages.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`w-20 h-20 rounded-xl bg-[#E3DAC9]/20 border p-1.5 shrink-0 cursor-pointer transition-all ${
                          selectedImageIndex === idx
                            ? 'border-2 border-[#E5C690] bg-white shadow-xs'
                            : 'border-[#E3DAC9] hover:border-[#E3DAC9]'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} view ${idx + 1}`}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Buy Box */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.brand && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#183630] bg-[#E3DAC9]/40 px-3 py-1 rounded-full">
                      {product.brand}
                    </span>
                  )}
                  {product.sku && (
                    <span className="text-xs font-medium text-neutral-400">
                      SKU: {product.sku}
                    </span>
                  )}
                  <span className="text-xs font-bold text-[#183630] bg-[#E5C690]/20 px-2.5 py-0.5 rounded-full">
                    {product.availability || 'In Stock'}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#183630] tracking-tight leading-tight">
                  {product.name}
                </h1>

                {product.rating && (
                  <div className="flex items-center gap-2 text-xs font-bold text-[#183630]">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#E5C690] text-[#E5C690]" />
                      ))}
                    </div>
                    <span>{product.rating}</span>
                    <span className="text-neutral-400 font-medium">({product.reviewCount} reviews)</span>
                  </div>
                )}

                <p className="text-sm text-neutral-600 font-normal leading-relaxed">
                  {product.shortDescription || product.subtitle}
                </p>

                {/* Pricing */}
                <div className="p-4 rounded-2xl bg-[#E3DAC9]/20 border border-[#E3DAC9] flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-bold text-[#183630]">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-base font-medium text-neutral-400 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                  {savings && (
                    <span className="text-xs font-bold text-[#183630] bg-[#E5C690]/25 px-2.5 py-1 rounded-full">
                      Save ${savings}
                    </span>
                  )}
                </div>

                {/* Quantity & Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <div className="inline-flex items-center justify-between border border-[#E3DAC9] rounded-xl bg-white px-2 py-1.5 sm:w-36">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2 text-[#183630] hover:bg-[#E3DAC9]/35 rounded-lg cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold text-[#183630] px-3">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-2 text-[#183630] hover:bg-[#E3DAC9]/35 rounded-lg cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      addedFeedback
                        ? 'bg-[#183630] text-white'
                        : 'bg-[#E5C690] hover:bg-[#183630] text-[#183630] hover:text-white'
                    }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Buy Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Save to wishlist'}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-[#E3DAC9] hover:border-[#E5C690] bg-white text-[#183630] font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-[#E5C690] text-[#183630]' : ''}`} />
                    <span className="hidden sm:inline">{isInWishlist(product.id) ? 'Saved' : 'Wishlist'}</span>
                  </button>
                </div>

                {/* Top Highlights */}
                {featureList.length > 0 && (
                  <div className="pt-4 border-t border-[#E3DAC9] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {featureList.slice(0, 4).map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs text-neutral-700 font-medium">
                        <Check className="w-4 h-4 text-[#183630] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Delivery & Policy Strip */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#E3DAC9] text-center">
                  <div className="p-3 rounded-xl bg-[#E3DAC9]/20 border border-[#E3DAC9]">
                    <Truck className="w-4 h-4 text-[#183630] mx-auto mb-1" />
                    <span className="text-[11px] font-bold text-[#183630] block">U.S. Delivery</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#E3DAC9]/20 border border-[#E3DAC9]">
                    <ShieldCheck className="w-4 h-4 text-[#183630] mx-auto mb-1" />
                    <span className="text-[11px] font-bold text-[#183630] block">Factory Sealed</span>
                  </div>
                  <Link to="/return-policy" className="p-3 rounded-xl bg-[#E3DAC9]/20 border border-[#E3DAC9] hover:border-[#E5C690] transition-colors">
                    <RotateCcw className="w-4 h-4 text-[#183630] mx-auto mb-1" />
                    <span className="text-[11px] font-bold text-[#183630] block">Return Policy</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Comprehensive Product Information Tabs */}
          <div className="bg-white rounded-3xl border border-[#E3DAC9] p-6 sm:p-8 lg:p-10 shadow-xs mb-14">
            <div className="flex flex-wrap gap-2 border-b border-[#E3DAC9] pb-4 mb-8">
              {[
                { id: 'overview', label: 'Overview & Features' },
                { id: 'specs', label: 'Technical Specifications' },
                { id: 'compatibility', label: 'Compatibility & Usage' },
                { id: 'faqs', label: 'Product FAQs' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#183630] text-white'
                      : 'bg-[#E3DAC9]/35 text-[#183630] hover:bg-[#E3DAC9]/35'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-[#183630] mb-3">
                      Product Overview
                    </h2>
                    <div className="space-y-3 text-sm text-neutral-600 font-normal leading-relaxed">
                      {overviewParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </div>

                  {featureList.length > 0 && (
                    <div className="pt-4 border-t border-[#E3DAC9]">
                      <h3 className="text-lg font-bold text-[#183630] mb-4">
                        Key Features
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {featureList.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#E3DAC9]/20 border border-[#E3DAC9] text-xs sm:text-sm text-neutral-700 font-medium">
                            <Check className="w-4 h-4 text-[#183630] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-4 space-y-5">
                  {whatsIncluded.length > 0 && (
                    <div className="bg-[#E3DAC9]/20 rounded-2xl border border-[#E3DAC9] p-6">
                      <h3 className="text-sm font-bold text-[#183630] uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Package className="w-4 h-4 text-[#183630]" />
                        <span>What&apos;s Included in the Box</span>
                      </h3>
                      <ul className="space-y-2.5 text-xs text-neutral-700 font-medium">
                        {whatsIncluded.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#183630] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {product.whyChooseThisPrinter && (
                    <div className="bg-[#E3DAC9]/20 rounded-2xl border border-[#E5C690] p-6">
                      <h3 className="text-sm font-bold text-[#183630] uppercase tracking-wider mb-2.5 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#183630]" />
                        <span>Product Benefits</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-700 font-normal leading-relaxed">
                        {product.whyChooseThisPrinter}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div>
                <h2 className="text-xl font-bold text-[#183630] mb-4">
                  Technical Specifications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {specsTable.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-4 rounded-xl bg-[#E3DAC9]/20 border border-[#E3DAC9] text-xs sm:text-sm"
                    >
                      <span className="font-bold text-[#183630]">{row.label}</span>
                      <span className="text-neutral-600 font-medium sm:text-right">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'compatibility' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#E3DAC9]/20 rounded-2xl border border-[#E3DAC9] p-6 space-y-3">
                  <h2 className="text-base font-bold text-[#183630] flex items-center gap-2">
                    <Wifi className="w-4 h-4 text-[#183630]" />
                    <span>Connectivity &amp; Compatibility</span>
                  </h2>
                  {product.specs?.connectivity && (
                    <p className="text-sm text-neutral-700 leading-relaxed">
                      <strong className="text-[#183630]">Interfaces:</strong> {product.specs.connectivity}
                    </p>
                  )}
                  {product.additionalInfo && (
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {product.additionalInfo}
                    </p>
                  )}
                </div>

                <div className="bg-[#E3DAC9]/20 rounded-2xl border border-[#E3DAC9] p-6 space-y-3">
                  <h2 className="text-base font-bold text-[#183630] flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#183630]" />
                    <span>Recommended Usage</span>
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Categorized under <strong className="text-[#183630]">{product.categoryName}</strong>
                    {product.specs?.functions ? `, supporting ${product.specs.functions}` : ''}.
                    {product.specs?.speed ? ` Rated at ${product.specs.speed}.` : ''}
                  </p>
                  {product.specs?.paperSupport && (
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      <strong className="text-[#183630]">Supported Media:</strong> {product.specs.paperSupport}
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'faqs' && (
              <div className="space-y-3 max-w-3xl">
                <h2 className="text-xl font-bold text-[#183630] mb-4 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#183630]" />
                  <span>Frequently Asked Questions</span>
                </h2>
                {productFaqs.map((item, idx) => (
                  <details
                    key={item.q}
                    open={idx === 0}
                    className="group bg-[#E3DAC9]/20 border border-[#E3DAC9] open:border-[#E5C690] rounded-2xl transition-colors"
                  >
                    <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-bold text-sm text-[#183630] list-none">
                      <span>{item.q}</span>
                      <ChevronDown className="w-4 h-4 text-[#183630] shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed border-t border-[#E3DAC9] pt-3">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-extrabold text-[#183630] tracking-tight">
                  Related Products
                </h2>
                <Link
                  to={`/categories/${product.category}`}
                  className="text-xs font-semibold uppercase tracking-wider text-[#183630] hover:text-[#183630]"
                >
                  View Category &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Image Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product image zoom"
          className="fixed inset-0 z-50 bg-[#183630]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative bg-white rounded-2xl border border-[#E3DAC9] max-w-3xl w-full p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close zoom"
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#FAF8F4] border border-[#E3DAC9] text-[#183630] hover:bg-[#E5C690] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={galleryImages[selectedImageIndex] || product.image}
              alt={product.name}
              className="w-full max-h-[70vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
