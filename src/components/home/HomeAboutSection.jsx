import React from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'

export function HomeAboutSection() {
  const trustPoints = [
    'Genuine factory-sealed printers and supplies',
    'Clear specifications and transparent pricing',
    'Dedicated U.S.-based customer support'
  ]

  return (
    <section
      aria-labelledby="home-about-heading"
      className="py-16 lg:py-20 bg-white border-b border-[#E3DAC9]"
    >
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Workspace Image with Champagne Gold Offset Frame */}
          <div className="lg:col-span-6">
            <div className="relative p-2">
              <div
                className="hidden sm:block absolute -top-1 -left-1 w-2/3 h-2/3 rounded-tl-[40px] rounded-br-xl border-2 border-[#E5C690] pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative rounded-tl-[36px] rounded-br-[36px] rounded-tr-lg rounded-bl-lg overflow-hidden border border-[#E3DAC9] bg-[#FAF8F4] aspect-[4/3] shadow-sm">
                <img
                  src="/images/home/about-workspace.jpg"
                  alt="Modern American printing workspace"
                  loading="lazy"
                  width="640"
                  height="480"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Brand Story */}
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#183630] border-b-2 border-[#E5C690] pb-1 inline-block">
              About FixPrinterGuide
            </span>

            <h2
              id="home-about-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#183630] tracking-tight leading-tight"
            >
              Your Trusted Destination for Printing Solutions
            </h2>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              FixPrinterGuide helps home users and businesses choose dependable printing hardware without guesswork. Every product in our store is selected for everyday reliability, clear page-yield value, and straightforward setup.
            </p>

            <ul className="space-y-2.5 pt-1">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm font-semibold text-[#183630]">
                  <span className="w-5 h-5 rounded-md bg-[#E5C690]/45 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#183630]" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
