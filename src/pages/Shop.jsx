import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { Pagination } from '../components/ui/Pagination'
import { ProductCard } from '../components/ui/ProductCard'
import { productsData } from '../data/products'
import { categoriesData } from '../data/categories'
import { Search, SlidersHorizontal, LayoutGrid, List, X, ChevronRight } from 'lucide-react'

export function Shop() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedBrand, setSelectedBrand] = useState('All')
  const [priceRange, setPriceRange] = useState('all')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('grid')
  const [itemsPerPage, setItemsPerPage] = useState(12)
  const [currentPage, setCurrentPage] = useState(1)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const categories = [
    { label: 'All Products', id: 'All' },
    ...categoriesData.map((c) => ({ label: c.title, id: c.id }))
  ]

  const brands = useMemo(() => {
    const unique = Array.from(new Set(productsData.map((p) => p.brand).filter(Boolean)))
    return ['All', ...unique]
  }, [])

  const priceOptions = [
    { id: 'all', label: 'All Prices' },
    { id: 'under-150', label: 'Under $150' },
    { id: '150-300', label: '$150 – $300' },
    { id: 'over-300', label: '$300 & Above' }
  ]

  const filteredProducts = useMemo(() => {
    return productsData
      .filter((product) => {
        const q = searchQuery.trim().toLowerCase()
        const matchesSearch =
          !q ||
          product.name.toLowerCase().includes(q) ||
          (product.subtitle || '').toLowerCase().includes(q) ||
          (product.modelNumber || '').toLowerCase().includes(q) ||
          (product.brand || '').toLowerCase().includes(q)

        const matchesCategory =
          selectedCategory === 'All' || product.category === selectedCategory

        const matchesBrand =
          selectedBrand === 'All' || product.brand === selectedBrand

        const matchesPrice =
          priceRange === 'all' ||
          (priceRange === 'under-150' && product.price < 150) ||
          (priceRange === '150-300' && product.price >= 150 && product.price <= 300) ||
          (priceRange === 'over-300' && product.price > 300)

        const matchesStock = !inStockOnly || Boolean(product.inStock)

        return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesStock
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price
        if (sortBy === 'price-high') return b.price - a.price
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0)
        return 0
      })
  }, [searchQuery, selectedCategory, selectedBrand, priceRange, inStockOnly, sortBy])

  useEffect(() => {
    document.title = 'Shop All Products | FixPrinterGuide'
  }, [])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, selectedCategory, selectedBrand, priceRange, inStockOnly, sortBy, itemsPerPage])

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredProducts.slice(start, start + itemsPerPage)
  }, [filteredProducts, currentPage, itemsPerPage])

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedBrand !== 'All' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0)

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setSelectedBrand('All')
    setPriceRange('all')
    setInStockOnly(false)
    setSortBy('featured')
  }

  const renderFilterSidebar = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#183630] mb-3">
          Categories
        </h3>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#183630] text-white'
                  : 'bg-[#FAF8F4] text-neutral-700 hover:bg-[#E3DAC9]/45 hover:text-[#183630]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="pt-5 border-t border-[#E3DAC9]">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#183630] mb-3">
          Price Range
        </h3>
        <div className="space-y-1">
          {priceOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPriceRange(opt.id)}
              className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                priceRange === opt.id
                  ? 'bg-[#183630] text-white'
                  : 'bg-[#FAF8F4] text-neutral-700 hover:bg-[#E3DAC9]/45 hover:text-[#183630]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Attribute Filter */}
      {brands.length > 1 && (
        <div className="pt-5 border-t border-[#E3DAC9]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#183630] mb-3">
            Brand
          </h3>
          <div className="flex flex-wrap gap-2">
            {brands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedBrand === brand
                    ? 'bg-[#183630] text-white'
                    : 'bg-[#FAF8F4] border border-[#E3DAC9] text-[#183630] hover:border-[#E5C690]'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Availability Filter */}
      <div className="pt-5 border-t border-[#E3DAC9]">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#183630] mb-3">
          Availability
        </h3>
        <label className="flex items-center gap-2.5 text-xs font-semibold text-[#183630] cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 rounded accent-[#183630]"
          />
          <span>In Stock Only</span>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <div className="pt-4 border-t border-[#E3DAC9]">
          <button
            type="button"
            onClick={handleResetFilters}
            className="w-full py-2.5 rounded-lg border border-[#183630] text-[#183630] hover:bg-[#183630] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Clear All Filters ({activeFilterCount})
          </button>
        </div>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="PRINTERS & SUPPLIES CATALOG"
          title="Shop All Products"
          description="Browse home printers, office multifunction models, laser hardware, and everyday printing supplies."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Shop All Products' }
          ]}
          actions={
            <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg bg-[#FAF8F4] border border-[#E3DAC9] text-[#183630]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} Available
            </span>
          }
        />

        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Desktop Left Filter Sidebar */}
            <aside className="hidden lg:block lg:col-span-3 bg-white rounded-xl border border-[#E3DAC9] p-6 sticky top-36">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E3DAC9]">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#183630]">
                  Filter Products
                </h2>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-xs font-semibold text-[#183630] underline decoration-[#E5C690] decoration-2 underline-offset-2 cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
              {renderFilterSidebar()}
            </aside>

            {/* Right Main Catalog */}
            <div className="lg:col-span-9 space-y-6">
              {/* Top Controls Bar */}
              <div className="bg-white rounded-xl border border-[#E3DAC9] p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                <div className="flex items-center gap-2.5 flex-1">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen((prev) => !prev)}
                    className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#E3DAC9]/40 text-[#183630] text-xs font-bold cursor-pointer shrink-0"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
                  </button>

                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-[#183630]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter by name, model or SKU..."
                      aria-label="Filter products"
                      className="w-full bg-[#FAF8F4] border border-[#E3DAC9] rounded-lg pl-10 pr-9 py-2 text-xs font-medium text-[#183630] placeholder:text-neutral-400 focus:outline-none focus:border-[#183630]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear filter"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#183630] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-2.5">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    className="bg-[#FAF8F4] border border-[#E3DAC9] rounded-lg px-3 py-2 text-xs font-semibold text-[#183630] focus:outline-none focus:border-[#183630]"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>

                  <select
                    value={itemsPerPage}
                    onChange={(e) => setItemsPerPage(Number(e.target.value))}
                    aria-label="Products per page"
                    className="bg-[#FAF8F4] border border-[#E3DAC9] rounded-lg px-3 py-2 text-xs font-semibold text-[#183630] focus:outline-none focus:border-[#183630]"
                  >
                    <option value={12}>12 / page</option>
                    <option value={24}>24 / page</option>
                    <option value={48}>48 / page</option>
                  </select>

                  <div className="hidden sm:flex items-center border border-[#E3DAC9] rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      className={`p-2 cursor-pointer transition-colors ${
                        viewMode === 'grid' ? 'bg-[#183630] text-white' : 'bg-white text-[#183630] hover:bg-[#E3DAC9]/30'
                      }`}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      className={`p-2 cursor-pointer transition-colors ${
                        viewMode === 'list' ? 'bg-[#183630] text-white' : 'bg-white text-[#183630] hover:bg-[#E3DAC9]/30'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Mobile Collapsible Filters */}
              {mobileFiltersOpen && (
                <div className="lg:hidden bg-white rounded-xl border border-[#E3DAC9] p-5">
                  {renderFilterSidebar()}
                </div>
              )}

              {/* Products Display */}
              {paginatedProducts.length > 0 ? (
                <>
                  <div
                    className={
                      viewMode === 'list'
                        ? 'space-y-4'
                        : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                    }
                  >
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        layout={viewMode}
                      />
                    ))}
                  </div>

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </>
              ) : (
                <div className="bg-white rounded-xl border border-[#E3DAC9] p-12 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#E3DAC9]/40 flex items-center justify-center text-[#183630] mx-auto mb-4">
                    <Search className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-bold text-[#183630] mb-2">
                    No Products Match Your Filters
                  </h2>
                  <p className="text-sm text-neutral-600 mb-5">
                    Try clearing some filters or adjusting your search terms.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-6 py-2.5 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
