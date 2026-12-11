'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Upload, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase'

export default function AddProductPage() {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Laptops')
  const [condition, setCondition] = useState('New')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('1')
  const [specs, setSpecs] = useState('')
  const [description, setDescription] = useState('')
  const [files, setFiles] = useState<FileList | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!files || files.length === 0) {
      setError('Please select at least one product image.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const uploadedUrls: string[] = []

      // 1. Upload each selected photo to Supabase Storage
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`

        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(fileName, file)

        if (uploadError) throw uploadError

        const { data: publicUrlData } = supabase.storage
          .from('product-images')
          .getPublicUrl(fileName)

        uploadedUrls.push(publicUrlData.publicUrl)
      }

      // 2. Generate a clean URL slug (e.g., "hp-elitebook-840-g8-173385")
      const slug = `${name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')}-${Date.now().toString().slice(-5)}`

      // 3. Save product details into the database
      const { error: dbError } = await supabase.from('products').insert({
        name,
        slug,
        category,
        condition,
        price: parseFloat(price),
        stock_quantity: parseInt(stock, 10),
        specs,
        description,
        images: uploadedUrls,
        is_active: true,
      })

      if (dbError) throw dbError

      router.push('/admin')
      router.refresh()
    } catch (err: any) {
      console.error('Upload error:', err)
      setError(err?.message || err?.error_description || JSON.stringify(err))
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#0B2C5D] mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>

      <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-bold text-[#0B2C5D] mb-1">Add New Item or Service</h1>
        <p className="text-sm text-slate-500 mb-6">
          Upload electronics, accessories, or repair services to the OAM storefront.
        </p>

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Product / Service Title *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Dell Latitude 7420 Laptop or iPhone Screen Repair"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2C5D]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#0B2C5D]"
              >
                <option value="Laptops">Laptops</option>
                <option value="TV">TV</option>
                <option value="Repairs">Repairs</option>
                <option value="Supplies">Supplies & More</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Condition / Type *
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#0B2C5D]"
              >
                <option value="New">Brand New</option>
                <option value="Refurbished">Refurbished / Grade A</option>
                <option value="Used">Pre-Owned</option>
                <option value="Service">Repair Service</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Price (USD $) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="450.00"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2C5D]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Stock Quantity *
              </label>
              <input
                type="number"
                min="0"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2C5D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Key Specifications (Optional)
            </label>
            <input
              type="text"
              value={specs}
              onChange={(e) => setSpecs(e.target.value)}
              placeholder="e.g., Intel Core i7, 16GB RAM, 512GB SSD, Windows 11 Pro"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2C5D]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Full Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe warranty, ports, accessories included, or repair turnaround time..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2C5D]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Product Photos (Select 1 or more) *
            </label>
            <label className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-[#0B2C5D] bg-slate-50 transition">
              <Upload className="w-7 h-7 text-[#0B2C5D] mb-2" />
              <span className="text-sm font-medium text-slate-700">
                {files && files.length > 0
                  ? `${files.length} file(s) selected`
                  : 'Click to choose photos from your computer'}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setFiles(e.target.files)}
                className="hidden"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B2C5D] hover:bg-blue-900 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Uploading Product...
              </>
            ) : (
              'Publish to Storefront'
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
