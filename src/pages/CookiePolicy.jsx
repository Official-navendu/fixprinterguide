import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export function CookiePolicy() {
  useEffect(() => {
    document.title = 'Cookie Policy | FixPrinterGuide'
  }, [])

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="LEGAL & POLICIES"
          title="Cookie Policy"
          description="Last Updated: December 2026 — How FixPrinterGuide uses essential browser storage, functional preferences, and how you can manage your settings."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Cookie Policy' }
          ]}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10">
          <div className="bg-white rounded-2xl border border-[#E3DAC9] p-6 sm:p-10 shadow-xs space-y-8 text-sm text-neutral-700 leading-relaxed font-normal">
            <p className="text-base text-neutral-800 font-semibold leading-relaxed">
              This Cookie Policy explains what cookies and browser storage technologies are, how FixPrinterGuide (operated by Zedhost Cloud Solutions LLC) uses them to keep our online store working reliably, and how you can manage your preferences.
            </p>

            <section className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-bold text-[#183630]">
                1. What Are Cookies and Browser Storage?
              </h2>
              <p>
                Cookies are small text files placed on your browser or device when you visit a website. Modern web applications also use browser storage (such as <code className="text-xs bg-[#FAF8F4] px-1.5 py-0.5 rounded border border-[#E3DAC9]">localStorage</code>) to store lightweight state locally on your device so your shopping cart and session remain intact between page loads.
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-bold text-[#183630]">
                2. Essential Storage
              </h2>
              <p>
                Essential storage is strictly necessary for core e-commerce functionality on FixPrinterGuide. Without it, shopping and checkout features cannot operate properly. Essential storage is used for:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Preserving items in your shopping cart (<code className="text-xs bg-[#FAF8F4] px-1.5 py-0.5 rounded border border-[#E3DAC9]">nova_ink_cart</code>) as you navigate between pages and checkout.</li>
                <li>Maintaining your signed-in account session and recent order confirmation summary when placing an order.</li>
                <li>Recording your cookie preference selection (<code className="text-xs bg-[#FAF8F4] px-1.5 py-0.5 rounded border border-[#E3DAC9]">fixprinterguide_cookie_consent</code>) so we respect your choices.</li>
              </ul>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-bold text-[#183630]">
                3. Functional Storage &amp; Preferences
              </h2>
              <p>
                Functional storage remembers optional choices you make while browsing our storefront:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Saving products you add to your wishlist (<code className="text-xs bg-[#FAF8F4] px-1.5 py-0.5 rounded border border-[#E3DAC9]">fixprinterguide_wishlist</code>) across visits.</li>
                <li>Pre-filling your saved contact details at checkout when you are signed in to your account.</li>
              </ul>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-bold text-[#183630]">
                4. Analytics, Advertising &amp; Third-Party Cookies
              </h2>
              <p>
                FixPrinterGuide does <strong>not</strong> currently load third-party advertising pixels, behavioral retargeting scripts, or Google Analytics tracking cookies on our storefront. When you submit an order or account request, your request is transmitted to our order-processing endpoints solely to fulfill your request.
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-bold text-[#183630]">
                5. Retention &amp; Browser Management
              </h2>
              <p>
                Essential cart, wishlist, and preference entries remain stored in your browser until you clear your site data or remove items manually. Most web browsers allow you to view, block, or delete cookies and local site data through their Privacy or Security settings. Please note that clearing essential browser storage will empty your shopping cart and sign you out of your account.
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-bold text-[#183630]">
                6. Related Privacy Information &amp; Contact
              </h2>
              <p>
                For additional details on how we handle personal information when you place an order or contact us, please review our{' '}
                <Link to="/privacy-policy" className="text-[#183630] font-semibold underline decoration-[#E5C690] decoration-2 underline-offset-2">
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="pt-2 text-xs space-y-2 bg-[#FAF8F4] border border-[#E3DAC9] rounded-xl p-5">
                <div className="font-extrabold text-[#183630] uppercase">FixPrinterGuide &mdash; Zedhost Cloud Solutions LLC</div>
                <div className="flex items-center gap-2 text-neutral-700 font-semibold">
                  <Mail className="w-4 h-4 text-[#183630]" aria-hidden="true" />
                  <a href="mailto:support@fixprinterguide.com" className="text-[#183630] hover:underline">
                    support@fixprinterguide.com
                  </a>
                </div>
                <div className="flex items-center gap-2 text-neutral-700 font-semibold">
                  <Phone className="w-4 h-4 text-[#183630]" aria-hidden="true" />
                  <a href="tel:+18882242072" className="text-[#183630] hover:underline">
                    +1 (888) 224-2072
                  </a>
                </div>
                <div className="flex items-center gap-2 text-neutral-700 font-semibold">
                  <MapPin className="w-4 h-4 text-[#183630]" aria-hidden="true" />
                  <span>4132 Oakton St, Skokie, IL 60076</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-700 font-semibold">
                  <Clock className="w-4 h-4 text-[#183630]" aria-hidden="true" />
                  <span>Business Hours: Monday – Friday | 9:00 AM – 6:00 PM (EST)</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
