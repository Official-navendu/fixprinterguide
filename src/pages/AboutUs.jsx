import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import {
  ArrowRight,
  Printer,
  Droplets,
  Cable,
  BookOpen,
  Wrench,
  ShieldCheck,
  Truck,
  Sparkles,
  Headphones
} from 'lucide-react'

export function AboutUs() {
  useEffect(() => {
    document.title = 'About Us | FixPrinterGuide'
  }, [])

  const offerings = [
    {
      icon: Printer,
      title: 'Printing Hardware',
      description:
        'Home inkjets, office multifunction systems, compact monochrome laser printers, and color printers selected for everyday personal and workplace tasks.'
    },
    {
      icon: Droplets,
      title: 'Ink & Toner Supplies',
      description:
        'Replacement ink cartridges, high-yield ink bottles, and toner supplies organized clearly so you can match consumables to your printer model.'
    },
    {
      icon: Cable,
      title: 'Printing Accessories',
      description:
        'Everyday printer cables, paper handling supplies, and workspace essentials designed to keep your printing setup reliable and tidy.'
    },
    {
      icon: BookOpen,
      title: 'Helpful Buying Resources',
      description:
        'Plain-language buying guides, technology comparisons, and detailed specification tables that make it easier to evaluate print speeds and running costs.'
    },
    {
      icon: Wrench,
      title: 'Technical Configuration Support',
      description:
        'Independent third-party technical configuration assistance to help customers work through printer setup questions and everyday troubleshooting.'
    }
  ]

  const whyChooseBenefits = [
    {
      icon: ShieldCheck,
      title: 'Quality You Can Trust',
      description:
        'Factory-sealed printers and authentic supplies with transparent product specifications and warranty details.'
    },
    {
      icon: Truck,
      title: 'Straightforward Shipping',
      description:
        'Flat-rate $2 shipping on orders under $99 and free shipping on eligible orders of $99 or more.'
    },
    {
      icon: Sparkles,
      title: 'Easy Shopping Experience',
      description:
        'Organized departments, clear pricing, and a streamlined checkout process built for home and business buyers.'
    },
    {
      icon: Headphones,
      title: 'Dedicated Customer Support',
      description:
        'Responsive support ready to assist with product questions, order details, returns, and configuration help.'
    }
  ]

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="ABOUT FIXPRINTERGUIDE"
          title="Making Printing Products Easier to Discover."
          description="FixPrinterGuide is an independent online printing hardware store and third-party technical configuration provider. We help customers explore printing hardware, supplies and helpful resources for their everyday printing needs."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'About Us' }
          ]}
          actions={
            <>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-[#E3DAC9]/40 border border-[#183630]/35 hover:border-[#183630] text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Contact Us</span>
              </Link>
            </>
          }
        />

        {/* Open Editorial Section: Our Story */}
        <section className="py-14 lg:py-16 border-b border-[#E3DAC9]">
          <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-2.5">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#183630] border-l-2 border-[#E5C690] pl-3">
                  Our Story
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#183630] tracking-tight leading-tight">
                  An Independent Store Built Around Clarity
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
                <p>
                  FixPrinterGuide is an independent online printing hardware store and third-party technical configuration provider operated by{' '}
                  <strong className="text-[#183630] font-semibold">Zedhost Cloud Solutions LLC</strong>. We serve customers across the United States who want a simpler, more transparent way to shop for printers and everyday printing supplies.
                </p>
                <p>
                  Shopping for printing equipment often means sorting through dense model numbers, inconsistent specification sheets, and confusing supply compatibility notes. FixPrinterGuide was created to bring clarity to that process—pairing an organized catalog of home and office printers with plain-language buying resources and accessible customer support.
                </p>
                <p>
                  Whether you are setting up a compact wireless printer for a home study or equipping a small workspace with a monochrome laser system, our goal is to help you compare practical options based on how you actually print. FixPrinterGuide operates independently and is not affiliated with, sponsored by, or endorsed by any printer manufacturer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Open Editorial Split: Our Mission & Our Vision */}
        <section className="py-14 lg:py-16 bg-white border-b border-[#E3DAC9]">
          <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
              <div className="space-y-3 border-t-2 border-[#E5C690] pt-6">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#183630]">
                  Our Mission
                </span>
                <h2 className="text-2xl font-extrabold text-[#183630] tracking-tight">
                  Practical Products &amp; Clear Guidance
                </h2>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  Our mission is to help households, remote professionals, and businesses discover suitable printing hardware, compatible ink and toner supplies, and useful technical resources without unnecessary friction. We focus on accurate product details, transparent pricing, and responsive support before and after every order.
                </p>
              </div>

              <div className="space-y-3 border-t-2 border-[#183630] pt-6">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#183630]">
                  Our Vision
                </span>
                <h2 className="text-2xl font-extrabold text-[#183630] tracking-tight">
                  Making Printing Easier to Understand
                </h2>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  Our vision is to make printing products and technical information straightforward for every buyer. By combining organized product departments with honest educational guides and independent configuration assistance, we aim to help customers choose and maintain their printing setups with confidence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Open Editorial Composition: What We Offer & Our Approach */}
        <section className="py-14 lg:py-16 border-b border-[#E3DAC9]">
          <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left: What We Offer (Clean Divider List) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#183630] border-l-2 border-[#E5C690] pl-3">
                    What We Offer
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#183630] tracking-tight">
                    Products &amp; Resources for Everyday Printing
                  </h2>
                </div>

                <div className="divide-y divide-[#E3DAC9] border-y border-[#E3DAC9]">
                  {offerings.map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.title} className="py-5 flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-white border border-[#E5C690] flex items-center justify-center text-[#183630] shrink-0 mt-0.5">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-bold text-[#183630]">{item.title}</h3>
                          <p className="text-sm text-neutral-700 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Right: Our Approach Editorial Column */}
              <div className="lg:col-span-5 space-y-5 lg:pt-2">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#183630] border-l-2 border-[#E5C690] pl-3">
                  Our Approach
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#183630] tracking-tight">
                  From Research to Checkout
                </h2>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  We organize our catalog around real printing workflows—home workspaces, shared offices, high-volume laser printing, and color inkjet printing—so you can compare models on the criteria that matter most.
                </p>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  Alongside product specifications, our Buyer&apos;s Guide and Guides section break down print speeds, paper handling, wireless connectivity, and ongoing supply considerations in clear terms. When questions come up, our support team is available by phone and email.
                </p>

                <div className="pt-3 flex flex-wrap gap-4">
                  <Link
                    to="/buyers-guide"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#183630] underline decoration-[#E5C690] decoration-2 underline-offset-4 hover:text-[#183630]/80"
                  >
                    <span>Read the Buyer&apos;s Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#183630] underline decoration-[#E5C690] decoration-2 underline-offset-4 hover:text-[#183630]/80"
                  >
                    <span>Browse Printing Guides</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recreated Homepage "Why Choose Us" Section (Content Left, Asymmetric Framed Image Right) */}
        <section
          aria-labelledby="about-why-choose-heading"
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
                    id="about-why-choose-heading"
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#183630] tracking-tight leading-tight"
                  >
                    Everything You Need for a Better Printing Experience
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    We make it easier to find dependable printing products and essential supplies for your everyday needs.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {whyChooseBenefits.map((item) => {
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

              {/* RIGHT SIDE = ASYMMETRIC FRAMED IMAGE */}
              <div className="lg:col-span-5">
                <div className="relative p-2.5">
                  <div
                    className="hidden sm:block absolute -bottom-1 -right-1 w-3/4 h-3/4 rounded-tr-[40px] rounded-bl-[40px] bg-[#E3DAC9]/50 border border-[#E5C690] pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative rounded-tr-[36px] rounded-bl-[36px] rounded-tl-lg rounded-br-lg overflow-hidden border border-[#E3DAC9] bg-[#FAF8F4] shadow-md shadow-[#183630]/8">
                    <img
                      src="/images/home/about-workspace.jpg"
                      alt="Modern printing workspace at FixPrinterGuide"
                      loading="lazy"
                      width="520"
                      height="650"
                      className="w-full aspect-[4/5] object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Banner */}
        <section className="pt-14 pb-2">
          <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
            <div className="bg-[#183630] rounded-2xl border border-[#E5C690]/40 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Have Questions About a Printer or Order?
                </h2>
                <p className="text-sm text-[#E3DAC9] leading-relaxed">
                  Reach out to our customer support team at{' '}
                  <a href="mailto:support@fixprinterguide.com" className="text-[#E5C690] underline">
                    support@fixprinterguide.com
                  </a>{' '}
                  or{' '}
                  <a href="tel:+18882242072" className="text-[#E5C690] underline">
                    +1 (888) 224-2072
                  </a>{' '}
                  for product inquiries, order details, or technical configuration questions.
                </p>
              </div>
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#E5C690] hover:bg-white text-[#183630] text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
