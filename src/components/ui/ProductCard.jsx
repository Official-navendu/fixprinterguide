import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Check, Star, Heart, ArrowRight } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export function ProductCard({ product, layout = 'grid' }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart()
  const [added, setAdded] = useState(false)

  const {
    name,
    price,
    originalPrice,
    image,
    id,
    slug,
    categoryName,
    rating,
    reviewCount,
    inStock = true,
    shortDescription
  } = product

  const productUrl = `/product/${slug || id}`
  const hasDiscount = typeof originalPrice === 'number' && originalPrice > price
  const savings = hasDiscount ? Math.round(originalPrice - price) : null
  const wishlisted = isInWishlist(id)

  const handleAddToCart = () => {
    addToCart(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  if (layout === 'list') {
    return (
      <div className="group bg-white rounded-xl border border-[#E3DAC9] hover:border-[#E5C690] p-5 flex flex-col sm:flex-row gap-6 items-center transition-all duration-200 hover:shadow-md hover:shadow-[#183630]/8">
        <Link
          to={productUrl}
          className="w-full sm:w-52 aspect-[4/3] bg-[#FAF8F4] rounded-lg border border-[#E3DAC9]/60 p-4 flex items-center justify-center shrink-0 overflow-hidden"
        >
          <img
            src={image}
            alt={name}
            loading="lazy"
            width="220"
            height="165"
            className="w-4/5 h-4/5 object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="flex-1 min-w-0 space-y-2.5 w-full">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              {categoryName || 'Printers'}
            </span>
            <div className="flex items-center gap-2">
              {savings && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#E5C690]/45 text-[#183630]">
                  Save ${savings}
                </span>
              )}
              <span className="text-[11px] font-semibold text-[#183630]">
                {inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>

          <Link to={productUrl}>
            <h3 className="text-lg font-bold text-[#183630] hover:text-[#183630]/80 transition-colors">
              {name}
            </h3>
          </Link>

          {shortDescription && (
            <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
              {shortDescription}
            </p>
          )}

          {typeof rating === 'number' && (
            <div className="inline-flex items-center gap-1 text-xs font-bold text-[#183630]">
              <Star className="w-3.5 h-3.5 fill-[#E5C690] text-[#E5C690]" aria-hidden="true" />
              <span>{rating}</span>
              {typeof reviewCount === 'number' && (
                <span className="text-neutral-500 font-medium">({reviewCount})</span>
              )}
            </div>
          )}

          <div className="pt-3 border-t border-[#E3DAC9]/70 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-[#183630]">
                ${price.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-xs font-medium text-neutral-500 line-through">
                  ${originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="p-2.5 rounded-lg border border-[#E3DAC9] hover:border-[#E5C690] text-[#183630] transition-colors cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#E5C690] text-[#183630]' : ''}`} />
              </button>
              <Link
                to={productUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E3DAC9] hover:border-[#E5C690] text-[#183630] text-xs font-semibold transition-colors"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleAddToCart}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  added
                    ? 'bg-[#E5C690] text-[#183630]'
                    : 'bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group bg-white rounded-xl border border-[#E3DAC9] hover:border-[#E5C690] p-5 flex flex-col justify-between h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#183630]/8">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3 min-h-[24px]">
          <span className="text-[11px] font-semibold text-neutral-500 truncate">
            {categoryName || 'Printers'}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {savings && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#E5C690]/45 text-[#183630]">
                Save ${savings}
              </span>
            )}
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className="p-1.5 rounded-md hover:bg-[#E3DAC9]/40 text-[#183630] transition-colors cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#E5C690] text-[#183630]' : ''}`} />
            </button>
          </div>
        </div>

        <Link
          to={productUrl}
          className="block aspect-[4/3] bg-[#FAF8F4] rounded-lg border border-[#E3DAC9]/60 p-4 mb-4 flex items-center justify-center overflow-hidden"
        >
          <img
            src={image}
            alt={name}
            loading="lazy"
            width="260"
            height="195"
            className="w-4/5 h-4/5 object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="flex items-center justify-between gap-2 mb-1.5">
          {typeof rating === 'number' ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#183630]">
              <Star className="w-3.5 h-3.5 fill-[#E5C690] text-[#E5C690]" aria-hidden="true" />
              <span>{rating}</span>
              {typeof reviewCount === 'number' && (
                <span className="text-neutral-500 font-medium">({reviewCount})</span>
              )}
            </span>
          ) : (
            <span />
          )}
          <span className="text-[11px] font-semibold text-[#183630]">
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <Link to={productUrl}>
          <h3 className="text-base font-bold text-[#183630] group-hover:text-[#183630]/80 transition-colors line-clamp-2 min-h-[2.75rem]">
            {name}
          </h3>
        </Link>
      </div>

      <div className="pt-4 mt-4 border-t border-[#E3DAC9]/70 space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-extrabold text-[#183630]">
            ${price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-xs font-medium text-neutral-500 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              added
                ? 'bg-[#E5C690] text-[#183630]'
                : 'bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630]'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
          <Link
            to={productUrl}
            className="inline-flex items-center gap-1 py-2.5 px-3 rounded-lg border border-[#E3DAC9] hover:border-[#E5C690] hover:bg-[#E3DAC9]/25 text-[#183630] text-xs font-semibold transition-colors"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
