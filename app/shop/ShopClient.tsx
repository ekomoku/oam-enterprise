'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  Phone, MapPin, Search, User, ShoppingCart, 
  Home, ArrowRight, PackageSearch 
} from 'lucide-react'
import { createClient } from '@/lib/supabase'

interface Product {
  id: string
  name: string
  slug: string
  category: string
  condition: string
  price: number
  specs: string
  stock_quantity: number
  images: string[]
}

export default function ShopClient({
  initialCategory,
  initialQuery,
}: {
  initialCategory: string
  initialQuery: string
}) {
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [loading, setLoading] = useState(true)

  const categories = ['All', 'Laptops', 'TV', 'Repairs', 'Supplies']

  useEffect(() => {
    setSelectedCategory(initialCategory)
    setSearchQuery(initialQuery)
  }, [initialCategory, initialQuery])

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      const supabase = createClient()
      let query = supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (selectedCategory !== 'All') {
        query = query.eq('category', selectedCategory)
      }

      if (searchQuery.trim() !== '') {
        query = query.or(`name.ilike.%${searchQuery}%,specs.ilike.%${searchQuery}%`)
      }

      const { data } = await query
      if (data) setProducts(data)
      setLoading(false)
    }

    fetchProducts()
  }, [selectedCategory, searchQuery])

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Top Navy Contact Bar */}
      <div className="bg-[#0B2C5D] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-300" />
              (832) 785-0190 | (713) 785-1411 | (281) 468-1282
            </span>
            <span className="hidden md:flex items-center gap-1.5 border-l border-blue-700 pl-4">
              <MapPin className="w-3.5 h-3.5 text-blue-300" />
              3411 Fondren Ste A, Houston, TX. 77063
            </span>
          </div>
          <span className="italic font-medium text-blue-100">Shop Smart. Live Better.</span>
        </div>
      </div>

      {/* Main White Header */}
      <header className="bg-white py-4 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="O.A.M Total Enterprise Logo"
              className="h-12 md:h-14 w-auto object-contain"
            />
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-[#0B2C5D]">
              OAM TOTAL ENTERPRISE
            </span>
          </Link>

          <div className="flex-1 max-w-xl flex order-3 md:order-2 w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for laptops, TVs and more..."
              className="w-full border border-slate-300 rounded-l-md px-4 py-2 text-sm focus:outline-none focus:border-[#0B2C5D]"
            />
            <button
              type="button"
              className="bg-[#0B2C5D] text-white px-5 rounded-r-md flex items-center justify-center"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-6 order-2 md:order-3 text-sm">
            <Link href="/login" className="flex items-center gap-2 hover:text-[#0B2C5D]">
              <User className="w-6 h-6 text-[#0B2C5D]" />
              <div className="leading-tight">
                <div className="font-bold text-slate-900">Admin / Account</div>
                <div className="text-xs text-slate-500">Login</div>
              </div>
            </Link>

            <Link href="/bag" className="flex items-center gap-2 border-l border-slate-200 pl-5 hover:text-[#0B2C5D]">
              <ShoppingCart className="w-6 h-6 text-[#0B2C5D]" />
              <div className="leading-tight">
                <div className="font-bold text-slate-900">Inquiry Cart</div>
                <div className="text-xs text-slate-500">View Bag</div>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Blue Navigation Bar */}
      <nav className="bg-[#113D7A] text-white text-sm font-medium">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 overflow-x-auto py-3">
          <Link href="/" className="flex items-center gap-1.5 hover:text-blue-200 shrink-0">
            <Home className="w-4 h-4" /> Home
          </Link>
          {categories.filter((c) => c !== 'All').map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 ${
                selectedCategory === cat ? 'text-yellow-300 font-bold' : 'hover:text-blue-200'
              }`}
            >
              {cat === 'Supplies' ? 'Supplies & More' : cat}
            </button>
          ))}
          <Link href="/about" className="hover:text-blue-200 shrink-0">About Us</Link>
          <Link href="/contact" className="hover:text-blue-200 shrink-0">Contact Us</Link>
        </div>
      </nav>

      {/* Main Catalog Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-extrabold text-[#0B2C5D]">
            {selectedCategory === 'All' ? 'All Electronics & Services' : selectedCategory}
          </h1>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-[#0B2C5D] text-white'
                    : 'bg-white text-slate-700 border border-slate-300 hover:border-[#0B2C5D]'
                }`}
              >
                {cat === 'Supplies' ? 'Supplies & More' : cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="bg-white p-12 rounded-xl text-center text-slate-500">
            Loading catalog...
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white p-12 rounded-xl text-center border border-slate-200">
            <PackageSearch className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-800">No items found</h2>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search or selecting another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/shop/${product.slug}`}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-[#0B2C5D] transition flex flex-col"
              >
                <div className="relative h-52 bg-slate-50 p-4 flex items-center justify-center">
                  <img
                    src={product.images?.[0] || ''}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition"
                  />
                  <span className="absolute top-3 left-3 bg-[#0B2C5D] text-white text-xs font-bold px-2.5 py-1 rounded">
                    {product.condition}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-blue-700 uppercase">
                      {product.category}
                    </div>
                    <h3 className="font-bold text-slate-900 text-base mt-1 line-clamp-2">
                      {product.name}
                    </h3>
                    {product.specs && (
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                        {product.specs}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xl font-extrabold text-[#0B2C5D]">
                      ${Number(product.price).toFixed(2)}
                    </span>
                    <span className="text-xs font-bold text-[#113D7A] inline-flex items-center gap-1 group-hover:translate-x-1 transition">
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <footer className="bg-[#0B2C5D] text-white py-4 px-4 text-center mt-10">
        <p className="text-base md:text-lg font-bold italic tracking-wide">
          Your Trusted Electronics Store <span className="text-yellow-400 mx-2">•</span> Quality You Can Count On
        </p>
      </footer>
    </div>
  )
}
