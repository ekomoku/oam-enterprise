'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react'
import { createClient } from '@/lib/supabase'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)

    await supabase.from('inquiries').insert({
      customer_name: name,
      customer_email: email,
      customer_phone: phone,
      shipping_address: `GENERAL MESSAGE: ${message}`,
      items: [{ name: 'General Contact / Repair Inquiry', quantity: 1, price: 0, condition: 'Message' }],
      estimated_total: 0,
      status: 'pending',
    })

    setSending(false)
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2C5D] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Store Info */}
          <div className="bg-[#0B2C5D] text-white p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-extrabold">Contact Us</h1>
              <p className="text-blue-200 text-sm mt-2">
                Have a question about a laptop, TV, or device repair? Call us directly or visit our Houston store.
              </p>

              <div className="space-y-5 mt-8 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Store Address</div>
                    <div className="text-blue-100">3411 Fondren Ste A, Houston, TX. 77063</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Phone Lines</div>
                    <div className="text-blue-100">(832) 785-0190</div>
                    <div className="text-blue-100">(713) 785-1411</div>
                    <div className="text-blue-100">(281) 468-1282</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Business Hours</div>
                    <div className="text-blue-100">Monday – Saturday: 9:00 AM – 6:00 PM CST</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-blue-800 text-xs text-blue-200 italic">
              Shop Smart. Live Better. — OAM Total Enterprise
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h2 className="text-xl font-bold text-[#0B2C5D]">Message Sent!</h2>
                <p className="text-sm text-slate-600 mt-2">
                  Thank you for contacting OAM Total Enterprise. We will reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-bold text-[#0B2C5D]">Send Us a Message</h2>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">How can we help? *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about laptop availability, TV sizes, or repair quotes..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-[#0B2C5D] hover:bg-blue-900 text-white py-3 rounded-xl font-bold text-sm transition"
                >
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
