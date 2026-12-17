import React, { useState, useRef, useEffect, useMemo } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Search, Heart, ShoppingCart, Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { useCart } from '../../context/CartContext'
import { CartDrawer } from '../cart/CartDrawer'
import { WishlistDrawer } from '../cart/WishlistDrawer'
import { AccountDropdown } from '../account/AccountDropdown'
import { categoriesData } from '../../data/categories'
import { productsData } from '../../data/products'
import { cn } from '../../utils/cn'

const ANNOUNCEMENT_ITEMS = [
  'Welcome to FixPrinterGuide',
  'Explore Printers & Printing Supplies',
  'Find Products for Your Printing Needs',
  'Convenient Online Shopping'
]

export function Navbar() {
  const scrollPosition = useScrollPosition()
  const location = useLocation()
  const navigate = useNavigate()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)

  const categoriesRef = useRef(null)
  const desktopSearchRef = useRef(null)
  const mobileSearchRef = useRef(null)
  const catTimerRef = useRef(null)

  const isScrolled = scrollPosition > 12
  const {
    totalItems,
    setIsCartOpen,
    wishlistCount,
    setIsWishlistOpen,
    setIsAccountOpen
  } = useCart()

  const isCategoriesActive =
    location.pathname.startsWith('/categories') || location.pathname.startsWith('/category')

  useEffect(() => {
    setCategoriesOpen(false)
    setMobileMenuOpen(false)
    setSearchFocused(false)
    setIsAccountOpen(false)
  }, [location.pathname, setIsAccountOpen])

  useEffect(() => {
    function handleClickOutside(event) {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
        setCategoriesOpen(false)
      }
      const inDesktopSearch = desktopSearchRef.current && desktopSearchRef.current.contains(event.target)
      const inMobileSearch = mobileSearchRef.current && mobileSearchRef.current.contains(event.target)
      if (!inDesktopSearch && !inMobileSearch) {
        setSearchFocused(false)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setCategoriesOpen(false)
        setSearchFocused(false)
        setIsAccountOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
      if (catTimerRef.current) clearTimeout(catTimerRef.current)
    }
  }, [setIsAccountOpen])

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return productsData
      .filter((p) => {
        const haystack = `${p.name} ${p.brand || ''} ${p.categoryName || ''} ${p.sku || ''} ${p.modelNumber || ''}`.toLowerCase()
        return haystack.includes(q)
      })
      .slice(0, 6)
  }, [searchQuery])

  const openCatMenu = () => {
    if (catTimerRef.current) clearTimeout(catTimerRef.current)
    setIsAccountOpen(false)
    setCategoriesOpen(true)
  }

  const closeCatMenu = () => {
    if (catTimerRef.current) clearTimeout(catTimerRef.current)
    catTimerRef.current = setTimeout(() => setCategoriesOpen(false), 150)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    if (!trimmed) return
    setSearchFocused(false)
    setMobileMenuOpen(false)
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  const navLinkClass = ({ isActive }) =>
    cn(
      'relative py-2 text-sm font-semibold tracking-wide transition-colors duration-200 hover:text-[#183630] after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#E5C690] after:transition-transform after:duration-200 after:origin-left',
      isActive
        ? 'text-[#183630] font-bold after:scale-x-100'
        : 'text-[#183630]/90 after:scale-x-0 hover:after:scale-x-100'
    )

  const renderSearchSuggestions = () => {
    if (!searchFocused || !searchQuery.trim()) return null

    return (
      <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl border border-[#E3DAC9] shadow-xl shadow-[#183630]/10 z-50 overflow-hidden">
        {suggestions.length > 0 ? (
          <>
            <div className="divide-y divide-[#E3DAC9]/50 max-h-72 overflow-y-auto">
              {suggestions.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={() => setSearchFocused(false)}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#E3DAC9]/25 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 object-contain bg-[#E3DAC9]/15 rounded-lg border border-[#E3DAC9]/60 p-1 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#183630] truncate">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate">
                      {product.categoryName}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#183630] shrink-0">
                    ${product.price.toFixed(2)}
                  </span>
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={handleSearchSubmit}
              className="w-full px-4 py-2.5 bg-[#E3DAC9]/30 hover:bg-[#183630] text-[#183630] hover:text-[#E5C690] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 border-t border-[#E3DAC9]/60 transition-colors cursor-pointer"
            >
              <span>See all results for &ldquo;{searchQuery.trim()}&rdquo;</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </>
        ) : (
          <div className="px-4 py-5 text-center">
            <p className="text-xs font-semibold text-[#183630] mb-1">
              No matching products found
            </p>
            <p className="text-[11px] text-neutral-500">
              Try &ldquo;Smart Tank&rdquo;, &ldquo;LaserJet&rdquo;, or browse our{' '}
              <Link
                to="/shop"
                onClick={() => setSearchFocused(false)}
                className="text-[#183630] font-semibold underline decoration-[#E5C690] decoration-2 underline-offset-2"
              >
                full catalog
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Slow Seamless Continuous Marquee Announcement Bar */}
        <div className="bg-[#183630] text-white py-1.5 overflow-hidden fpg-announcement-wrapper">
          <div className="fpg-announcement-track">
            <div className="flex items-center shrink-0">
              {[...ANNOUNCEMENT_ITEMS, ...ANNOUNCEMENT_ITEMS].map((msg, idx) => (
                <span
                  key={`a1-${idx}`}
                  className="inline-flex items-center text-[11px] sm:text-xs font-medium tracking-wide text-white/95 whitespace-nowrap"
                >
                  <span className="px-4">{msg}</span>
                  <span className="text-[#E5C690]" aria-hidden="true">&bull;</span>
                </span>
              ))}
            </div>
            <div className="flex items-center shrink-0" aria-hidden="true">
              {[...ANNOUNCEMENT_ITEMS, ...ANNOUNCEMENT_ITEMS].map((msg, idx) => (
                <span
                  key={`a2-${idx}`}
                  className="inline-flex items-center text-[11px] sm:text-xs font-medium tracking-wide text-white/95 whitespace-nowrap"
                >
                  <span className="px-4">{msg}</span>
                  <span className="text-[#E5C690]">&bull;</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Main Two-Row Sticky Header */}
        <div
          className={cn(
            'transition-all duration-300 border-b border-[#E3DAC9]',
            isScrolled ? 'bg-[#FCFBF8]/95 backdrop-blur-sm shadow-sm shadow-[#183630]/8' : 'bg-[#FCFBF8]'
          )}
        >
          {/* DESKTOP HEADER */}
          <div className="hidden lg:block">
            {/* Top Row: Larger Logo Left | Prominent Search Center | Account, Wishlist, Cart Right */}
            <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 py-2 flex items-center justify-between gap-8">
              <Link to="/" className="flex items-center shrink-0 group">
                <img
                  src="/images/header-logo.png"
                  alt="FixPrinterGuide"
                  className="h-12 xl:h-14 w-auto max-w-[260px] object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                />
              </Link>

              <div ref={desktopSearchRef} className="relative flex-1 max-w-2xl">
                <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                  <Search className="w-4 h-4 text-[#183630] absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value)
                      setSearchFocused(true)
                    }}
                    placeholder="Search printers, ink, toner & accessories..."
                    aria-label="Search printers, ink, toner & accessories"
                    className="w-full pl-11 pr-10 py-2.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-md rounded-bl-md bg-[#FAF8F4] border border-[#E5C690] ring-1 ring-[#E5C690]/30 hover:border-[#183630]/60 focus:bg-white focus:border-[#183630] focus:ring-[#183630]/20 focus:outline-none text-xs font-medium text-[#183630] placeholder:text-neutral-500 transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3 p-1 text-neutral-500 hover:text-[#183630] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </form>
                {renderSearchSuggestions()}
              </div>

              <div className="flex items-center gap-2 shrink-0 relative">
                <AccountDropdown buttonClassName="p-2.5" />

                <button
                  type="button"
                  onClick={() => setIsWishlistOpen(true)}
                  aria-label="Wishlist"
                  title="Wishlist"
                  className="relative p-2.5 text-[#183630] hover:bg-[#E3DAC9]/45 rounded-lg transition-colors cursor-pointer"
                >
                  <Heart className="w-5 h-5 stroke-[1.75]" />
                  {wishlistCount > 0 && (
                    <span className="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 bg-[#E5C690] text-[#183630] text-[10px] font-bold rounded-full flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  aria-label="Shopping Cart"
                  title="Shopping Cart"
                  className="relative p-2.5 text-[#183630] hover:bg-[#E3DAC9]/45 rounded-lg transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-5 h-5 stroke-[1.75]" />
                  <span className="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 bg-[#183630] text-[#E5C690] text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom Row: Home | Categories | Shop | About Us | Guides | Contact */}
            <div className="border-t border-[#E3DAC9]/70 bg-white/95">
              <nav
                aria-label="Main navigation"
                className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 flex items-center justify-center gap-8 py-1.5"
              >
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>

                {/* Separate Categories Dropdown */}
                <div
                  ref={categoriesRef}
                  className="relative"
                  onMouseEnter={openCatMenu}
                  onMouseLeave={closeCatMenu}
                >
                  <button
                    type="button"
                    onClick={() => setCategoriesOpen((prev) => !prev)}
                    aria-expanded={categoriesOpen}
                    aria-haspopup="true"
                    className={cn(
                      'relative py-2 text-sm font-semibold tracking-wide transition-colors duration-200 inline-flex items-center gap-1 cursor-pointer hover:text-[#183630] after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#E5C690] after:transition-transform after:duration-200 after:origin-left',
                      isCategoriesActive || categoriesOpen
                        ? 'text-[#183630] font-bold after:scale-x-100'
                        : 'text-[#183630]/90 after:scale-x-0 hover:after:scale-x-100'
                    )}
                  >
                    <span>Categories</span>
                    <ChevronDown
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-200',
                        categoriesOpen && 'rotate-180'
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      'absolute left-1/2 -translate-x-1/2 top-full pt-2 w-80 z-50 transition-all duration-200 origin-top',
                      categoriesOpen
                        ? 'opacity-100 scale-100 pointer-events-auto translate-y-0'
                        : 'opacity-0 scale-95 pointer-events-none -translate-y-1'
                    )}
                  >
                    <div className="bg-white rounded-xl border border-[#E3DAC9] shadow-xl shadow-[#183630]/12 p-3">
                      <div className="space-y-1">
                        {categoriesData.map((cat) => {
                          const isCatCurrent =
                            location.pathname === cat.link ||
                            location.pathname === `/category/${cat.id}`
                          return (
                            <Link
                              key={cat.id}
                              to={cat.link}
                              onClick={() => setCategoriesOpen(false)}
                              className={cn(
                                'flex items-center justify-between gap-3 p-2.5 rounded-lg border group transition-all',
                                isCatCurrent
                                  ? 'bg-[#183630] border-[#183630] text-white'
                                  : 'hover:bg-[#E3DAC9]/40 border-transparent hover:border-[#E5C690] text-[#183630]'
                              )}
                            >
                              <div className="min-w-0">
                                <span className={cn('block text-xs font-bold', isCatCurrent ? 'text-white' : 'text-[#183630]')}>
                                  {cat.title}
                                </span>
                                <span className={cn('block text-[11px] font-medium', isCatCurrent ? 'text-[#E3DAC9]' : 'text-neutral-600')}>
                                  {cat.itemCount}
                                </span>
                              </div>
                              <ArrowRight
                                className={cn(
                                  'w-3.5 h-3.5 transition-all shrink-0',
                                  isCatCurrent
                                    ? 'text-[#E5C690]'
                                    : 'text-neutral-500 group-hover:text-[#183630] group-hover:translate-x-0.5'
                                )}
                              />
                            </Link>
                          )
                        })}
                      </div>
                      <div className="mt-2 pt-2 border-t border-[#E3DAC9]/70">
                        <Link
                          to="/categories"
                          onClick={() => setCategoriesOpen(false)}
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold transition-colors"
                        >
                          <span>View All Categories</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                <NavLink to="/shop" className={navLinkClass}>
                  Shop
                </NavLink>

                <NavLink to="/about-us" className={navLinkClass}>
                  About Us
                </NavLink>

                <NavLink to="/blog" className={navLinkClass}>
                  Guides
                </NavLink>

                <NavLink to="/contact-us" className={navLinkClass}>
                  Contact
                </NavLink>
              </nav>
            </div>
          </div>

          {/* DEDICATED MOBILE HEADER */}
          <div className="lg:hidden px-4 sm:px-6 py-2.5">
            <div className="flex items-center justify-between gap-3">
              <Link to="/" className="flex items-center shrink-0">
                <img
                  src="/images/header-logo.png"
                  alt="FixPrinterGuide"
                  className="h-10 sm:h-11 w-auto max-w-[205px] object-contain"
                />
              </Link>

              <div className="flex items-center gap-1 relative">
                <AccountDropdown buttonClassName="p-2" />

                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  aria-label="Shopping Cart"
                  className="relative p-2 text-[#183630] hover:bg-[#E3DAC9]/40 rounded-lg cursor-pointer"
                >
                  <ShoppingCart className="w-5 h-5 stroke-[1.75]" />
                  <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 bg-[#183630] text-[#E5C690] text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="p-2 -mr-1 text-[#183630] hover:bg-[#E3DAC9]/40 rounded-lg cursor-pointer"
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            <div ref={mobileSearchRef} className="relative mt-2.5">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <Search className="w-4 h-4 text-[#183630]/65 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setSearchFocused(true)
                  }}
                  placeholder="Search printers, ink, toner & accessories..."
                  aria-label="Search printers, ink, toner & accessories"
                  className="w-full pl-10 pr-9 py-2 rounded-tl-[16px] rounded-br-[16px] rounded-tr-md rounded-bl-md bg-[#FAF8F4] border border-[#E5C690] ring-1 ring-[#E5C690]/30 focus:bg-white focus:border-[#183630] focus:outline-none text-xs font-medium text-[#183630] placeholder:text-neutral-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 p-1 text-neutral-500 hover:text-[#183630] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </form>
              {renderSearchSuggestions()}
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-[#FCFBF8] border-t border-[#E3DAC9] px-4 pt-3 pb-6 shadow-xl">
              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors border-l-4',
                      isActive
                        ? 'text-[#183630] bg-[#E3DAC9]/45 border-[#E5C690]'
                        : 'text-[#183630]/90 border-transparent hover:bg-[#E3DAC9]/25 hover:text-[#183630]'
                    )
                  }
                >
                  Home
                </NavLink>

                {/* Mobile Categories Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileCategoriesOpen((prev) => !prev)}
                    aria-expanded={mobileCategoriesOpen}
                    className={cn(
                      'w-full flex items-center justify-between text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors border-l-4 cursor-pointer',
                      isCategoriesActive
                        ? 'text-[#183630] bg-[#E3DAC9]/45 border-[#E5C690]'
                        : 'text-[#183630]/90 border-transparent hover:bg-[#E3DAC9]/25 hover:text-[#183630]'
                    )}
                  >
                    <span>Categories</span>
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 transition-transform duration-200',
                        mobileCategoriesOpen && 'rotate-180'
                      )}
                    />
                  </button>

                  {mobileCategoriesOpen && (
                    <div className="pl-5 pr-2 py-1.5 space-y-1">
                      {categoriesData.map((cat) => {
                        const isCatCurrent =
                          location.pathname === cat.link ||
                          location.pathname === `/category/${cat.id}`
                        return (
                          <Link
                            key={cat.id}
                            to={cat.link}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              'block py-2 px-3 rounded-lg text-xs font-semibold transition-colors',
                              isCatCurrent
                                ? 'bg-[#183630] text-white'
                                : 'text-[#183630] hover:bg-[#E3DAC9]/35'
                            )}
                          >
                            {cat.title}
                          </Link>
                        )
                      })}
                      <Link
                        to="/categories"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 px-3 rounded-lg text-xs font-bold text-[#183630] underline decoration-[#E5C690] decoration-2 underline-offset-2"
                      >
                        View All Categories &rarr;
                      </Link>
                    </div>
                  )}
                </div>

                <NavLink
                  to="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors border-l-4',
                      isActive
                        ? 'text-[#183630] bg-[#E3DAC9]/45 border-[#E5C690]'
                        : 'text-neutral-700 border-transparent hover:bg-[#E3DAC9]/25 hover:text-[#183630]'
                    )
                  }
                >
                  Shop
                </NavLink>

                <NavLink
                  to="/about-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors border-l-4',
                      isActive
                        ? 'text-[#183630] bg-[#E3DAC9]/45 border-[#E5C690]'
                        : 'text-neutral-700 border-transparent hover:bg-[#E3DAC9]/25 hover:text-[#183630]'
                    )
                  }
                >
                  About Us
                </NavLink>

                <NavLink
                  to="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors border-l-4',
                      isActive
                        ? 'text-[#183630] bg-[#E3DAC9]/45 border-[#E5C690]'
                        : 'text-neutral-700 border-transparent hover:bg-[#E3DAC9]/25 hover:text-[#183630]'
                    )
                  }
                >
                  Guides
                </NavLink>

                <NavLink
                  to="/contact-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors border-l-4',
                      isActive
                        ? 'text-[#183630] bg-[#E3DAC9]/45 border-[#E5C690]'
                        : 'text-neutral-700 border-transparent hover:bg-[#E3DAC9]/25 hover:text-[#183630]'
                    )
                  }
                >
                  Contact
                </NavLink>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setIsWishlistOpen(true)
                  }}
                  className="flex items-center justify-between text-sm font-semibold py-2.5 px-3 rounded-lg text-neutral-700 hover:bg-[#E3DAC9]/25 hover:text-[#183630] border-l-4 border-transparent cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    <span>Wishlist</span>
                  </span>
                  {wishlistCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#E5C690] text-[#183630] text-xs font-bold">
                      {wishlistCount}
                    </span>
                  )}
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <CartDrawer />
      <WishlistDrawer />
    </>
  )
}
