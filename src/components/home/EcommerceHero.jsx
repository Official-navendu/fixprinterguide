import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ShoppingBag, Headphones, Building2, Tag } from 'lucide-react'

export function EcommerceHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative bg-[#FAF8F4] pt-36 sm:pt-40 lg:pt-[148px] pb-10 lg:pb-12 lg:min-h-[calc(100vh)] lg:flex lg:items-center border-b border-[#E3DAC9] overflow-hidden"
    >
      <div className="w-full max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side – Authentic Customer-Focused Content */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#183630] border-l-2 border-[#E5C690] pl-3">
              YOUR INDEPENDENT PRINTING STORE
            </p>

            <h1
              id="home-hero-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-extrabold text-[#183630] tracking-tight leading-[1.12]"
            >
              Dependable Printers &amp; Supplies for{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Home &amp; Business.</span>
                <span
                  className="absolute left-0 right-0 bottom-1 h-2.5 bg-[#E5C690]/60 -z-0"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-700 font-normal leading-relaxed max-w-xl">
              Explore home inkjets, office laser printers, ink, toner, and essential printing accessories in one organized storefront. Compare clear specifications and shop with straightforward pricing.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] font-semibold text-sm tracking-wide transition-colors duration-200"
              >
                <span>Shop Printers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/categories"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white hover:bg-[#E3DAC9]/50 border border-[#183630]/35 hover:border-[#183630] text-[#183630] font-semibold text-sm tracking-wide transition-colors duration-200"
              >
                <span>Explore Accessories</span>
              </Link>
            </div>

            {/* Genuine Compact Trust Indicators */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-5 gap-y-2.5 pt-5 border-t border-[#E3DAC9]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#183630]">
                <CheckCircle2 className="w-4 h-4 text-[#183630] shrink-0" aria-hidden="true" />
                <span>Quality-Focused Selection</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#183630]">
                <Building2 className="w-4 h-4 text-[#183630] shrink-0" aria-hidden="true" />
                <span>Home &amp; Office Hardware</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#183630]">
                <Tag className="w-4 h-4 text-[#183630] shrink-0" aria-hidden="true" />
                <span>Transparent Pricing</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#183630]">
                <ShoppingBag className="w-4 h-4 text-[#183630] shrink-0" aria-hidden="true" />
                <span>Convenient Online Ordering</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#183630]">
                <Headphones className="w-4 h-4 text-[#183630] shrink-0" aria-hidden="true" />
                <span>Dedicated Support</span>
              </div>
            </div>
          </div>

          {/* Right Side – Fixed Two-Image Asymmetric Editorial Composition (No Floating Animations) */}
          <div className="lg:col-span-6">
            <div className="relative py-2">
              {/* Subtle Warm Beige & Champagne Gold Backdrop */}
              <div
                className="hidden sm:block absolute top-6 left-8 right-8 bottom-6 rounded-tl-[44px] rounded-br-[44px] rounded-tr-xl rounded-bl-xl bg-[#E3DAC9]/45 border border-[#E5C690]/60 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 grid grid-cols-12 gap-4 sm:gap-5 items-end">
                {/* Prominent Image 1: Cut-corner asymmetric frame with Champagne Gold offset outline */}
                <div className="col-span-7 relative">
                  <div
                    className="hidden sm:block absolute -inset-1.5 rounded-tl-[40px] rounded-br-[40px] rounded-tr-lg rounded-bl-lg border border-[#E5C690] pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative rounded-tl-[36px] rounded-br-[36px] rounded-tr-lg rounded-bl-lg overflow-hidden border border-[#E3DAC9] bg-white shadow-md shadow-[#183630]/10">
                    <img
                      src="/images/hero/gallery-1.jpg"
                      alt="American customer using a modern home printer in a bright home office"
                      fetchPriority="high"
                      width="440"
                      height="520"
                      className="w-full h-[240px] sm:h-[320px] lg:h-[360px] xl:h-[420px] object-cover object-top"
                    />
                  </div>
                </div>

                {/* Supporting Image 2: Staggered upward with arch-top editorial frame */}
                <div className="col-span-5 pb-6 sm:pb-10 relative">
                  <div
                    className="hidden sm:block absolute -top-2 -right-2 w-full h-full rounded-t-[44px] rounded-b-lg border border-[#E5C690]/80 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative rounded-t-[40px] rounded-b-lg overflow-hidden border border-[#E3DAC9] bg-white shadow-md shadow-[#183630]/10">
                    <img
                      src="/images/hero/gallery-2.jpg"
                      alt="American office professional working beside a multifunction printer"
                      fetchPriority="high"
                      width="360"
                      height="420"
                      className="w-full h-[200px] sm:h-[270px] lg:h-[300px] xl:h-[350px] object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
