import React, { useEffect } from 'react'
import { useCart } from '../../context/CartContext'
import { X, Trash2, Heart, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

export function WishlistDrawer() {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlistItems,
    removeFromWishlist,
    addToCart
  } = useCart()

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isWishlistOpen) {
        setIsWishlistOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isWishlistOpen, setIsWishlistOpen])

  if (!isWishlistOpen) return null

  const handleMoveToCart = (item) => {
    addToCart(item, 1)
    removeFromWishlist(item.id)
    setIsWishlistOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-['Manrope',sans-serif]">
      <div
        className="fixed inset-0 bg-[#183630]/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsWishlistOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-[#E3DAC9] flex items-center justify-between bg-[#E3DAC9]/25">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#183630]" />
              <h3 className="font-extrabold text-[#183630] text-base uppercase tracking-wide">
                Your Wishlist ({wishlistItems.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 text-neutral-500 hover:text-[#183630] hover:bg-[#E3DAC9]/60 rounded-full transition-colors cursor-pointer"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlistItems.length > 0 ? (
              wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-[#E3DAC9]/20 rounded-xl border border-[#E3DAC9] items-center"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="w-16 h-16 bg-white rounded-lg p-1.5 border border-[#E3DAC9]/70 shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setIsWishlistOpen(false)}
                    >
                      <h4 className="font-bold text-[#183630] text-xs truncate hover:underline">
                        {item.name}
                      </h4>
                    </Link>
                    <p className="text-xs font-extrabold text-[#183630] mt-1">
                      ${item.price.toFixed(2)}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleMoveToCart(item)}
                      className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      <span>Add to Cart</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.id)}
                    className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors self-start cursor-pointer"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#E3DAC9]/50 border border-[#E5C690] flex items-center justify-center text-[#183630] mb-4">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="font-extrabold text-[#183630] text-base mb-1">
                  Your wishlist is empty
                </h4>
                <p className="text-xs text-neutral-500 mb-6 max-w-xs">
                  Save your favorite printers and supplies here for quick access later.
                </p>
                <Link to="/shop" onClick={() => setIsWishlistOpen(false)}>
                  <Button variant="primary" size="md" className="uppercase font-bold tracking-wider">
                    Browse Products
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
