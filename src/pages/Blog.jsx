import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { blogsData } from '../data/blogs'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

export function Blog() {
  useEffect(() => {
    document.title = 'Blog & Printing Guides | FixPrinterGuide'
  }, [])

  const [featuredPost, ...otherPosts] = blogsData

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="RESOURCES & GUIDES"
          title="Printer Buying Guides & Insights"
          description="Explore practical articles comparing print technologies, everyday workflows, and ways to choose the right hardware for your space."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Guides' }
          ]}
        />

        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 pt-10 space-y-10">
          {/* Featured Article Spotlight */}
          {featuredPost && (
            <article className="bg-white border border-[#E3DAC9] hover:border-[#E5C690] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs hover:shadow-xl transition-all duration-300 group">
              <Link to={`/blog/${featuredPost.slug}`} className="lg:col-span-6 relative aspect-video lg:aspect-auto overflow-hidden bg-[#E3DAC9]/35">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E5C690] text-[#183630]">
                  Featured Guide
                </span>
              </Link>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-neutral-400">
                    <span className="text-[#183630] font-bold uppercase tracking-wider">{featuredPost.category}</span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#183630]" />
                      {featuredPost.date}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#183630]" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <Link to={`/blog/${featuredPost.slug}`}>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#183630] group-hover:text-[#183630] transition-colors leading-tight">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className="text-sm text-neutral-600 font-normal leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E3DAC9]">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Read Featured Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Remaining Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {otherPosts.map((post, idx) => (
              <article
                key={post.id}
                className="bg-white border border-[#E3DAC9] hover:border-[#E5C690] rounded-3xl overflow-hidden flex flex-col hover:shadow-xl hover:shadow-[#183630]/8 transition-all duration-300 group"
              >
                <Link to={`/blog/${post.slug}`} className="relative aspect-video overflow-hidden block bg-[#E3DAC9]/35">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                      idx % 2 === 0 ? 'bg-[#183630] text-white' : 'bg-[#E5C690] text-[#183630]'
                    }`}
                  >
                    {post.category}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-semibold text-neutral-400 mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#183630]" />
                        {post.date}
                      </span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#183630]" />
                        {post.readTime}
                      </span>
                    </div>

                    <Link to={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-bold text-[#183630] group-hover:text-[#183630] transition-colors leading-snug mb-2">
                        {post.title}
                      </h2>
                    </Link>

                    <p className="text-sm text-neutral-600 font-normal leading-relaxed mb-5 line-clamp-3">
                      {post.excerpt || post.subtitle}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#183630] group-hover:text-[#183630] pt-3 border-t border-[#E3DAC9]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
