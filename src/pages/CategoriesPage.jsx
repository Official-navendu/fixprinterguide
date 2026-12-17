import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { categoriesData } from '../data/categories'
import { ArrowRight, ShieldCheck, Tag, Truck, Headphones } from 'lucide-react'

const CATEGORY_IMAGES = {
  'home-printers': '/images/home/cat-home-printers.jpg',
  'office-printers': '/images/home/cat-office-printers.jpg',
  'laser-printers': '/images/home/cat-laser-printers.jpg',
  'inkjet-printers': '/images/home/cat-inkjet-printers.jpg'
}

export function CategoriesPage() {
  useEffect(() => {
    document.title = 'Printer Categories | FixPrinterGuide'
  }, [])

  const highlights = [
    { icon: ShieldCheck, title: 'Genuine Hardware', desc: 'Factory-sealed printers with manufacturer warranty info.' },
    { icon: Tag, title: 'Transparent Pricing', desc: 'Clear pricing across home, office, and laser models.' },
    { icon: Truck, title: 'Flat-Rate & Free Shipping', desc: '$2 shipping under $99, and free shipping on $99+ orders.' },
    { icon: Headphones, title: 'Responsive Care', desc: 'Reach our team anytime via Contact Us.' }
  ]

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="CURATED DEPARTMENTS"
          title="Explore Printer Categories"
          description="Browse home inkjets, Smart Tank models, office multifunction printers, and high-speed laser hardware organized by how you print."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Categories' }
          ]}
          actions={
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Shop All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />

        <section className="py-12 lg:py-16">
          <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categoriesData.map((cat) => (
                <Link
                  key={cat.id}
                  to={cat.link || `/categories/${cat.slug || cat.id}`}
                  className="group bg-white rounded-xl border border-[#E3DAC9] hover:border-[#E5C690] overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-all duration-200 hover:shadow-md hover:shadow-[#183630]/8"
                >
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#FAF8F4] overflow-hidden">
                    <img
                      src={CATEGORY_IMAGES[cat.id] || cat.image}
                      alt={cat.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#E5C690]/40 text-[#183630] mb-3">
                        {cat.itemCount}
                      </span>
                      <h2 className="text-xl font-bold text-[#183630] mb-2">
                        {cat.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                        {cat.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E3DAC9] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#183630]">
                      <span>Browse Category</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-white border-y border-[#E3DAC9]">
          <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {highlights.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="bg-[#FAF8F4] rounded-xl border border-[#E3DAC9] p-5">
                    <Icon className="w-5 h-5 text-[#183630] mb-3" />
                    <h3 className="text-sm font-bold text-[#183630] mb-1">{item.title}</h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
