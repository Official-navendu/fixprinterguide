import React, { useEffect } from 'react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { InternalHero } from '../components/layout/InternalHero'
import { RotateCcw, ShieldCheck, Mail, Clock, CheckCircle2, AlertCircle, Package, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ReturnPolicy() {
  useEffect(() => {
    document.title = 'Return Policy | FixPrinterGuide'
  }, [])

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-32 sm:pt-36 lg:pt-40 pb-16">
        <InternalHero
          eyebrow="RETURNS & REFUNDS"
          title="Refund & Return Policy"
          description="Last Updated: August 2026 — Return eligibility, non-returnable items, step-by-step return process, and refund timelines."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Return Policy' }
          ]}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10">
          <div className="bg-white rounded-2xl border border-[#E3DAC9] p-6 sm:p-10 shadow-xs space-y-8 text-sm text-neutral-700 leading-relaxed font-normal">
            
            <p className="text-sm sm:text-base text-neutral-800 font-semibold leading-relaxed">
              At FixPrinterGuide, we want you to feel confident when shopping with us. We understand that sometimes a product may not be the right fit or an unexpected issue may arise.
            </p>

            <p>
              This Refund & Return Policy explains when a return or refund may be available, how the process works, and what to expect if you need to send an item back.
            </p>

            <p className="font-semibold text-neutral-800">
              Please read this policy carefully before making a purchase.
            </p>

            {/* Section 1: Return Eligibility */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#183630]" /> Return Eligibility
              </h2>
              <p>
                Most eligible products may be returned within the return period specified on the product page or order confirmation.
              </p>
              <p>To qualify for a return, items should:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-neutral-600 font-medium">
                <li>Be in their original condition.</li>
                <li>Include all original accessories, manuals, and packaging.</li>
                <li>Show no signs of misuse, damage, or excessive wear.</li>
                <li>Be accompanied by proof of purchase or your order number.</li>
              </ul>
              <p className="pt-1">
                Certain products may have different return requirements. If so, those details will be clearly stated on the product page.
              </p>
            </div>

            {/* Section 2: Items That Cannot Be Returned */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#183630]" /> Items That Cannot Be Returned
              </h2>
              <p>
                For health, safety, or product integrity reasons, some items may not be eligible for return.
              </p>
              <p>These may include:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-neutral-600 font-medium">
                <li>Opened or used consumables such as ink cartridges or toner cartridges.</li>
                <li>Products damaged after delivery due to misuse or improper handling.</li>
                <li>Clearance or final sale items.</li>
                <li>Special-order or customized products.</li>
                <li>Items returned without the original packaging when packaging is required.</li>
              </ul>
              <p className="pt-1">
                If you're unsure whether your item qualifies, please contact us before sending it back.
              </p>
            </div>

            {/* Section 3: Damaged, Defective, or Incorrect Items */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight flex items-center gap-2">
                <Package className="w-5 h-5 text-[#183630]" /> Damaged, Defective, or Incorrect Items
              </h2>
              <p>
                If your order arrives damaged, defective, or you receive the wrong item, please let us know as soon as possible.
              </p>
              <p>To help us review your request quickly, please include:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-neutral-600 font-medium">
                <li>Your order number.</li>
                <li>Photos of the product.</li>
                <li>Photos of the shipping package (if applicable).</li>
                <li>A brief description of the issue.</li>
              </ul>
              <p className="pt-1">
                We'll review the information and work with you to determine the appropriate next steps.
              </p>
            </div>

            {/* Section 4: Change of Mind */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Change of Mind
              </h2>
              <p>We understand that plans can change.</p>
              <p>If you decide you no longer need a product, you may request a return provided:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-neutral-600 font-medium">
                <li>The item has not been used.</li>
                <li>It remains in its original packaging.</li>
                <li>It meets our return eligibility requirements.</li>
              </ul>
              <p className="pt-1">
                Shipping charges, where applicable, are generally non-refundable unless the return is the result of our error.
              </p>
            </div>

            {/* Section 5: Order Cancellations */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Order Cancellations
              </h2>
              <p>
                Orders may be canceled before they enter processing or shipment.
              </p>
              <p>
                Once an order has been prepared for shipment or handed over to the carrier, cancellation may no longer be possible.
              </p>
              <p>
                If your order has already shipped, you may need to follow the standard return process after delivery, if the item is eligible for return.
              </p>
            </div>

            {/* Section 6: How to Start a Return */}
            <div className="space-y-4 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-[#183630]" /> How to Start a Return
              </h2>
              <p>Starting a return is simple.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="bg-[#E3DAC9]/20 p-4 rounded-2xl border border-[#E3DAC9]">
                  <div className="text-[#183630] font-black text-xs uppercase tracking-wider mb-1">Step 1</div>
                  <p className="text-xs text-neutral-700 font-medium">
                    Contact FixPrinterGuide with your order number, name, email address, and reason for the return.
                  </p>
                </div>

                <div className="bg-[#E3DAC9]/20 p-4 rounded-2xl border border-[#E3DAC9]">
                  <div className="text-[#183630] font-black text-xs uppercase tracking-wider mb-1">Step 2</div>
                  <p className="text-xs text-neutral-700 font-medium">
                    If your return is eligible, we'll provide instructions on how to return your item.
                  </p>
                </div>

                <div className="bg-[#E3DAC9]/20 p-4 rounded-2xl border border-[#E3DAC9]">
                  <div className="text-[#183630] font-black text-xs uppercase tracking-wider mb-1">Step 3</div>
                  <p className="text-xs text-neutral-700 font-medium">
                    Package the item securely, including any original accessories and documentation.
                  </p>
                </div>

                <div className="bg-[#E3DAC9]/20 p-4 rounded-2xl border border-[#E3DAC9]">
                  <div className="text-[#183630] font-black text-xs uppercase tracking-wider mb-1">Step 4</div>
                  <p className="text-xs text-neutral-700 font-medium">
                    Once we receive and inspect the returned item, we'll notify you of the outcome.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 7: Refund Process */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Refund Process
              </h2>
              <p>
                If your return is approved, your refund will be issued to the original payment method used during checkout.
              </p>
              <p>
                Depending on your payment provider or financial institution, it may take several business days for the funds to appear in your account after the refund has been processed.
              </p>
            </div>

            {/* Section 8: Shipping Charges */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Shipping Charges
              </h2>
              <p>Shipping charges are generally non-refundable unless:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-neutral-600 font-medium">
                <li>You received the wrong product.</li>
                <li>The item arrived damaged.</li>
                <li>The item has a verified manufacturing defect.</li>
                <li>The return is the result of an error on our part.</li>
              </ul>
              <p className="pt-1">
                For all other eligible returns, original shipping charges may not be refunded.
              </p>
            </div>

            {/* Section 9: Return Shipping */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Return Shipping
              </h2>
              <p>
                Unless the return is due to our error or an approved product issue, customers are generally responsible for return shipping costs.
              </p>
              <p>
                We recommend using a trackable shipping service whenever returning an item, as we cannot guarantee receipt of packages that are lost during transit.
              </p>
            </div>

            {/* Section 10: Inspection of Returned Items */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Inspection of Returned Items
              </h2>
              <p>Every returned item is inspected before a refund is approved.</p>
              <p>We reserve the right to decline a refund if:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-neutral-600 font-medium">
                <li>The product has been used beyond reasonable inspection.</li>
                <li>Parts or accessories are missing.</li>
                <li>The item has been damaged after delivery.</li>
                <li>The product does not meet our return requirements.</li>
              </ul>
              <p className="pt-1">
                This helps ensure a fair process for all customers.
              </p>
            </div>

            {/* Section 11: Exchanges */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Exchanges
              </h2>
              <p>
                If you received the wrong item or a product with a verified defect, we may offer an exchange instead of a refund, depending on product availability.
              </p>
              <p>
                Exchange requests are reviewed on a case-by-case basis.
              </p>
            </div>

            {/* Section 12: Late or Missing Refunds */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Late or Missing Refunds
              </h2>
              <p>If you've been notified that your refund has been processed but haven't received it:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-neutral-600 font-medium">
                <li>Check your bank or card account again.</li>
                <li>Contact your credit card provider, as processing times may vary.</li>
                <li>Contact your bank, as some refunds take additional time to post.</li>
              </ul>
              <p className="pt-1">
                If you've completed these steps and still haven't received your refund, please get in touch with us.
              </p>
            </div>

            {/* Section 13: Policy Updates */}
            <div className="space-y-3 pt-4 border-t border-[#E3DAC9]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#183630] uppercase tracking-tight">
                Policy Updates
              </h2>
              <p>
                We may update this Refund & Return Policy from time to time to reflect changes in our products, services, or business practices.
              </p>
              <p>
                Any updates will be posted on this page along with the revised Last Updated date.
              </p>
            </div>

            {/* Section 14: Contact Us */}
            <div className="pt-6 border-t border-[#E3DAC9]">
              <div className="bg-[#E3DAC9]/20 border border-[#E3DAC9] rounded-2xl p-6 sm:p-8 space-y-3">
                <h2 className="text-lg font-black text-[#183630] uppercase tracking-tight flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#183630]" /> Contact Us
                </h2>
                <p className="text-xs text-neutral-600 font-medium">
                  If you have questions about returns, refunds, or exchanges, you can reach us at:
                </p>
                
                <div className="pt-2 text-xs space-y-2">
                  <div className="font-black text-[#183630] uppercase">FixPrinterGuide</div>
                  <div className="flex items-center gap-2 text-neutral-700 font-semibold">
                    <Mail className="w-4 h-4 text-[#183630]" />
                    <span>Phone: <a href="tel:+18882242072" className="text-[#183630] hover:underline">+1 (888) 224-2072</a></span>
                  </div>
                  <div className="text-neutral-700 font-semibold">
                    Address: 4132 Oakton St, Skokie, IL 60076
                  </div>
                  <div className="flex items-center gap-2 text-neutral-700 font-semibold">
                    <Clock className="w-4 h-4 text-[#183630]" />
                    <span>Business Hours: Monday – Friday | 9:00 AM – 6:00 PM (EST)</span>
                  </div>
                </div>

                <div className="pt-4">
                  <Link to="/contact">
                    <button className="bg-[#183630] text-white hover:bg-[#183630] font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl shadow-md transition-colors cursor-pointer inline-flex items-center gap-2">
                      <span>Contact Support Team</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>

      </main>
      <Footer />
    </div>
  )
}
