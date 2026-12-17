import React, { useState, useEffect } from 'react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { Mail, Phone, MapPin, Clock, Send, Printer, PackageCheck, RotateCcw, Building2, CheckCircle2 } from 'lucide-react'

export function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = 'Contact Us | FixPrinterGuide'
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name.trim() && formData.email.trim() && formData.message.trim()) {
      setSubmitted(true)
    }
  }

  const helpCards = [
    {
      icon: Printer,
      title: 'Product Questions',
      desc: 'Need help comparing printer models or checking specifications before ordering?'
    },
    {
      icon: PackageCheck,
      title: 'Order Inquiries',
      desc: 'Have questions about your placed order, summary, or delivery status?'
    },
    {
      icon: RotateCcw,
      title: 'Returns & Refunds',
      desc: 'Questions about eligibility or steps under our Return Policy?'
    },
    {
      icon: Building2,
      title: 'Business Orders',
      desc: 'Looking to order multiple units for an office or school? Reach out for details.'
    }
  ]

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="GET IN TOUCH"
          title="Contact FixPrinterGuide"
          description="Have questions about printer models, order status, or technical configuration? Send us a message and our team will respond promptly."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Contact Us' }
          ]}
          primaryImage="/images/inner/contact-support.jpg"
          primaryAlt="FixPrinterGuide customer support specialist"
        />

        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
            {/* Left Contact Info & Support Photo */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-[#E3DAC9] bg-white">
                <img
                  src="/images/inner/contact-support.jpg"
                  alt="FixPrinterGuide customer support specialist"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover object-top"
                />
              </div>

              <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E3DAC9] shadow-xs space-y-6">
                <h2 className="text-lg font-bold text-[#183630] border-b border-[#E3DAC9] pb-4">
                  Direct Contact Information
                </h2>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E5C690]/20 text-[#183630] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#183630] uppercase tracking-wider">Email Us</h3>
                    <a href="mailto:support@fixprinterguide.com" className="text-sm text-neutral-600 hover:text-[#183630] font-medium mt-0.5 block">
                      support@fixprinterguide.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E5C690]/20 text-[#183630] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#183630] uppercase tracking-wider">Call Us</h3>
                    <a href="tel:+18882242072" className="text-sm text-neutral-600 hover:text-[#183630] font-medium mt-0.5 block">
                      +1 (888) 224-2072
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E3DAC9]/15 text-[#183630] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#183630] uppercase tracking-wider">Business Address</h3>
                    <p className="text-sm text-neutral-600 font-medium mt-0.5">4132 Oakton St</p>
                    <p className="text-sm text-neutral-600 font-medium">Skokie, IL 60076</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E3DAC9]/25 text-[#183630] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#183630] uppercase tracking-wider">Business Hours</h3>
                    <p className="text-xs text-neutral-600 font-medium mt-0.5">Monday – Friday: 8:00 AM – 6:00 PM CST</p>
                    <p className="text-xs text-neutral-600 font-medium">Saturday: 9:00 AM – 2:00 PM CST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#E3DAC9] shadow-xs">
                <h2 className="text-xl font-bold text-[#183630] mb-2">
                  Send Us a Message
                </h2>
                <p className="text-sm text-neutral-500 font-normal mb-6">
                  Fill out the form below and a representative will get back to you within 24 hours.
                </p>

                {submitted ? (
                  <div className="bg-[#E5C690]/15 border border-[#183630] text-[#183630] p-8 rounded-2xl text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-[#183630] mx-auto" />
                    <h3 className="text-base font-bold text-[#183630]">Message Sent Successfully</h3>
                    <p className="text-sm text-neutral-600">
                      Thank you for reaching out to FixPrinterGuide. We will review your message and reply shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#183630] uppercase mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full bg-[#E3DAC9]/20 border border-[#E3DAC9] rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-[#E5C690] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#183630] uppercase mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full bg-[#E3DAC9]/20 border border-[#E3DAC9] rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-[#E5C690] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#183630] uppercase mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Inquiry regarding printer model or order..."
                        className="w-full bg-[#E3DAC9]/20 border border-[#E3DAC9] rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-[#E5C690] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#183630] uppercase mb-1.5">
                        Message *
                      </label>
                      <textarea
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Type your message or inquiry here..."
                        className="w-full bg-[#E3DAC9]/20 border border-[#E3DAC9] rounded-xl p-4 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-[#E5C690] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#E5C690] hover:bg-[#183630] text-[#183630] hover:text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Submit Message</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Help Topics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {helpCards.map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.title}
                  className="bg-white border border-[#E3DAC9] rounded-2xl p-6"
                >
                  <Icon className="w-5 h-5 text-[#183630] mb-3" />
                  <h3 className="text-sm font-bold text-[#183630] mb-1.5">{card.title}</h3>
                  <p className="text-xs text-neutral-600 font-normal leading-relaxed">{card.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
