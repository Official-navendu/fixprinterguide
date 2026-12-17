import React, { useRef, useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { testimonialsData } from '../../data/testimonials'

export function CustomerReviewsSection() {
  const swiperRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handlePrev = () => {
    swiperRef.current?.slidePrev()
  }

  const handleNext = () => {
    swiperRef.current?.slideNext()
  }

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="py-16 lg:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#183630] border-b-2 border-[#E5C690] pb-1 inline-block mb-2">
              Customer Testimonials
            </span>
            <h2
              id="customer-reviews-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#183630] tracking-tight"
            >
              What Our Customers Say
            </h2>
            <p className="text-sm text-neutral-600 mt-1.5">
              Real experiences from customers who trust FixPrinterGuide.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer review"
              className="w-10 h-10 rounded-lg bg-white border border-[#E3DAC9] hover:bg-[#183630] hover:border-[#183630] text-[#183630] hover:text-[#E5C690] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer review"
              className="w-10 h-10 rounded-lg bg-white border border-[#E3DAC9] hover:bg-[#183630] hover:border-[#183630] text-[#183630] hover:text-[#E5C690] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay, Keyboard]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex)
            }}
            loop={true}
            spaceBetween={24}
            slidesPerView={1}
            speed={450}
            grabCursor={true}
            keyboard={{ enabled: true }}
            autoplay={{
              delay: 5500,
              disableOnInteraction: true,
              pauseOnMouseEnter: true
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 }
            }}
            style={{ paddingBottom: '44px', paddingTop: '8px' }}
          >
            {testimonialsData.map((review) => (
              <SwiperSlide key={review.id} style={{ height: 'auto', display: 'flex' }}>
                <article className="w-full min-h-[240px] bg-[#FAF8F4] hover:bg-white rounded-xl p-6 sm:p-7 border border-[#E3DAC9] hover:border-[#E5C690] hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#183630]/12 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    {typeof review.rating === 'number' && (
                      <div
                        className="flex items-center gap-1 mb-4"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-[#E5C690] text-[#E5C690]"
                          />
                        ))}
                      </div>
                    )}

                    <p className="text-sm text-neutral-800 leading-relaxed mb-6">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E3DAC9]">
                    <p className="text-sm font-bold text-[#183630]">
                      {review.author}
                    </p>
                    <p className="text-xs font-medium text-neutral-600">
                      {review.role}, {review.company}
                    </p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <span className="sr-only" aria-live="polite">
            Showing review slide {activeIndex + 1} of {testimonialsData.length}
          </span>
        </div>
      </div>
    </section>
  )
}
