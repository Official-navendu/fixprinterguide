import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Check, Star, ArrowRight, Heart } from 'lucide-react'
import { productsData } from '../../data/products'
import { useCart } from '../../context/CartContext'

export function CustomerFavouritesSection() {
  const [addedId, setAddedId] = useState(null)
  const { addToCart, toggleWishlist, isInWishlist } = useCart()

  // Select top-rated featured products from real catalog data
  const favourites = [...productsData]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 4)

  const handleAdd = (product) => {
    addToCart(product, 1)
    setAddedId(product.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  return (
    <section
      aria-labelledby="customer-favourites-heading"
      className="py-16 lg:py-20 bg-[#FAF8F4] border-b border-[#E3DAC9]"
    >
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#183630] border-b-2 border-[#E5C690] pb-1 inline-block mb-2">
              Top Rated Selection
            </span>
            <h2
              id="customer-favourites-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#183630] tracking-tight"
            >
              Customer Favourites
            </h2>
            <p className="text-sm text-neutral-600 mt-1.5">
              Discover the printing essentials customers love.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#183630] underline decoration-[#E5C690] decoration-2 underline-offset-4 hover:text-[#183630]/80 self-start sm:self-auto"
          >
            <span>Browse Full Store</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favourites.map((product) => {
            const isAdded = addedId === product.id
            const hasDiscount =
              typeof product.originalPrice === 'number' &&
              product.originalPrice > product.price
            const savings = hasDiscount
              ? Math.round(product.originalPrice - product.price)
              : null

            return (
              <div
                key={product.id}
                className="group bg-white rounded-xl border border-[#E3DAC9] hover:border-[#E5C690] p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#183630]/8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 min-h-[24px]">
                    <span className="text-[11px] font-semibold text-neutral-500 truncate">
                      {product.categoryName}
                    </span>
                    {savings && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#E5C690]/45 text-[#183630] shrink-0">
                        Save ${savings}
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/product/${product.slug}`}
                    className="block aspect-[4/3] bg-[#FAF8F4] rounded-lg border border-[#E3DAC9]/60 p-4 mb-4 flex items-center justify-center overflow-hidden"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      width="240"
                      height="180"
                      className="w-4/5 h-4/5 object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  {typeof product.rating === 'number' && (
                    <div className="flex items-center gap-1 text-xs font-bold text-[#183630] mb-1.5">
                      <Star className="w-3.5 h-3.5 fill-[#E5C690] text-[#E5C690]" aria-hidden="true" />
                      <span>{product.rating}</span>
                      {typeof product.reviewCount === 'number' && (
                        <span className="text-neutral-500 font-medium">
                          ({product.reviewCount})
                        </span>
                      )}
                    </div>
                  )}

                  <Link to={`/product/${product.slug}`}>
                    <h3 className="text-sm sm:text-base font-bold text-[#183630] group-hover:text-[#183630]/80 transition-colors line-clamp-2 min-h-[2.75rem]">
                      {product.name}
                    </h3>
                  </Link>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E3DAC9]/70 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-[#183630]">
                      ${product.price.toFixed(2)}
                    </span>
                    {hasDiscount && (
                      <span className="text-xs font-medium text-neutral-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-[#E5C690] text-[#183630]'
                          : 'bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630]'
                      }`}
                    >
                      {isAdded ? (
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
                      to={`/product/${product.slug}`}
                      className="inline-flex items-center justify-center px-3 py-2.5 rounded-lg border border-[#E3DAC9] hover:border-[#E5C690] hover:bg-[#E3DAC9]/30 text-[#183630] text-xs font-semibold transition-colors"
                    >
                      Details
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                      className="p-2.5 rounded-lg border border-[#E3DAC9] hover:border-[#E5C690] text-[#183630] transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isInWishlist(product.id) ? 'fill-[#E5C690] text-[#183630]' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
