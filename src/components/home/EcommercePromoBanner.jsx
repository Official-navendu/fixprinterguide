import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { productsData } from '../../data/products'

export function EcommercePromoBanner() {
  const promoPrinter =
    productsData.find((p) => p.category === 'office-printers') || productsData[0]

  return (
    <section
      aria-labelledby="promo-banner-heading"
      className="py-12 lg:py-16 bg-[#E3DAC9]/20 border-b border-[#E3DAC9]"
    >
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="rounded-2xl bg-[#183630] border border-[#E5C690]/40 text-white p-7 sm:p-10 lg:p-12 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E5C690]">
                Printers &amp; Supplies
              </span>
              <h2
                id="promo-banner-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight"
              >
                Keep Your Workspace Running Without Interruption
              </h2>
              <p className="text-sm sm:text-base text-[#E3DAC9] leading-relaxed max-w-xl">
                Explore high-yield Smart Tank printers, fast LaserJet models, and genuine printing supplies built for consistent daily output.
              </p>
              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#E5C690] hover:bg-white text-[#183630] text-xs font-extrabold uppercase tracking-wider transition-colors"
                >
                  <span>Shop Supplies &amp; Printers</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                to={promoPrinter ? `/product/${promoPrinter.slug}` : '/shop'}
                className="block bg-white rounded-xl p-5 border border-[#E3DAC9] hover:border-[#E5C690] transition-colors group"
              >
                <div className="h-44 sm:h-48 bg-[#E3DAC9]/15 rounded-lg p-4 flex items-center justify-center">
                  <img
                    src={promoPrinter?.image || '/images/Printer/home page/Office.png'}
                    alt={promoPrinter?.name || 'Office Printer'}
                    loading="lazy"
                    width="240"
                    height="180"
                    className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
