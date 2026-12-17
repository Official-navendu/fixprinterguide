import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, ChevronDown, CheckCircle2, ArrowRight } from 'lucide-react'
import { categoriesData } from '../../data/categories'
import { cn } from '../../utils/cn'

export function Footer() {
  const [openSection, setOpenSection] = useState(null)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const toggleMobileSection = (title) => {
    setOpenSection(openSection === title ? null : title)
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Guides', href: '/blog' },
    { name: 'Contact', href: '/contact-us' }
  ]

  const customerSupportLinks = [
    { name: 'Contact Us', href: '/contact-us' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Return Policy', href: '/return-policy' },
    { name: 'Terms & Conditions', href: '/terms-and-conditions' },
    { name: 'Cookie Policy', href: '/cookie-policy' }
  ]

  const categoryLinks = categoriesData.map((cat) => ({
    name: cat.title,
    href: cat.link
  }))

  const renderColumn = (title, links) => (
    <div>
      <button
        type="button"
        onClick={() => toggleMobileSection(title)}
        aria-expanded={openSection === title}
        className="w-full flex justify-between items-center md:hidden py-2.5 text-left cursor-pointer border-b border-[#E3DAC9]/15"
      >
        <span className="font-bold text-white text-xs uppercase tracking-wider">
          {title}
        </span>
        <ChevronDown
          className={cn(
            'w-4 h-4 text-[#E5C690] transition-transform duration-200',
            openSection === title && 'rotate-180'
          )}
        />
      </button>

      <h4 className="hidden md:block font-bold text-[#E5C690] text-xs uppercase tracking-wider mb-4">
        {title}
      </h4>

      <ul
        className={cn(
          'space-y-2.5 text-xs pt-2 md:pt-0',
          openSection === title ? 'block pb-3' : 'hidden md:block'
        )}
      >
        {links.map((item) => (
          <li key={item.name}>
            <Link
              to={item.href}
              className="text-[#E3DAC9] hover:text-[#E5C690] transition-colors inline-flex items-center gap-2 group"
            >
              <span className="w-1 h-1 rounded-full bg-[#E5C690]/60 group-hover:bg-[#E5C690] transition-colors" aria-hidden="true" />
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <footer className="bg-[#183630] text-[#E3DAC9] pt-12 pb-8 border-t-4 border-[#E5C690] relative z-10 font-['Manrope',sans-serif]">
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        {/* Integrated Newsletter Subscription Area */}
        <div className="pb-9 border-b border-[#E3DAC9]/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Stay Connected with FixPrinterGuide
              </h3>
              <p className="text-xs sm:text-sm text-[#E3DAC9]/90 leading-relaxed">
                Get helpful updates, product news and exclusive offers delivered to your inbox.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="flex items-center gap-2.5 bg-white/10 border border-[#E5C690] rounded-lg px-4 py-3 text-xs sm:text-sm font-semibold text-[#E5C690]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Thank you for subscribing to FixPrinterGuide updates!</span>
                </div>
              ) : (
                <div className="space-y-2">
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="flex-1 bg-white/10 border border-[#E3DAC9]/30 focus:border-[#E5C690] rounded-lg px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-[#E3DAC9]/65 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#E5C690] hover:bg-white text-[#183630] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                  <p className="text-[11px] text-[#E3DAC9]/75">
                    Unsubscribe anytime. We respect your privacy.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Important Disclaimer & Notice (Directly Below Newsletter) */}
        <div className="py-6 mb-9 border-b border-[#E3DAC9]/20">
          <div className="bg-white/5 border border-[#E3DAC9]/15 rounded-xl px-5 py-4 space-y-1.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#E5C690]">
              Important Disclaimer &amp; Notice
            </h4>
            <p className="text-xs text-[#E3DAC9] leading-relaxed">
              Disclaimer: FixPrinterGuide is owned and operated by{' '}
              <strong className="text-white font-semibold">Zedhost Cloud Solutions LLC</strong>{' '}
              as an independent online printing hardware store and third-party technical configuration provider. We are not affiliated with, sponsored by, or endorsed by any printer manufacturer. All trademarks belong to their respective owners.
            </p>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 border-b border-[#E3DAC9]/15">
          {/* Column 1: Brand Information */}
          <div className="md:col-span-2 lg:col-span-3 space-y-4">
            <div className="flex flex-col items-start gap-3">
              <Link to="/" className="inline-block bg-white px-3.5 py-2 rounded-lg shadow-xs">
                <img
                  src="/images/footer-logo.png"
                  alt="FixPrinterGuide"
                  className="h-9 sm:h-10 w-auto max-w-[180px] object-contain"
                />
              </Link>

              <p className="text-xs text-[#E3DAC9]/90 leading-relaxed max-w-xs">
                FixPrinterGuide is an independent online printing hardware store offering home printers, office laser printers, ink, toner, and everyday printing supplies.
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            {renderColumn('Quick Links', quickLinks)}
          </div>

          {/* Column 3: Customer Support */}
          <div className="lg:col-span-2">
            {renderColumn('Customer Support', customerSupportLinks)}
          </div>

          {/* Column 4: Categories */}
          <div className="lg:col-span-2">
            {renderColumn('Categories', categoryLinks)}
          </div>

          {/* Column 5: Contact Information */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-[#E5C690] text-xs uppercase tracking-wider mb-4">
              Contact Information
            </h4>
            <ul className="space-y-3.5 text-xs text-[#E3DAC9]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5C690] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="leading-relaxed">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E5C690] mb-0.5">
                    Address
                  </span>
                  <span>4132 Oakton St, Skokie, IL 60076</span>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E5C690] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E5C690] mb-0.5">
                    Phone
                  </span>
                  <a href="tel:+18882242072" className="hover:text-[#E5C690] transition-colors font-medium">
                    +1 (888) 224-2072
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E5C690] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E5C690] mb-0.5">
                    Email
                  </span>
                  <a
                    href="mailto:support@fixprinterguide.com"
                    className="hover:text-[#E5C690] transition-colors font-medium break-all"
                  >
                    support@fixprinterguide.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E3DAC9]/90">
          <p className="font-medium text-white">
            &copy; 2026 FixPrinterGuide.com &mdash; Owned and Operated by Zedhost Cloud Solutions LLC. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
