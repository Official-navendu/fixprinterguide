import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { CheckCircle2, Truck, ShoppingBag, ArrowRight, FileText } from 'lucide-react'
import { useNoIndex } from '../hooks/useNoIndex'

export function OrderSuccess() {
  useNoIndex()
  const [searchParams] = useSearchParams()
  const orderIdParam = searchParams.get('orderId')
  const [order, setOrder] = useState(null)

  useEffect(() => {
    document.title = 'Order Confirmed | FixPrinterGuide'
    try {
      const latest = JSON.parse(localStorage.getItem('nova_ink_latest_order') || 'null')
      if (latest && (!orderIdParam || latest.orderId === orderIdParam)) {
        setOrder(latest)
      } else {
        const allOrders = JSON.parse(localStorage.getItem('nova_ink_orders') || '[]')
        const found = allOrders.find((o) => o.orderId === orderIdParam) || allOrders[0]
        setOrder(found || null)
      }
    } catch (e) {
      console.error('Failed to read latest order:', e)
    }
  }, [orderIdParam])

  return (
    <div className="min-h-screen bg-[#FAF8F4] font-['Manrope',sans-serif] flex flex-col justify-between">
      <Navbar />

      <div className="pt-32 sm:pt-36 lg:pt-40 flex-1 flex flex-col">
        <InternalHero
          compact
          eyebrow="ORDER CONFIRMED"
          title="Thank You for Your Order"
          description="Your order has been successfully placed under Cash on Delivery (COD)."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Order Confirmed' }
          ]}
        />

      <main className="py-10 max-w-4xl mx-auto px-4 sm:px-6 w-full flex-1">
        <div className="bg-white border border-[#E3DAC9] rounded-2xl p-8 sm:p-10 shadow-sm text-center">
          <div className="w-16 h-16 rounded-full bg-[#E5C690]/20 text-[#183630] border border-[#183630] flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#183630] tracking-tight mb-2">
            Order Summary &amp; Confirmation
          </h2>

          <p className="text-sm text-neutral-600 font-normal max-w-md mx-auto mb-8 leading-relaxed">
            Your order has been successfully placed under Cash on Delivery (COD).
          </p>

          {order ? (
            <div className="text-left space-y-6 border border-[#E3DAC9] rounded-2xl p-6 bg-[#E3DAC9]/20 mb-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-[#E3DAC9] text-xs">
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Order Number</span>
                  <span className="text-[#183630] font-bold text-sm">{order.orderId}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Date Placed</span>
                  <span className="text-neutral-800 font-semibold">{order.date}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Payment Method</span>
                  <span className="text-neutral-800 font-semibold flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#183630]" />
                    <span>{order.paymentMethod || 'Cash on Delivery (COD)'}</span>
                  </span>
                </div>
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Status</span>
                  <span className="text-[#183630] bg-[#E5C690]/15 px-2.5 py-0.5 rounded-full font-bold text-[11px] inline-block mt-0.5">
                    {order.status}
                  </span>
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase text-[#183630] tracking-wider mb-3">
                  Purchased Items
                </h2>
                <div className="space-y-2.5">
                  {order.items?.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-[#E3DAC9]">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-[#E3DAC9]/20 rounded-lg p-1 border border-[#E3DAC9] shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xs font-bold text-[#183630] truncate">{item.name}</h3>
                        <p className="text-[11px] text-neutral-500">Qty: {item.quantity} &times; ${item.price.toFixed(2)}</p>
                      </div>
                      <span className="text-xs font-bold text-[#183630] shrink-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E3DAC9] text-xs">
                <div className="space-y-1">
                  <h3 className="font-bold text-[#183630] uppercase text-[11px]">Shipping Address</h3>
                  <p className="text-neutral-700 font-semibold">{order.billing?.firstName} {order.billing?.lastName}</p>
                  <p className="text-neutral-600">{order.billing?.address}{order.billing?.apartment ? `, ${order.billing.apartment}` : ''}</p>
                  <p className="text-neutral-600">{order.billing?.city}, {order.billing?.state} {order.billing?.zip}</p>
                </div>

                <div className="space-y-1 sm:text-right">
                  <h3 className="font-bold text-[#183630] uppercase text-[11px]">Order Summary</h3>
                  <p className="text-neutral-600">Subtotal: <span className="font-bold text-[#183630]">${order.subtotal?.toFixed(2)}</span></p>
                  <p className="text-neutral-600">
                    Shipping:{' '}
                    <span className="font-bold text-[#183630]">
                      {Number(order.shipping) > 0 ? `$${Number(order.shipping).toFixed(2)}` : 'Free Shipping'}
                    </span>
                  </p>
                  <p className="text-[#183630] text-sm font-extrabold pt-1">
                    Total Due (COD): <span className="text-[#183630]">${order.total?.toFixed(2)}</span>
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/categories"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E3DAC9]/35 hover:bg-[#E3DAC9]/50 text-[#183630] font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Browse Categories</span>
            </Link>

            <Link
              to="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#E5C690] hover:bg-[#183630] text-[#183630] hover:text-white font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      </div>

      <Footer />
    </div>
  )
}
