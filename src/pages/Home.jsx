import React, { useEffect } from 'react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { EcommerceHero } from '../components/home/EcommerceHero'
import { FeaturedCategoriesSection } from '../components/home/FeaturedCategoriesSection'
import { BestsellingCatalogSection } from '../components/home/BestsellingCatalogSection'
import { BrandMarqueeSection } from '../components/home/BrandMarqueeSection'
import { HomeAboutSection } from '../components/home/HomeAboutSection'
import { CustomerFavouritesSection } from '../components/home/CustomerFavouritesSection'
import { WhyShopSection } from '../components/home/WhyShopSection'
import { EcommerceFAQSection, ecommerceFaqs } from '../components/home/EcommerceFAQSection'
import { CustomerReviewsSection } from '../components/home/CustomerReviewsSection'

export function Home() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'FixPrinterGuide | Printers & Printing Supplies'

    const metaDesc = document.querySelector('meta[name="description"]')
    const previousDesc = metaDesc ? metaDesc.getAttribute('content') : ''
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore printers, ink, toner and printing accessories at FixPrinterGuide. Discover printing products and helpful resources for everyday needs.'
      )
    }

    const schemaId = 'fixprinterguide-home-faq-schema'
    let scriptEl = document.getElementById(schemaId)
    if (!scriptEl) {
      scriptEl = document.createElement('script')
      scriptEl.id = schemaId
      scriptEl.type = 'application/ld+json'
      document.head.appendChild(scriptEl)
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ecommerceFaqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    })

    return () => {
      document.title = previousTitle
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc)
      }
      const existing = document.getElementById(schemaId)
      if (existing) {
        existing.remove()
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-white text-neutral-800 flex flex-col font-['Manrope',sans-serif] overflow-x-hidden selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow">
        {/* 1. Hero Section */}
        <EcommerceHero />
        {/* 2. Curated Departments / Categories */}
        <FeaturedCategoriesSection />
        {/* 3. Our Products */}
        <BestsellingCatalogSection />
        {/* 4. Scrolling Marquee */}
        <BrandMarqueeSection />
        {/* 5. About Us */}
        <HomeAboutSection />
        {/* 6. Best Sellers */}
        <CustomerFavouritesSection />
        {/* 7. Why Choose Us (Content Left, Image Right) */}
        <WhyShopSection />
        {/* 8. FAQ (Image Left, Accordion Right) */}
        <EcommerceFAQSection />
        {/* 9. Testimonials (Interactive Slider) */}
        <CustomerReviewsSection />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  )
}
