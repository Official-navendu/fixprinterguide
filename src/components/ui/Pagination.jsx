import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  // Generate page numbers
  const pages = []
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i)
  }

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePageClick = (page) => {
    if (page !== currentPage) {
      onPageChange(page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="flex items-center justify-center gap-2 pt-8 pb-4">
      {/* Previous Button */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className={`inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-200 ${
          currentPage === 1
            ? 'bg-[#E3DAC9]/30 text-neutral-400 cursor-not-allowed border border-[#E3DAC9]/50'
            : 'bg-white text-[#183630] hover:bg-[#E5C690] hover:text-[#183630] hover:border-[#E5C690] border border-[#E3DAC9] shadow-xs cursor-pointer'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Previous</span>
      </button>

      {/* Numbered Page Buttons */}
      <div className="flex items-center gap-1.5 px-2">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => handlePageClick(page)}
            className={`w-9 h-9 rounded-xl text-xs font-black transition-all duration-200 cursor-pointer ${
              currentPage === page
                ? 'bg-[#183630] text-white shadow-md shadow-[#183630]/25 border-2 border-[#E5C690]'
                : 'bg-white text-[#183630] hover:bg-[#E3DAC9]/45 hover:border-[#E5C690] border border-[#E3DAC9] shadow-xs'
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={`inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-200 ${
          currentPage === totalPages
            ? 'bg-[#E3DAC9]/30 text-neutral-400 cursor-not-allowed border border-[#E3DAC9]/50'
            : 'bg-white text-[#183630] hover:bg-[#E5C690] hover:text-[#183630] hover:border-[#E5C690] border border-[#E3DAC9] shadow-xs cursor-pointer'
        }`}
      >
        <span>Next</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}
