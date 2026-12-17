import React, { useState, useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { ProductCard } from '../components/ui/ProductCard'
import { Pagination } from '../components/ui/Pagination'
import { productsData } from '../data/products'
import { categoriesData } from '../data/categories'
import { Search, ChevronRight, X } from 'lucide-react'

const CATEGORY_BANNER_IMAGES = {
  'home-printers': '/images/home/cat-home-printers.jpg',
  'office-printers': '/images/home/cat-office-printers.jpg',
  'laser-printers': '/images/home/cat-laser-printers.jpg',
  'inkjet-printers': '/images/home/cat-inkjet-printers.jpg'
}

export function CategoryDetail() {
  const { categoryId } = useParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState('all')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 12

  const category =
    categoriesData.find((c) => c.id === categoryId || c.slug === categoryId) ||
    categoriesData[0]

  const targetId = category?.id || categoryId
  const bannerImage = CATEGORY_BANNER_IMAGES[targetId] || category.image

  const filteredProducts = useMemo(() => {
    return productsData
      .filter((product) => {
        const matchesCategory = product.category === targetId
        const q = searchQuery.trim().toLowerCase()
        const matchesSearch =
          !q ||
          product.name.toLowerCase().includes(q) ||
          (product.subtitle || '').toLowerCase().includes(q) ||
          (product.modelNumber || '').toLowerCase().includes(q)

        const matchesPrice =
          priceRange === 'all' ||
          (priceRange === 'under-150' && product.price < 150) ||
          (priceRange === '150-300' && product.price >= 150 && product.price <= 300) ||
          (priceRange === 'over-300' && product.price > 300)

        const matchesStock = !inStockOnly || Boolean(product.inStock)
        return matchesCategory && matchesSearch && matchesPrice && matchesStock
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price
        if (sortBy === 'price-high') return b.price - a.price
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0)
        return 0
      })
  }, [targetId, searchQuery, priceRange, inStockOnly, sortBy])

  useEffect(() => {
    document.title = `${category.title} | FixPrinterGuide`
  }, [category])

  useEffect(() => {
    setCurrentPage(1)
  }, [categoryId, searchQuery, priceRange, inStockOnly, sortBy])

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredProducts.slice(start, start + itemsPerPage)
  }, [filteredProducts, currentPage, itemsPerPage])

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow={`${filteredProducts.length} ${filteredProducts.length === 1 ? 'MODEL' : 'MODELS'} AVAILABLE`}
          title={category.title}
          description={category.description}
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Categories', to: '/categories' },
            { label: category.title }
          ]}
          primaryImage={bannerImage}
          primaryAlt={category.title}
        />

        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Filter Sidebar */}
            <aside className="lg:col-span-3 bg-white rounded-xl border border-[#E3DAC9] p-6 space-y-6">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#183630] mb-3">
                  Switch Category
                </h2>
                <div className="space-y-1">
                  {categoriesData.map((cat) => (
                    <Link
                      key={cat.id}
                      to={cat.link}
                      className={`block px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        cat.id === targetId
                          ? 'bg-[#183630] text-white'
                          : 'bg-[#FAF8F4] text-neutral-700 hover:bg-[#E3DAC9]/45 hover:text-[#183630]'
                      }`}
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#E3DAC9]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#183630] mb-3">
                  Price Range
                </h3>
                <div className="space-y-1">
                  {[
                    { id: 'all', label: 'All Prices' },
                    { id: 'under-150', label: 'Under $150' },
                    { id: '150-300', label: '$150 – $300' },
                    { id: 'over-300', label: '$300 & Above' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPriceRange(opt.id)}
                      className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        priceRange === opt.id
                          ? 'bg-[#183630] text-white'
                          : 'bg-[#FAF8F4] text-neutral-700 hover:bg-[#E3DAC9]/45'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#E3DAC9]">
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
            </aside>

            {/* Products Area */}
            <div className="lg:col-span-9 space-y-6">
              <div className="bg-white rounded-xl p-4 border border-[#E3DAC9] flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#183630]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={`Search in ${category.title}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#FAF8F4] border border-[#E3DAC9] rounded-lg pl-10 pr-9 py-2 text-xs font-medium text-[#183630] placeholder:text-neutral-400 focus:outline-none focus:border-[#183630]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#183630] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="bg-[#FAF8F4] border border-[#E3DAC9] rounded-lg px-3.5 py-2 text-xs font-semibold text-[#183630] focus:outline-none focus:border-[#183630]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {paginatedProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {paginatedProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </>
              ) : (
                <div className="bg-white rounded-xl p-12 text-center border border-[#E3DAC9]">
                  <h2 className="text-lg font-bold text-[#183630] mb-2">
                    No matching products in {category.title}
                  </h2>
                  <p className="text-sm text-neutral-600 mb-5">
                    Try clearing your search or price filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setPriceRange('all')
                      setInStockOnly(false)
                    }}
                    className="px-6 py-2.5 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Reset Filters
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
