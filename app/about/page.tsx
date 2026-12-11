import Link from 'next/link'
import { ArrowLeft, MapPin, Phone, ShieldCheck, Wrench, Laptop } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2C5D] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12">
          <span className="bg-blue-50 text-[#0B2C5D] text-xs font-bold px-3 py-1 rounded-full uppercase">
            About OAM Total Enterprise
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0B2C5D] mt-3">
            Your Trusted Houston Electronics & Repair Hub
          </h1>
          <p className="text-slate-600 mt-4 leading-relaxed text-base">
            Located at <strong>3411 Fondren Ste A, Houston, TX 77063</strong>, OAM Total Enterprise provides reliable laptops, 4K Smart TVs, electronics accessories, and fast technical repairs for individuals, students, and businesses across the Greater Houston area and nationwide.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-100">
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
              <Laptop className="w-8 h-8 text-[#0B2C5D] mb-3" />
              <h3 className="font-bold text-slate-900">Quality Tested Hardware</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Every new and Grade-A refurbished laptop or TV is thoroughly inspected for performance and reliability before sale.
              </p>
            </div>

            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
              <Wrench className="w-8 h-8 text-[#0B2C5D] mb-3" />
              <h3 className="font-bold text-slate-900">Expert Repairs</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                From cracked screens and battery replacements to system upgrades, our technicians get your devices running like new.
              </p>
            </div>

            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
              <ShieldCheck className="w-8 h-8 text-[#0B2C5D] mb-3" />
              <h3 className="font-bold text-slate-900">Customer-First Service</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Transparent pricing, honest diagnostics, and direct local support whenever you need assistance.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-[#0B2C5D] text-white p-6 rounded-xl flex flex-wrap justify-between items-center gap-4">
            <div className="space-y-1 text-sm">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin className="w-4 h-4 text-yellow-400" /> 3411 Fondren Ste A, Houston, TX. 77063
              </p>
              <p className="flex items-center gap-2 text-blue-200">
                <Phone className="w-4 h-4 text-yellow-400" /> (832) 785-0190 | (713) 785-1411 | (281) 468-1282
              </p>
            </div>
            <Link
              href="/shop"
              className="bg-yellow-400 text-[#0B2C5D] font-bold px-6 py-2.5 rounded-lg hover:bg-yellow-300 transition"
            >
              Browse Inventory
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
