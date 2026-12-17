import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/**
 * Standardized internal page hero matching the approved About Us editorial hero system.
 * Supports `compact` mode for transactional pages (Checkout, Cart, Wishlist, Account, Auth)
 * so forms and order summaries remain immediately accessible.
 */
export function InternalHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  actions = null,
  compact = false,
  primaryImage = '/images/hero/gallery-3.jpg',
  primaryAlt = 'Customer setting up a wireless printer in a modern workspace',
  secondaryImage = '/images/hero/gallery-4.jpg',
  secondaryAlt = 'Customer printing documents in a modern home office'
}) {
  if (compact) {
    return (
      <section className="bg-white border-b border-[#E3DAC9] py-7 sm:py-9">
        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
          {breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500 mb-3">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />}
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-[#183630] font-medium transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#183630] font-semibold">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              {eyebrow && (
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#183630] border-l-2 border-[#E5C690] pl-3">
                  {eyebrow}
                </span>
              )}
              <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#183630] tracking-tight leading-[1.15]">
                {title}
              </h1>
              {description && (
                <p className="text-sm text-neutral-600 font-normal leading-relaxed">
                  {description}
                </p>
              )}
            </div>
            {actions && <div className="shrink-0">{actions}</div>}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white border-b border-[#E3DAC9] py-10 lg:py-14">
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-4">
            {breadcrumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500">
                {breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={crumb.label}>
                    {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />}
                    {crumb.to ? (
                      <Link to={crumb.to} className="hover:text-[#183630] font-medium transition-colors">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-[#183630] font-semibold">{crumb.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            )}

            {eyebrow && (
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#183630] border-l-2 border-[#E5C690] pl-3">
                {eyebrow}
              </span>
            )}

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#183630] tracking-tight leading-[1.12]">
              {title}
            </h1>

            {description && (
              <p className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed max-w-xl">
                {description}
              </p>
            )}

            {actions && <div className="flex flex-wrap items-center gap-3.5 pt-2">{actions}</div>}
          </div>

          {/* Right Fixed Two-Image Editorial Gallery */}
          <div className="lg:col-span-6">
            <div className="relative py-2">
              <div
                className="hidden sm:block absolute top-5 left-6 right-6 bottom-5 rounded-tl-[40px] rounded-br-[40px] bg-[#E3DAC9]/45 border border-[#E5C690]/60 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 grid grid-cols-12 gap-4 items-center">
                <div className="col-span-7 relative">
                  <div
                    className="hidden sm:block absolute -inset-1.5 rounded-tl-[34px] rounded-br-[34px] rounded-tr-lg rounded-bl-lg border border-[#E5C690] pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative rounded-tl-[32px] rounded-br-[32px] rounded-tr-lg rounded-bl-lg overflow-hidden border border-[#E3DAC9] bg-white shadow-md shadow-[#183630]/10">
                    <img
                      src={primaryImage}
                      alt={primaryAlt}
                      width="480"
                      height="360"
                      className="w-full h-[200px] sm:h-[260px] lg:h-[290px] object-cover"
                    />
                  </div>
                </div>

                <div className="col-span-5 pt-7 relative">
                  <div
                    className="hidden sm:block absolute -bottom-1.5 -right-1.5 w-full h-full rounded-tr-[32px] rounded-bl-[32px] border border-[#E5C690]/80 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative rounded-tr-[30px] rounded-bl-[30px] rounded-tl-md rounded-br-md overflow-hidden border border-[#E3DAC9] bg-white shadow-md shadow-[#183630]/10">
                    <img
                      src={secondaryImage}
                      alt={secondaryAlt}
                      width="360"
                      height="270"
                      className="w-full h-[155px] sm:h-[200px] lg:h-[220px] object-cover"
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
