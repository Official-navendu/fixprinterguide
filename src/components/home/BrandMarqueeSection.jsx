import React from 'react'

const MARQUEE_TEXT =
  'PRINT BETTER • SHOP SMARTER • GENUINE QUALITY • EVERYDAY PRINTING SOLUTIONS •'

export function BrandMarqueeSection() {
  const items = Array.from({ length: 4 }, (_, i) => i)

  return (
    <section
      aria-label="FixPrinterGuide brand highlights"
      className="bg-[#183630] border-y border-[#E5C690]/35 py-4 sm:py-5 overflow-hidden select-none fpg-marquee-wrapper"
    >
      <div className="fpg-marquee-track">
        {/* Track 1 */}
        <div className="flex items-center shrink-0">
          {items.map((idx) => (
            <span
              key={`t1-${idx}`}
              className="text-base sm:text-xl lg:text-2xl font-extrabold tracking-[0.14em] uppercase text-[#E5C690] whitespace-nowrap px-4"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
        {/* Track 2 (Seamless duplicate) */}
        <div className="flex items-center shrink-0" aria-hidden="true">
          {items.map((idx) => (
            <span
              key={`t2-${idx}`}
              className="text-base sm:text-xl lg:text-2xl font-extrabold tracking-[0.14em] uppercase text-[#E5C690] whitespace-nowrap px-4"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
