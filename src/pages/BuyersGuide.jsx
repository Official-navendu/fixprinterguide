import React, { useEffect } from 'react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { Link } from 'react-router-dom'
import { 
  Printer, Zap, Home, Building2, Droplets, CheckCircle2, 
  ArrowRight, Sparkles, SlidersHorizontal, BookOpen 
} from 'lucide-react'

export function BuyersGuide() {
  useEffect(() => {
    document.title = "Buyer's Guide | FixPrinterGuide"
  }, [])

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="BUYING GUIDE"
          title="Helpful Advice Before You Buy"
          description="Choosing a printer shouldn't feel complicated. Whether you're shopping for your home, office, or business, this guide helps you compare printer types, features, and ongoing printing costs."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: "Buyer's Guide" }
          ]}
          actions={
            <>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-[#E3DAC9] hover:border-[#183630] text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#183630]" />
                <span>Read Our Guides</span>
              </Link>
            </>
          }
        />

        {/* 2nd Section: Educational Guides & Comparisons */}
        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 pt-10 space-y-12">
          
          {/* Guide 1: How to Choose the Right Printer */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E3DAC9] shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-[#E3DAC9] pb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E3DAC9]/30 text-[#183630] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-[#183630] uppercase tracking-widest">GUIDE 1</span>
                <h2 className="text-xl sm:text-2xl font-black text-[#183630] uppercase tracking-tight">
                  How to Choose the Right Printer
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 font-medium leading-relaxed">
              Choosing the right printer starts with understanding your printing habits. Before purchasing, consider these five key factors to ensure your printer matches your daily workflow:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#E3DAC9]/20 border border-[#E3DAC9] p-5 rounded-2xl space-y-2">
                <h3 className="text-xs font-extrabold text-[#183630] uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#183630]" /> Monthly Print Volume
                </h3>
                <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                  If you print fewer than 100 pages a month, a compact inkjet printer is ideal. For printing hundreds or thousands of pages monthly, opt for a heavy-duty laser printer with a higher monthly duty cycle.
                </p>
              </div>

              <div className="bg-[#E3DAC9]/20 border border-[#E3DAC9] p-5 rounded-2xl space-y-2">
                <h3 className="text-xs font-extrabold text-[#183630] uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#183630]" /> Print Speed (PPM)
                </h3>
                <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                  Print speed is measured in Pages Per Minute (PPM). Standard home printers average 10–15 PPM, while commercial office laser printers exceed 30–50 PPM.
                </p>
              </div>

              <div className="bg-[#E3DAC9]/20 border border-[#E3DAC9] p-5 rounded-2xl space-y-2">
                <h3 className="text-xs font-extrabold text-[#183630] uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#183630]" /> Wireless & Mobile Printing
                </h3>
                <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                  Look for built-in Wi-Fi, Wi-Fi Direct, Ethernet, and mobile printing support (Apple AirPrint, Mopria) so you can print seamlessly from smartphones, tablets, and laptops.
                </p>
              </div>

              <div className="bg-[#E3DAC9]/20 border border-[#E3DAC9] p-5 rounded-2xl space-y-2">
                <h3 className="text-xs font-extrabold text-[#183630] uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#183630]" /> Multifunction Capability
                </h3>
                <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                  Multifunction (MFP) printers handle printing, scanning, copying, and faxing in a single unit, saving valuable desk space and equipment costs.
                </p>
              </div>
            </div>
          </div>

          {/* Guide 2: Inkjet vs Laser Printers */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E3DAC9] shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-[#E3DAC9] pb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E3DAC9]/30 text-[#183630] flex items-center justify-center shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-[#183630] uppercase tracking-widest">GUIDE 2</span>
                <h2 className="text-xl sm:text-2xl font-black text-[#183630] uppercase tracking-tight">
                  Inkjet vs. Laser Printers
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 font-medium leading-relaxed">
              The fundamental decision when buying a printer is choosing between Inkjet and Laser technology:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="bg-[#E3DAC9]/20 border border-[#E3DAC9] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-[#183630] uppercase">Inkjet Printers</h3>
                  <span className="text-[10px] font-extrabold bg-[#183630] text-white px-2.5 py-1 rounded-full uppercase">Best for Photos & Color</span>
                </div>
                <ul className="space-y-2 text-xs text-neutral-700 font-medium">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#183630] shrink-0 mt-0.5" />
                    <span>Produces vibrant color photos and smooth graphics.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#183630] shrink-0 mt-0.5" />
                    <span>Lower upfront hardware purchasing cost.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#183630] shrink-0 mt-0.5" />
                    <span>Compact size fits easily on home desks.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#183630] text-white rounded-2xl p-6 space-y-4 shadow-md">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-white uppercase">Laser Printers</h3>
                  <span className="text-[10px] font-extrabold bg-[#E3DAC9] text-[#183630] px-2.5 py-1 rounded-full uppercase">Best for Heavy Text & Office</span>
                </div>
                <ul className="space-y-2 text-xs text-[#E3DAC9] font-medium">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E5C690] shrink-0 mt-0.5" />
                    <span>Ultra-fast print speeds for high-volume jobs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E5C690] shrink-0 mt-0.5" />
                    <span>Razor-sharp monochrome text quality.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E5C690] shrink-0 mt-0.5" />
                    <span>Toner cartridges do not dry out over time.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Guide 3: Home vs Office Printing */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E3DAC9] shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-[#E3DAC9] pb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E3DAC9]/30 text-[#183630] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-[#183630] uppercase tracking-widest">GUIDE 3</span>
                <h2 className="text-xl sm:text-2xl font-black text-[#183630] uppercase tracking-tight">
                  Home vs. Office Printing
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-[#183630] uppercase flex items-center gap-2">
                  <Home className="w-4 h-4 text-[#183630]" /> Home & Remote Work
                </h3>
                <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                  Home users prioritize compact dimensions, quiet operation, easy mobile printing for smartphones, and versatile photo printing for family projects and school homework.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-[#183630] uppercase flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#183630]" /> Small Business & Enterprise
                </h3>
                <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                  Business environments require automatic double-sided printing (duplex), high-capacity paper trays (250+ sheets), Automatic Document Feeders (ADF), and network security features.
                </p>
              </div>
            </div>
          </div>

          {/* Guide 4: Understanding Ink & Toner */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E3DAC9] shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-[#E3DAC9] pb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E3DAC9]/30 text-[#183630] flex items-center justify-center shrink-0">
                <Droplets className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-[#183630] uppercase tracking-widest">GUIDE 4</span>
                <h2 className="text-xl sm:text-2xl font-black text-[#183630] uppercase tracking-tight">
                  Understanding Ink & Toner Costs
                </h2>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-neutral-600 font-medium leading-relaxed">
              <p>
                <strong>Ink Cartridges:</strong> Used by inkjet printers, ink cartridges contain liquid ink. High-Yield (XL) cartridges cost slightly more upfront but yield up to 2x-3x more printed pages, dramatically reducing your cost-per-page.
              </p>
              <p>
                <strong>Toner Cartridges:</strong> Used by laser printers, toner is a fine dry powder fused onto paper using heat. Toner cartridges produce thousands of pages per unit and never dry out, making them highly economical for heavy printing.
              </p>
            </div>
          </div>

          {/* CTA: Need Help Choosing? */}
          <div className="bg-[#183630] text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-xl border border-[#E3DAC9]">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#183630] bg-[#E5C690] px-3.5 py-1.5 rounded-full inline-block mb-3 shadow-xs">
              NEED HELP CHOOSING?
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-3">
              Contact <span className="text-[#E5C690]">Our Team</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#E3DAC9] font-medium max-w-xl mx-auto mb-6 leading-relaxed">
              Still not sure which printer model or supply package fits your specific workflow? Contact our team of experts for personalized assistance.
            </p>

            <Link to="/contact">
              <button className="bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] font-extrabold text-xs uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg shadow-[#183630]/25 hover:shadow-[#E5C690]/30 transition-all duration-300 cursor-pointer inline-flex items-center gap-2">
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

        </div>

      </main>
      <Footer />
    </div>
  )
}
