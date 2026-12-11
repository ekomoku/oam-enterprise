'use client'

import { useEffect, useState, Suspense } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Phone, ShoppingCart, ShieldCheck } from 'lucide-react'
import { createClient } from '@/lib/supabase'

interface Product {
  id: string
  name: string
  slug: string
  description: string
  specs: string
  price: number
  category: string
  condition: string
  images: string[]
  stock_quantity: number
}

function ProductDetailContent() {
  const params = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState<string>('')
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [addedNotice, setAddedNotice] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('slug', params.slug)
        .single()

      if (data) {
        setProduct(data)
        setSelectedImage(data.images?.[0] || '')
      }
      setLoading(false)
    }

    if (params?.slug) fetchProduct()
  }, [params?.slug])

  const handleAddToInquiryBag = () => {
    if (!product) return
    const existingBag = JSON.parse(localStorage.getItem('oam_inquiry_bag') || '[]')
    const existingIndex = existingBag.findIndex((item: any) => item.id === product.id)

    if (existingIndex > -1) {
      existingBag[existingIndex].quantity += quantity
    } else {
      existingBag.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images?.[0] || '',
        condition: product.condition,
        quantity,
      })
    }

    localStorage.setItem('oam_inquiry_bag', JSON.stringify(existingBag))
    setAddedNotice(true)
    setTimeout(() => router.push('/bag'), 800)
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-100">Loading product...</div>
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 p-4">
        <h1 className="text-xl font-bold text-slate-800">Product not found</h1>
        <Link href="/shop" className="mt-4 text-[#0B2C5D] font-semibold underline">
          Return to Shop
        </Link>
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
          <ArrowLeft className="w-4 h-4" /> Back to All Products
        </Link>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Image Gallery */}
          <div>
            <div className="h-80 md:h-96 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center p-6">
              <img
                src={selectedImage}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-20 rounded-lg border-2 p-1 bg-slate-50 shrink-0 ${
                      selectedImage === img ? 'border-[#0B2C5D]' : 'border-slate-200'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Specs & Inquiry Action */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#0B2C5D] text-white text-xs font-bold px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <span className="bg-blue-50 text-[#0B2C5D] text-xs font-bold px-3 py-1 rounded-full">
                  {product.condition}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3">
                {product.name}
              </h1>

              <div className="text-3xl font-extrabold text-[#0B2C5D] mt-4">
                ${Number(product.price).toFixed(2)}
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-green-700 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                {product.stock_quantity > 0
                  ? `In Stock (${product.stock_quantity} available in Houston, TX)`
                  : 'Available on Order'}
              </div>

              {product.specs && (
                <div className="mt-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <h3 className="text-xs font-bold uppercase text-slate-500 mb-1">Key Specifications</h3>
                  <p className="text-sm font-medium text-slate-800">{product.specs}</p>
                </div>
              )}

              {product.description && (
                <div className="mt-5">
                  <h3 className="text-sm font-bold text-slate-800 mb-1">Description</h3>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {product.description}
                  </p>
                </div>
              )}
            </div>

            {/* Quantity & Add to Inquiry Cart */}
            <div className="mt-8 pt-6 border-t border-slate-200 space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-bold text-slate-700">Quantity:</label>
                <input
                  type="number"
                  min={1}
                  max={product.stock_quantity || 99}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 px-3 py-2 border border-slate-300 rounded-lg text-center font-bold"
                />
              </div>

              <button
                onClick={handleAddToInquiryBag}
                className="w-full bg-[#0B2C5D] hover:bg-blue-900 text-white py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition shadow"
              >
                <ShoppingCart className="w-5 h-5" />
                {addedNotice ? 'Added! Opening Inquiry Cart...' : 'Add to Order Inquiry Cart'}
              </button>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#0B2C5D]" /> No upfront card required
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-4 h-4 text-[#0B2C5D]" /> Questions? (832) 785-0190
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-100">Loading product...</div>}>
      <ProductDetailContent />
    </Suspense>
  )
}
