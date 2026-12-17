import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { ScrollToTop } from './components/common/ScrollToTop'
import { CookieConsent } from './components/common/CookieConsent'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { Shop } from './pages/Shop'
import { CategoriesPage } from './pages/CategoriesPage'
import { CategoryDetail } from './pages/CategoryDetail'
import { AboutUs } from './pages/AboutUs'
import { ContactUs } from './pages/ContactUs'
import { SearchResults } from './pages/SearchResults'
import { ProductDetails } from './pages/ProductDetails'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { Checkout } from './pages/Checkout'
import { OrderSuccess } from './pages/OrderSuccess'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { TermsConditions } from './pages/TermsConditions'
import { CookiePolicy } from './pages/CookiePolicy'
import { ReturnPolicy } from './pages/ReturnPolicy'
import { BuyersGuide } from './pages/BuyersGuide'
import { Blog } from './pages/Blog'
import { BlogDetail } from './pages/BlogDetail'
import { Wishlist } from './pages/Wishlist'
import { Account } from './pages/Account'

function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col justify-between font-['Manrope',sans-serif]">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center pt-36 pb-16">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#183630] border-b-2 border-[#E5C690] pb-1 mb-3">
          Error 404
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183630] mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-neutral-700 max-w-md mb-6 leading-relaxed">
          The page you are looking for does not exist, has been moved, or is no longer available.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Back to Home
          </a>
          <a
            href="/shop"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white border border-[#E3DAC9] hover:border-[#183630] text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Shop Products
          </a>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:categoryId" element={<CategoryDetail />} />
          <Route path="/category/:categoryId" element={<CategoryDetail />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Checkout />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsConditions />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/buyers-guide" element={<BuyersGuide />} />
          {/* 404 Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CookieConsent />
      </Router>
    </CartProvider>
  )
}
