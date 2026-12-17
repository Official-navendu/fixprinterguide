import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { useCart } from '../context/CartContext'
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react'
import { useNoIndex } from '../hooks/useNoIndex'

export function Wishlist() {
  useNoIndex()
  const { wishlistItems, removeFromWishlist, addToCart } = useCart()

  useEffect(() => {
    document.title = 'My Wishlist | FixPrinterGuide'
  }, [])

  const handleMoveToCart = (item) => {
    addToCart(item, 1)
    removeFromWishlist(item.id)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          compact
          eyebrow="SAVED ITEMS"
          title="My Wishlist"
          description="Save and manage your favorite printers and printing supplies."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Wishlist' }
          ]}
          actions={
            <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg bg-[#FAF8F4] border border-[#E3DAC9] text-[#183630]">
              {wishlistItems.length} {wishlistItems.length === 1 ? 'Saved Item' : 'Saved Items'}
            </span>
          }
        />

        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 pt-8">
          {wishlistItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-[#E3DAC9] hover:border-[#E5C690] p-5 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold text-[#183630]">
                        {item.inStock !== false ? 'In Stock' : 'Out of Stock'}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(item.id)}
                        aria-label="Remove from wishlist"
                        className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <Link
                      to={`/product/${item.slug}`}
                      className="block aspect-[4/3] bg-[#FAF8F4] rounded-lg border border-[#E3DAC9]/60 p-4 mb-4 flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-4/5 h-4/5 object-contain"
                      />
                    </Link>

                    <Link to={`/product/${item.slug}`}>
                      <h2 className="text-base font-bold text-[#183630] hover:text-[#183630]/80 line-clamp-2 min-h-[2.75rem]">
                        {item.name}
                      </h2>
                    </Link>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E3DAC9]/70 space-y-3">
                    <p className="text-xl font-extrabold text-[#183630]">
                      ${item.price.toFixed(2)}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleMoveToCart(item)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-[#E3DAC9] p-12 text-center max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#E3DAC9]/45 flex items-center justify-center text-[#183630] mx-auto mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-[#183630] mb-2">
                Your Wishlist is Empty
              </h2>
              <p className="text-sm text-neutral-600 mb-6">
                Explore our catalog and click the heart icon on any product to save it here.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
