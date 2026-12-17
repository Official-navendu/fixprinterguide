import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categoriesData } from '../../data/categories'

const CATEGORY_IMAGES = {
  'home-printers': '/images/home/cat-home-printers.jpg',
  'office-printers': '/images/home/cat-office-printers.jpg',
  'laser-printers': '/images/home/cat-laser-printers.jpg',
  'inkjet-printers': '/images/home/cat-inkjet-printers.jpg'
}

export function FeaturedCategoriesSection() {
  return (
    <section
      aria-labelledby="curated-departments-heading"
      className="py-14 lg:py-16 bg-white border-b border-[#E3DAC9]"
    >
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2
            id="curated-departments-heading"
            className="text-2xl sm:text-3xl font-extrabold text-[#183630] tracking-tight"
          >
            Curated Departments
          </h2>

          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#183630] underline decoration-[#E5C690] decoration-2 underline-offset-4 hover:text-[#183630]/80 self-start sm:self-auto"
          >
            <span>All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Single Horizontal Row on Desktop (4 Equal Cards) + Horizontal Scroll on Mobile */}
        <div className="flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory">
          {categoriesData.map((cat) => (
            <Link
              key={cat.id}
              to={cat.link}
              className="group relative min-w-[235px] sm:min-w-[255px] lg:min-w-0 snap-start bg-[#FAF8F4] hover:bg-[#183630] rounded-tl-[28px] rounded-br-[28px] rounded-tr-lg rounded-bl-lg border border-[#E5C690] hover:border-[#E5C690] p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#183630]/12 shrink-0 lg:shrink"
            >
              <div className="aspect-[4/3] w-full rounded-tl-[18px] rounded-br-[18px] rounded-tr-md rounded-bl-md overflow-hidden bg-white border border-[#E3DAC9] group-hover:border-[#E5C690]/60 mb-4 transition-colors duration-300">
                <img
                  src={CATEGORY_IMAGES[cat.id] || cat.image}
                  alt={cat.title}
                  loading="lazy"
                  width="320"
                  height="240"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="space-y-2 pt-3 border-t border-[#E3DAC9]/80 group-hover:border-[#E5C690]/35 transition-colors duration-300">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#183630] group-hover:text-white transition-colors duration-300 truncate">
                    {cat.title}
                  </h3>
                  <span className="w-7 h-7 rounded-md bg-white border border-[#E3DAC9] group-hover:bg-[#E5C690] group-hover:border-[#E5C690] text-[#183630] flex items-center justify-center transition-colors duration-300 shrink-0">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </div>
                {cat.subtitle && (
                  <p className="text-xs text-neutral-600 group-hover:text-[#E3DAC9] transition-colors duration-300 line-clamp-1">
                    {cat.subtitle}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
