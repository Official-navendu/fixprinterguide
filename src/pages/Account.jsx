import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { getStoredUser, clearStoredUser } from '../utils/authStorage'
import { User, Package, MapPin, LogOut, ShoppingBag } from 'lucide-react'
import { useNoIndex } from '../hooks/useNoIndex'

export function Account() {
  useNoIndex()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const user = getStoredUser()

  const [orders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nova_ink_orders') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    document.title = 'My Account | FixPrinterGuide'
  }, [])

  const handleLogout = () => {
    clearStoredUser()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          compact
          eyebrow="CUSTOMER ACCOUNT"
          title="Account Dashboard"
          description="Manage your profile details, saved addresses, and order history."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'My Account' }
          ]}
        />

        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 pt-8">
          {!user ? (
            <div className="bg-white rounded-xl border border-[#E3DAC9] p-10 text-center max-w-md mx-auto">
              <User className="w-10 h-10 text-[#183630] mx-auto mb-3" />
              <h2 className="text-xl font-bold text-[#183630] mb-2">Sign in to Your Account</h2>
              <p className="text-sm text-neutral-600 mb-6">
                Access your profile details, saved addresses, and order history.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/login"
                  className="px-6 py-3 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-3 rounded-lg border border-[#E3DAC9] hover:border-[#183630] text-[#183630] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Create Account
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Sidebar */}
              <aside className="lg:col-span-3 bg-white rounded-xl border border-[#E3DAC9] p-4 space-y-1">
                <button
                  type="button"
                  onClick={() => { setActiveTab('profile'); setSelectedOrder(null) }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    activeTab === 'profile' ? 'bg-[#183630] text-white' : 'text-[#183630] hover:bg-[#E3DAC9]/35'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Profile Details</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('orders'); setSelectedOrder(null) }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    activeTab === 'orders' ? 'bg-[#183630] text-white' : 'text-[#183630] hover:bg-[#E3DAC9]/35'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span>Order History ({orders.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('addresses'); setSelectedOrder(null) }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    activeTab === 'addresses' ? 'bg-[#183630] text-white' : 'text-[#183630] hover:bg-[#E3DAC9]/35'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Saved Addresses</span>
                </button>
                <div className="pt-2 mt-2 border-t border-[#E3DAC9]">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </aside>

              {/* Main Panel */}
              <div className="lg:col-span-9 bg-white rounded-xl border border-[#E3DAC9] p-6 sm:p-8">
                {activeTab === 'profile' && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-[#183630]">Profile Details</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-4 rounded-lg bg-[#FAF8F4] border border-[#E3DAC9]">
                        <span className="text-[11px] font-bold uppercase text-neutral-500 block">Name</span>
                        <span className="text-sm font-bold text-[#183630]">
                          {user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Customer'}
                        </span>
                      </div>
                      <div className="p-4 rounded-lg bg-[#FAF8F4] border border-[#E3DAC9]">
                        <span className="text-[11px] font-bold uppercase text-neutral-500 block">Email</span>
                        <span className="text-sm font-bold text-[#183630]">{user.email}</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div className="space-y-5">
                    <h2 className="text-xl font-bold text-[#183630]">Order History</h2>
                    {orders.length > 0 ? (
                      selectedOrder ? (
                        <div className="space-y-4">
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(null)}
                            className="text-xs font-semibold text-[#183630] underline decoration-[#E5C690] decoration-2 underline-offset-4 cursor-pointer"
                          >
                            &larr; Back to Order History
                          </button>
                          <div className="p-5 rounded-xl bg-[#FAF8F4] border border-[#E3DAC9] space-y-3">
                            <div className="flex flex-wrap justify-between gap-2 text-xs">
                              <span className="font-bold text-[#183630]">Order #{selectedOrder.orderId}</span>
                              <span className="text-neutral-500">{selectedOrder.date}</span>
                            </div>
                            <div className="divide-y divide-[#E3DAC9]">
                              {(selectedOrder.items || []).map((item) => (
                                <div key={item.id} className="py-2.5 flex justify-between text-xs">
                                  <span className="font-semibold text-[#183630]">
                                    {item.name} &times; {item.quantity}
                                  </span>
                                  <span className="font-bold text-[#183630]">
                                    ${(item.price * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <div className="pt-2 border-t border-[#E3DAC9] flex justify-between text-sm font-extrabold text-[#183630]">
                              <span>Total</span>
                              <span>${Number(selectedOrder.total || selectedOrder.subtotal || 0).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="divide-y divide-[#E3DAC9]">
                          {orders.map((order) => (
                            <div key={order.orderId} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div>
                                <p className="text-sm font-bold text-[#183630]">Order #{order.orderId}</p>
                                <p className="text-xs text-neutral-500">{order.date} &bull; {order.status || 'Confirmed'}</p>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="text-sm font-extrabold text-[#183630]">
                                  ${Number(order.total || order.subtotal || 0).toFixed(2)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setSelectedOrder(order)}
                                  className="px-3.5 py-1.5 rounded-lg border border-[#E3DAC9] hover:border-[#183630] text-xs font-semibold text-[#183630] cursor-pointer"
                                >
                                  View Details
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    ) : (
                      <div className="text-center py-8">
                        <ShoppingBag className="w-8 h-8 text-[#183630]/50 mx-auto mb-2" />
                        <p className="text-sm text-neutral-600 mb-4">You haven&apos;t placed any orders yet.</p>
                        <Link
                          to="/shop"
                          className="inline-block px-5 py-2.5 rounded-lg bg-[#183630] text-white text-xs font-semibold uppercase tracking-wider"
                        >
                          Start Shopping
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'addresses' && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-[#183630]">Saved Addresses</h2>
                    {orders[0]?.billing ? (
                      <div className="p-4 rounded-lg bg-[#FAF8F4] border border-[#E3DAC9] text-sm text-neutral-700 space-y-1 max-w-md">
                        <p className="font-bold text-[#183630]">
                          {orders[0].billing.firstName} {orders[0].billing.lastName}
                        </p>
                        <p>{orders[0].billing.address}</p>
                        <p>{orders[0].billing.city}, {orders[0].billing.state} {orders[0].billing.zip}</p>
                      </div>
                    ) : (
                      <p className="text-sm text-neutral-600">
                        Your shipping address will be saved here after your first order.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
