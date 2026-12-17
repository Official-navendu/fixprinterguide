import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, Minus, ArrowRight } from 'lucide-react'

export const ecommerceFaqs = [
  {
    question: 'How do I choose between an inkjet, Smart Tank, and laser printer?',
    answer:
      'Inkjet and Smart Tank printers are well-suited for color documents, schoolwork, and photo printing, while monochrome laser printers are built for fast, high-volume black-and-white text printing. You can compare models on our Shop page or read our Buyer’s Guide.'
  },
  {
    question: 'Are the printers and supplies sold at FixPrinterGuide genuine?',
    answer:
      'Yes. We carry genuine printers and supplies with product specifications, included ink or toner details, and manufacturer warranty information listed on each product page.'
  },
  {
    question: 'How long does shipping take within the United States?',
    answer:
      'Most orders are processed promptly and shipped across the United States. Delivery times vary based on your location and product availability.'
  },
  {
    question: 'Where can I check my order summary after placing an order?',
    answer:
      'Immediately after completing checkout, your order confirmation page displays your order number, itemized product list, shipping address, and total. You can also contact our support team if you need a copy.'
  },
  {
    question: 'What is your return policy for printers and supplies?',
    answer:
      'Eligible products can be returned according to our Return Policy terms. Please review the Return Policy page or reach out via Contact Us if you have questions about an order.'
  },
  {
    question: 'How can I reach customer support for help with an order or product?',
    answer:
      'You can reach our support team by email at support@fixprinterguide.com, by phone at +1 (888) 224-2072, or through our Contact Us page.'
  }
]

export function EcommerceFAQSection() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      className="home-faq-accordion py-16 lg:py-20 bg-[#FAF8F4] border-b border-[#E3DAC9]"
    >
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT SIDE = IMAGE */}
          <div className="lg:col-span-5">
            <div className="relative p-2.5">
              <div
                className="hidden sm:block absolute -top-1 -left-1 w-3/4 h-3/4 rounded-tl-[40px] rounded-br-[40px] bg-[#E3DAC9]/55 border border-[#E5C690] pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative rounded-tl-[36px] rounded-br-[36px] rounded-tr-lg rounded-bl-lg overflow-hidden border border-[#E3DAC9] bg-white shadow-md shadow-[#183630]/8">
                <img
                  src="/images/home/faq-customer.jpg"
                  alt="American customer reviewing documents next to a wireless printer in a modern home office"
                  loading="lazy"
                  width="520"
                  height="650"
                  className="w-full aspect-[4/5] object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE = FAQ ACCORDION */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#183630] border-b-2 border-[#E5C690] pb-1 inline-block">
                NEED HELP?
              </span>
              <h2
                id="home-faq-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#183630] tracking-tight"
              >
                Frequently Asked Questions
              </h2>
            </div>

            <div className="bg-white rounded-xl border border-[#E3DAC9] divide-y divide-[#E3DAC9] overflow-hidden">
              {ecommerceFaqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group bg-white open:bg-[#183630] transition-colors duration-200"
                >
                  <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4.5 cursor-pointer font-bold text-sm sm:text-base text-[#183630] group-open:text-white select-none hover:bg-[#E3DAC9]/20 group-open:hover:bg-[#183630] transition-colors">
                    <span>{faq.question}</span>
                    <span className="w-7 h-7 rounded-md bg-[#E3DAC9]/55 text-[#183630] group-open:bg-[#E5C690] group-open:text-[#183630] flex items-center justify-center shrink-0 transition-colors">
                      <Plus className="w-4 h-4 group-open:hidden" aria-hidden="true" />
                      <Minus className="w-4 h-4 hidden group-open:block" aria-hidden="true" />
                    </span>
                  </summary>
                  <div className="px-5 sm:px-6 pb-5 text-sm text-neutral-700 group-open:text-white/90 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>

            <div>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#183630] underline decoration-[#E5C690] decoration-2 underline-offset-4 hover:text-[#183630]/80"
              >
                <span>Still have questions? Contact Support</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
