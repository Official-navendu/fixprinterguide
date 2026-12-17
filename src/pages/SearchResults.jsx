import React, { useState, useMemo, useEffect } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { ProductCard } from '../components/ui/ProductCard'
import { productsData } from '../data/products'
import { categoriesData } from '../data/categories'
import { Search, X } from 'lucide-react'
import { useNoIndex } from '../hooks/useNoIndex'

export function SearchResults() {
  useNoIndex()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const query = searchParams.get('q') || ''
  const [localQuery, setLocalQuery] = useState(query)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')

  useEffect(() => {
    setLocalQuery(query)
    document.title = query ? `Search: ${query} | FixPrinterGuide` : 'Search Products | FixPrinterGuide'
  }, [query])

  const baseResults = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return productsData.filter((p) => (
      p.name.toLowerCase().includes(q) ||
      (p.subtitle || '').toLowerCase().includes(q) ||
      (p.categoryName || '').toLowerCase().includes(q) ||
      (p.modelNumber || '').toLowerCase().includes(q) ||
      (p.brand || '').toLowerCase().includes(q) ||
      (p.sku || '').toLowerCase().includes(q)
    ))
  }, [query])

  const filteredResults = useMemo(() => {
    return baseResults
      .filter((p) => selectedCategory === 'All' || p.category === selectedCategory)
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price
        if (sortBy === 'price-high') return b.price - a.price
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0)
        return 0
      })
  }, [baseResults, selectedCategory, sortBy])

  const handleRefineSearch = (e) => {
    e.preventDefault()
    if (!localQuery.trim()) return
    navigate(`/search?q=${encodeURIComponent(localQuery.trim())}`)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="CATALOG SEARCH"
          title={query ? `Search Results for "${query}"` : 'Search Our Catalog'}
          description={`Found ${filteredResults.length} matching product${filteredResults.length === 1 ? '' : 's'} across our printer and supply catalog.`}
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Search' }
          ]}
          actions={
            <form onSubmit={handleRefineSearch} className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-[#183630]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Search printers, models, SKUs..."
                className="w-full bg-[#FAF8F4] border border-[#E3DAC9] rounded-lg pl-10 pr-20 py-2.5 text-xs font-medium text-[#183630] focus:outline-none focus:border-[#183630]"
              />
              {localQuery && (
                <button
                  type="button"
                  onClick={() => setLocalQuery('')}
                  aria-label="Clear search"
                  className="absolute right-16 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#183630] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-md bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-[11px] font-semibold cursor-pointer transition-colors"
              >
                Search
              </button>
            </form>
          }
        />

        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 pt-8">
          {baseResults.length > 0 && (
            <div className="bg-white rounded-xl border border-[#E3DAC9] p-4 mb-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {[{ id: 'All', title: 'All Categories' }, ...categoriesData].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-[#183630] text-white'
                        : 'bg-[#FAF8F4] text-[#183630] hover:bg-[#E3DAC9]/45'
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort search results"
                className="bg-[#FAF8F4] border border-[#E3DAC9] rounded-lg px-3 py-2 text-xs font-semibold text-[#183630] focus:outline-none focus:border-[#183630]"
              >
                <option value="featured">Sort: Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          )}

          {filteredResults.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-[#E3DAC9] p-10 sm:p-12 text-center max-w-xl mx-auto my-6">
              <div className="w-14 h-14 rounded-full bg-[#E3DAC9]/40 flex items-center justify-center text-[#183630] mx-auto mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-[#183630] mb-2">
                No Matching Products Found
              </h2>
              <p className="text-sm text-neutral-600 mb-6 leading-relaxed">
                We couldn&apos;t find any products matching &ldquo;{query}&rdquo;. Try browsing one of our departments below or view all products.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {categoriesData.map((cat) => (
                  <Link
                    key={cat.id}
                    to={cat.link}
                    className="px-3.5 py-2 rounded-lg bg-[#FAF8F4] border border-[#E3DAC9] hover:border-[#E5C690] text-xs font-semibold text-[#183630] transition-colors"
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
              <Link
                to="/shop"
                className="inline-block bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-lg transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
