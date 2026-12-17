import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { blogsData } from '../data/blogs'
import { Calendar, Clock, User, ArrowLeft, ArrowRight, List, Copy, Check, ShoppingBag } from 'lucide-react'

export function BlogDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const blog = blogsData.find((b) => b.slug === slug)
  const relatedBlogs = blogsData.filter((b) => b.slug !== slug)
  const currentUrl = typeof window !== 'undefined' ? window.location.href : ''

  useEffect(() => {
    if (blog) {
      const baseTitle = blog.metaTitle || blog.title
      document.title = baseTitle.includes('FixPrinterGuide')
        ? baseTitle
        : `${baseTitle} | FixPrinterGuide`
      let metaDesc = document.querySelector('meta[name="description"]')
      if (!metaDesc) {
        metaDesc = document.createElement('meta')
        metaDesc.name = 'description'
        document.head.appendChild(metaDesc)
      }
      metaDesc.setAttribute('content', blog.metaDescription || blog.excerpt)
    }
  }, [blog])

  const handleCopyLink = () => {
    if (navigator.clipboard && currentUrl) {
      navigator.clipboard.writeText(currentUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#E3DAC9]/20 flex flex-col justify-between font-['Manrope',sans-serif]">
        <Navbar />
        <main className="pt-32 pb-20 px-4 text-center flex-1 flex flex-col items-center justify-center">
          <h1 className="text-2xl font-extrabold text-[#183630] mb-3">Article Not Found</h1>
          <Link
            to="/blog"
            className="px-6 py-3 rounded-xl bg-[#183630] text-white text-xs font-semibold uppercase tracking-wider"
          >
            Back to All Guides
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#E3DAC9]/20 text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183630] hover:text-[#183630] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Guides</span>
            </button>
          </div>

          <article className="bg-white rounded-3xl border border-[#E3DAC9] p-6 sm:p-10 shadow-xs mb-12">
            {/* Header Meta */}
            <div className="space-y-4 mb-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-neutral-500">
                <span className="px-3 py-1 rounded-full bg-[#E5C690]/25 text-[#183630] font-bold uppercase tracking-wider text-[11px]">
                  {blog.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#183630]" />
                  {blog.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#183630]" />
                  {blog.readTime}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#183630] tracking-tight leading-tight">
                {blog.title}
              </h1>

              <p className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed">
                {blog.subtitle}
              </p>

              <div className="flex items-center justify-between gap-4 pt-2 text-xs text-neutral-500">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <User className="w-3.5 h-3.5 text-[#183630]" />
                  {blog.author}
                </span>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E3DAC9]/35 hover:bg-[#183630] text-[#183630] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Link'}</span>
                </button>
              </div>
            </div>

            {/* Featured Image */}
            <div className="aspect-video rounded-2xl overflow-hidden bg-[#E3DAC9]/35 mb-8 border border-[#E3DAC9]">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Table of Contents */}
            {blog.toc && blog.toc.length > 0 && (
              <div className="mb-8 bg-[#E3DAC9]/20 border border-[#E3DAC9] rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-[#183630] mb-3">
                  <List className="w-4 h-4 text-[#183630]" />
                  <span>In This Guide</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm font-semibold text-neutral-600">
                  {blog.toc.map((item, idx) => (
                    <li key={idx}>
                      <a
                        href={`#${item.id}`}
                        className="hover:text-[#183630] transition-colors flex items-start gap-2"
                      >
                        <span className="text-[#183630]">&bull;</span>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Article HTML Body */}
            <div
              className="prose prose-slate max-w-none text-neutral-700 leading-relaxed text-sm sm:text-base font-normal
                [&>h2]:text-xl [&>h2]:sm:text-2xl [&>h2]:font-extrabold [&>h2]:text-[#183630] [&>h2]:mt-8 [&>h2]:mb-3 [&>h2]:tracking-tight
                [&>h3]:text-base [&>h3]:sm:text-lg [&>h3]:font-bold [&>h3]:text-[#183630] [&>h3]:mt-6 [&>h3]:mb-2
                [&>p]:mb-4 [&>p]:leading-relaxed
                [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-6 [&>ul]:space-y-2
                [&_a]:text-[#183630] [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-[#183630]"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* Store CTA Box */}
            <div className="mt-10 p-6 rounded-2xl bg-[#183630] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold">Ready to Compare Printer Models?</h2>
                <p className="text-xs sm:text-sm text-[#E3DAC9] mt-0.5">
                  Browse home, office, and laser printers in our store.
                </p>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E5C690] hover:bg-white text-[#183630] text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Printers</span>
              </Link>
            </div>
          </article>

          {/* Related Articles */}
          {relatedBlogs.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#183630] tracking-tight">
                  Related Guides
                </h2>
                <Link
                  to="/blog"
                  className="text-xs font-semibold text-[#183630] hover:text-[#183630] inline-flex items-center gap-1"
                >
                  <span>All Guides</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedBlogs.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/blog/${rel.slug}`}
                    className="group bg-white border border-[#E3DAC9] hover:border-[#E5C690] rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition-all"
                  >
                    <div className="relative aspect-video overflow-hidden bg-[#E3DAC9]/35">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-[#183630] text-white px-2.5 py-0.5 rounded-full">
                        {rel.category}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-[#183630] group-hover:text-[#183630] leading-snug mb-2 line-clamp-2">
                          {rel.title}
                        </h3>
                        <p className="text-xs text-neutral-500 line-clamp-2 mb-4">
                          {rel.excerpt}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#183630] inline-flex items-center gap-1">
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
