import React, { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldCheck, Truck, CreditCard, ArrowRight, AlertCircle, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react'
import { placeOrder } from '../services/apiService'
import { getStoredUser } from '../utils/authStorage'
import { useNoIndex } from '../hooks/useNoIndex'

export function Checkout() {
  useNoIndex()
  const {
    cartItems,
    subtotal,
    shipping,
    orderTotal,
    amountForFreeShipping,
    clearCart,
    updateQuantity,
    removeFromCart
  } = useCart()
  const navigate = useNavigate()

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    country: 'United States',
    state: '',
    city: '',
    zip: '',
    address: '',
    apartment: '',
    notes: ''
  })

  const [shipToDifferentAddress, setShipToDifferentAddress] = useState(false)
  const [shippingData, setShippingData] = useState({
    address: '',
    apartment: '',
    city: '',
    state: '',
    zip: ''
  })

  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')

  // Pre-fill logged-in user details if available
  useEffect(() => {
    try {
      const user = getStoredUser()
      if (user) {
        setFormData(prev => ({
          ...prev,
          firstName: user.firstName || prev.firstName,
          lastName: user.lastName || prev.lastName,
          email: user.email || prev.email,
          phone: user.phone && user.phone !== 'N/A' ? user.phone : prev.phone
        }))
      }
    } catch (e) {
      console.warn('Logged in user pre-fill check exception:', e)
    }
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleShippingChange = (e) => {
    setShippingData({ ...shippingData, [e.target.name]: e.target.value })
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    if (isProcessing) return
    setError('')

    const { firstName, lastName, email, phone, state, city, zip, address } = formData

    // Basic required field check
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !state.trim() || !city.trim() || !zip.trim() || !address.trim()) {
      setError('Please fill in all required fields marked with (*).')
      return
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    // US ZIP format check
    const zipRegex = /^\d{5}(-\d{4})?$/
    if (!zipRegex.test(zip.trim())) {
      setError('Please enter a valid 5-digit U.S. ZIP code (e.g. 60076).')
      return
    }

    if (shipToDifferentAddress) {
      if (!shippingData.address.trim() || !shippingData.city.trim() || !shippingData.state.trim() || !shippingData.zip.trim()) {
        setError('Please complete all required shipping address fields.')
        return
      }
      if (!zipRegex.test(shippingData.zip.trim())) {
        setError('Please enter a valid 5-digit U.S. shipping ZIP code.')
        return
      }
    }

    if (cartItems.length === 0) {
      setError('Your shopping cart is empty.')
      return
    }

    const resolvedShippingAddress = shipToDifferentAddress
      ? {
          street: shippingData.address,
          apartment: shippingData.apartment,
          city: shippingData.city,
          state: shippingData.state,
          zip: shippingData.zip
        }
      : {
          street: formData.address,
          apartment: formData.apartment,
          city: formData.city,
          state: formData.state,
          zip: formData.zip
        }

    setIsProcessing(true)

    {
      // Cash on Delivery (COD) Flow
      try {
        const response = await fetch('/api/orders/create', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            paymentMethod: 'cod',
            items: cartItems.map(item => ({ productId: item.id, quantity: item.quantity })),
            customer: {
              firstName: formData.firstName,
              lastName: formData.lastName,
              email: formData.email,
              phone: formData.phone,
            },
            billingAddress: {
              street: formData.address,
              city: formData.city,
              state: formData.state,
              zip: formData.zip,
            },
            shippingAddress: resolvedShippingAddress,
            notes: formData.notes || ''
          }),
        })

        const orderResult = await response.json()

        if (!response.ok || !orderResult.success) {
          const errorMsg = orderResult.error || 'Failed to place order. Please try again.'
          setError(errorMsg)
          setIsProcessing(false)
          return
        }

        const orderId = orderResult.orderId
        const newOrder = orderResult.order || {
          orderId,
          createdAt: new Date().toISOString(),
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
          items: [...cartItems],
          subtotal,
          shipping,
          tax: 0,
          total: orderResult.total || orderTotal,
          paymentMethod: 'Cash on Delivery (COD)',
          paymentStatus: 'Cash on Delivery — Payment Pending',
          status: 'Order Confirmed',
          billing: { ...formData }
        }

        try {
          const existingOrders = JSON.parse(localStorage.getItem('nova_ink_orders') || '[]')
          const updatedOrders = [newOrder, ...existingOrders]
          localStorage.setItem('nova_ink_orders', JSON.stringify(updatedOrders))
          localStorage.setItem('nova_ink_latest_order', JSON.stringify(newOrder))

          await placeOrder(newOrder)
        } catch (err) {
          console.error('Failed to process order integrations:', err)
        }

        clearCart()
        navigate(`/order-success?orderId=${orderId}`)

      } catch (err) {
        console.error('POD order processing exception:', err)
        setError(err.message || 'An unexpected error occurred while placing your order. Please try again.')
        setIsProcessing(false)
        return
      }
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] font-['Manrope',sans-serif] flex flex-col justify-between">
        <Navbar />
        <main className="pt-32 sm:pt-36 lg:pt-40 pb-16 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto w-full text-center flex-1 flex flex-col justify-center">
          <div className="bg-white border border-[#E3DAC9] rounded-2xl p-10 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#E3DAC9]/40 border border-[#E5C690] text-[#183630] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#183630] mb-2">Your Cart Is Empty</h1>
            <p className="text-sm text-neutral-600 mb-6">Add printers or printing supplies to proceed to checkout.</p>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg transition-colors"
            >
              Browse Shop
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] font-['Manrope',sans-serif] flex flex-col justify-between">
      <Navbar />

      <main className="pt-32 sm:pt-36 lg:pt-40 pb-16 max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 w-full flex-1">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#183630] tracking-tight">
            Order Checkout
          </h1>
          <p className="text-sm text-neutral-700 mt-1">
            Review your items, enter your billing and shipping details, and confirm your Cash on Delivery order.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Billing & Shipping Information */}
          <div className="lg:col-span-7 bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-xl shadow-[#183630]/8 space-y-6">
            <h2 className="text-lg font-black text-[#183630] uppercase tracking-tight border-b border-[#E3DAC9] pb-3 flex items-center gap-2">
              <span>Billing & Shipping Information</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john.doe@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                Company Name <span className="text-neutral-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Acme Corp"
                className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                Street Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main Street"
                className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="New York"
                  className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                  State / Region <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="NY"
                  className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                  ZIP Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  placeholder="10001"
                  className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="inline-flex items-center gap-2.5 text-xs font-bold text-[#183630] cursor-pointer">
                <input
                  type="checkbox"
                  checked={shipToDifferentAddress}
                  onChange={(e) => setShipToDifferentAddress(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#183630]"
                />
                <span>Ship to a different address</span>
              </label>
            </div>

            {shipToDifferentAddress && (
              <div className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E3DAC9] space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#183630]">
                  Shipping Address
                </h3>
                <div>
                  <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                    Shipping Street Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={shippingData.address}
                    onChange={handleShippingChange}
                    placeholder="456 Oak Avenue"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                      City <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={shippingData.city}
                      onChange={handleShippingChange}
                      placeholder="Chicago"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                      State <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={shippingData.state}
                      onChange={handleShippingChange}
                      placeholder="IL"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                      ZIP Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="zip"
                      value={shippingData.zip}
                      onChange={handleShippingChange}
                      placeholder="60076"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-extrabold uppercase text-neutral-800 tracking-wider mb-1.5">
                Order Notes <span className="text-neutral-500 font-normal">(Optional)</span>
              </label>
              <textarea
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Special delivery instructions or gate code..."
                className="w-full px-4 py-3 rounded-xl border border-[#E3DAC9] text-xs text-[#183630] font-medium focus:outline-none focus:border-[#E5C690] focus:ring-1 focus:ring-[#E5C690]"
              />
            </div>
          </div>

          {/* Right Column: Order Summary & Payment Selection */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-xl shadow-[#183630]/8 space-y-6">
              <h2 className="text-lg font-black text-[#183630] uppercase tracking-tight border-b border-[#E3DAC9] pb-3">
                Order Summary ({cartItems.length} items)
              </h2>

              {/* Items breakdown with quantity controls */}
              <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 p-3 bg-[#E3DAC9]/20 rounded-2xl border border-[#E3DAC9]">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-white rounded-xl p-1 border border-[#E3DAC9] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-[#183630] truncate">{item.name}</h4>
                      <p className="text-[11px] text-neutral-500 font-medium">${item.price.toFixed(2)} each</p>
                      <div className="inline-flex items-center gap-1.5 mt-1.5 bg-white border border-[#E3DAC9] rounded-lg px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="p-0.5 text-[#183630] hover:text-[#183630] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-[11px] font-bold text-[#183630] px-1">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="p-0.5 text-[#183630] hover:text-[#183630] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right shrink-0 space-y-1">
                      <span className="text-xs font-extrabold text-[#183630] block">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-neutral-400 hover:text-red-500 cursor-pointer inline-flex items-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2.5 pt-4 border-t border-[#E3DAC9] text-xs">
                {amountForFreeShipping > 0 && (
                  <p className="text-[11px] text-[#183630] bg-[#FAF8F4] border border-[#E5C690]/70 rounded-lg px-3 py-2 font-medium">
                    Add <span className="font-bold">${amountForFreeShipping.toFixed(2)}</span> more to qualify for Free Shipping ($99+ orders). Orders under $99 ship for $2.00.
                  </p>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal:</span>
                  <span className="font-extrabold text-[#183630]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping:</span>
                  <span className="font-extrabold text-[#183630]">
                    {shipping === 0 ? 'Free Shipping' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Sales Tax:</span>
                  <span className="font-extrabold text-[#183630]">$0.00</span>
                </div>
                <div className="flex justify-between text-[#183630] text-base font-black pt-3 border-t border-[#E3DAC9]">
                  <span>Grand Total:</span>
                  <span className="text-[#183630]">${orderTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="pt-4 border-t border-[#E3DAC9] space-y-2.5">
                <label className="block text-xs font-extrabold uppercase text-[#183630] tracking-wider">
                  Payment Method
                </label>

                {/* 1. Cash on Delivery (COD) - Active & Selectable */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    paymentMethod === 'cod' ? 'bg-[#E3DAC9]/20 border-[#E5C690]' : 'bg-[#E3DAC9]/20 border-[#E3DAC9] hover:border-[#E3DAC9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="w-4 h-4 text-[#183630] accent-[#183630] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-[#183630] uppercase">Cash on Delivery (COD)</p>
                        <p className="text-[11px] text-neutral-600 font-medium">Pay when your order is delivered.</p>
                      </div>
                    </div>
                    <Truck className="w-5 h-5 text-[#183630] shrink-0" />
                  </div>
                </div>

                {/* 2. Credit / Debit Card - Disabled / Currently Unavailable */}
                <div
                  aria-disabled="true"
                  className="p-4 rounded-2xl border border-[#E3DAC9] bg-[#E3DAC9]/20 opacity-70 cursor-not-allowed select-none"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="radio"
                        name="paymentMethod"
                        disabled
                        checked={false}
                        aria-label="Credit / Debit Card (Currently Unavailable)"
                        className="w-4 h-4 text-[#E3DAC9] border-[#E3DAC9] cursor-not-allowed shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-bold text-neutral-500 uppercase">Credit / Debit Card</p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E3DAC9]/50 text-neutral-600">
                            Currently Unavailable
                          </span>
                        </div>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-neutral-400 shrink-0" />
                  </div>
                </div>

                {/* 3. PayPal - Disabled / Currently Unavailable */}
                <div
                  aria-disabled="true"
                  className="p-4 rounded-2xl border border-[#E3DAC9] bg-[#E3DAC9]/20 opacity-70 cursor-not-allowed select-none"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="radio"
                        name="paymentMethod"
                        disabled
                        checked={false}
                        aria-label="PayPal (Currently Unavailable)"
                        className="w-4 h-4 text-[#E3DAC9] border-[#E3DAC9] cursor-not-allowed shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-bold text-neutral-500 uppercase">PayPal</p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E3DAC9]/50 text-neutral-600">
                            Currently Unavailable
                          </span>
                        </div>
                      </div>
                    </div>
                    <svg
                      className="w-5 h-5 shrink-0 opacity-70"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"
                        fill="#003087"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Submit Order Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#183630] hover:bg-[#183630] disabled:bg-neutral-400 disabled:cursor-not-allowed text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-[#183630]/25 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing Order...</span>
                  </>
                ) : (
                  <>
                    <span>Place Order (COD)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500 font-semibold pt-1">
                <ShieldCheck className="w-4 h-4 text-[#183630]" />
                <span>Transparent Pricing &amp; Cash on Delivery Checkout</span>
              </div>

            </div>
          </div>

        </form>

      </main>

      <Footer />
    </div>
  )
}

