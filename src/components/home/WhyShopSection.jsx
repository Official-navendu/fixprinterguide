import React from 'react'
import { ShieldCheck, Truck, Sparkles, Headphones } from 'lucide-react'

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Quality You Can Trust',
    description:
      'Factory-sealed printers and authentic supplies with clear product specifications and warranty information.'
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description:
      'Prompt U.S. order processing and dependable shipping straight to your home or office.'
  },
  {
    icon: Sparkles,
    title: 'Easy Shopping Experience',
    description:
      'Clear product specifications, transparent pricing, and a streamlined checkout process.'
  },
  {
    icon: Headphones,
    title: 'Dedicated Customer Support',
    description:
      'Responsive support ready to help with product selection, orders, and return inquiries.'
  }
]

export function WhyShopSection() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="py-16 lg:py-20 bg-white border-b border-[#E3DAC9]"
    >
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT SIDE = CONTENT */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#183630] border-b-2 border-[#E5C690] pb-1 inline-block">
                WHY FIXPRINTERGUIDE
              </span>
              <h2
                id="why-choose-us-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#183630] tracking-tight leading-tight"
              >
                Everything You Need for a Better Printing Experience
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                We make it easier to find dependable printing products and essential supplies for your everyday needs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {benefits.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="group bg-[#FAF8F4] hover:bg-white rounded-xl p-5 border border-[#E3DAC9] hover:border-[#E5C690] hover:-translate-y-1 hover:shadow-lg hover:shadow-[#183630]/10 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white group-hover:bg-[#183630] border border-[#E5C690] flex items-center justify-center text-[#183630] group-hover:text-[#E5C690] mb-4 transition-colors duration-200">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#183630] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* RIGHT SIDE = IMAGE */}
          <div className="lg:col-span-5">
            <div className="relative p-2.5">
              <div
                className="hidden sm:block absolute -bottom-1 -right-1 w-3/4 h-3/4 rounded-tr-[40px] rounded-bl-[40px] bg-[#E3DAC9]/50 border border-[#E5C690] pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative rounded-tr-[36px] rounded-bl-[36px] rounded-tl-lg rounded-br-lg overflow-hidden border border-[#E3DAC9] bg-[#FAF8F4] shadow-md shadow-[#183630]/8">
                <img
                  src="/images/home/why-choose-us.jpg"
                  alt="American office professional inspecting printed documents beside a modern printer"
                  loading="lazy"
                  width="520"
                  height="650"
                  className="w-full aspect-[4/5] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
