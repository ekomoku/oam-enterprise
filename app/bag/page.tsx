'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Trash2, CheckCircle2, ShoppingBag, Phone } from 'lucide-react'
import { createClient } from '@/lib/supabase'

interface BagItem {
  id: string
  name: string
  price: number
  image: string
  condition: string
  quantity: number
}

export default function InquiryBagPage() {
  const [items, setItems] = useState<BagItem[]>([])
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [shippingAddress, setShippingAddress] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('oam_inquiry_bag') || '[]')
    setItems(saved)
  }, [])

  const updateQuantity = (id: string, newQty: number) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, newQty) } : item
    )
    setItems(updated)
    localStorage.setItem('oam_inquiry_bag', JSON.stringify(updated))
  }

  const removeItem = (id: string) => {
    const updated = items.filter((item) => item.id !== id)
    setItems(updated)
    localStorage.setItem('oam_inquiry_bag', JSON.stringify(updated))
  }

  const estimatedTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return

    setSubmitting(true)
    setError(null)

    const { error: dbError } = await supabase.from('inquiries').insert({
      customer_name: customerName,
      customer_email: customerEmail,
      customer_phone: customerPhone,
      shipping_address: shippingAddress,
      items,
      estimated_total: estimatedTotal,
      status: 'pending',
    })

    if (dbError) {
      setError(dbError.message)
      setSubmitting(false)
    } else {
      localStorage.removeItem('oam_inquiry_bag')
      setItems([])
      setSubmitted(true)
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
          <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto mb-4" />
          <h1 className="text-2xl font-extrabold text-[#0B2C5D]">Order Inquiry Received!</h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Thank you for choosing <strong>OAM Total Enterprise</strong>. Our Houston team will review your items and reach out shortly to confirm availability, shipping, and payment options.
          </p>
          <p className="text-xs text-slate-500 mt-4 flex items-center justify-center gap-1">
            <Phone className="w-3.5 h-3.5" /> Urgent question? Call (832) 785-0190
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block w-full bg-[#0B2C5D] text-white py-3 rounded-xl font-bold hover:bg-blue-900 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2C5D] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>

        <h1 className="text-2xl md:text-3xl font-extrabold text-[#0B2C5D] mb-6">
          Your Order Inquiry Cart
        </h1>

        {items.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
            <ShoppingBag className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-800">Your inquiry cart is empty</h2>
            <p className="text-sm text-slate-500 mt-1">
              Browse our laptops, TVs, and repair services to add items.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-block bg-[#0B2C5D] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-900 transition"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Selected Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-contain bg-slate-50 rounded-lg border border-slate-100 p-1"
                    />
                    <div>
                      <span className="text-xs font-bold text-blue-700">{item.condition}</span>
                      <h3 className="font-bold text-slate-900">{item.name}</h3>
                      <p className="text-sm font-extrabold text-[#0B2C5D] mt-1">
                        ${Number(item.price).toFixed(2)} each
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                      className="w-16 px-2 py-1.5 border border-slate-300 rounded-lg text-center font-bold text-sm"
                    />
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Customer Contact & US Shipping Form */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
              <h2 className="text-lg font-bold text-[#0B2C5D] mb-1">Request Order Confirmation</h2>
              <p className="text-xs text-slate-500 mb-4">
                No payment card needed today. Submit your details and we will confirm your order.
              </p>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center mb-5">
                <span className="text-sm font-semibold text-slate-700">Estimated Total:</span>
                <span className="text-xl font-extrabold text-[#0B2C5D]">
                  ${estimatedTotal.toFixed(2)}
                </span>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmitInquiry} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0B2C5D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0B2C5D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">US Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="(713) 555-0199"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0B2C5D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Delivery Address or Store Pickup *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Street, City, State, ZIP (or type 'Houston Store Pickup')"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0B2C5D]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#0B2C5D] hover:bg-blue-900 text-white py-3 rounded-xl font-bold text-sm transition disabled:opacity-50"
                >
                  {submitting ? 'Submitting Inquiry...' : 'Submit Order Inquiry'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
