import Link from 'next/link'
import { 
  Phone, MapPin, Search, User, ShoppingCart, 
  Home, Menu, Laptop, Tv, Wrench, ArrowRight 
} from 'lucide-react'

export default function HomePage() {
  const categories = [
    { name: 'Laptops', href: '/shop?category=Laptops', image: '/laptops-cat.png' },
    { name: 'TV', href: '/shop?category=TV', image: '/tv-cat.png' },
    { name: 'Repairs', href: '/shop?category=Repairs', image: '/repairs-cat.png' },
    { name: 'Supplies & More', href: '/shop?category=Supplies', image: '/supplies-cat.png' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* 1. Top Navy Contact Bar */}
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

      {/* 2. Main White Header (Logo, Search, Account, Cart) */}
      <header className="bg-white py-4 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Logo */}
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

          {/* Search Bar */}
          <form action="/shop" className="flex-1 max-w-xl flex order-3 md:order-2 w-full">
            <input
              type="text"
              name="q"
              placeholder="Search for laptops, TVs and more..."
              className="w-full border border-slate-300 rounded-l-md px-4 py-2 text-sm focus:outline-none focus:border-[#0B2C5D]"
            />
            <button
              type="submit"
              className="bg-[#0B2C5D] hover:bg-blue-900 text-white px-5 rounded-r-md flex items-center justify-center transition"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Account & Inquiry Cart */}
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
                <div className="text-xs text-slate-500">$0.00</div>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* 3. Blue Navigation Bar */}
      <nav className="bg-[#113D7A] text-white text-sm font-medium">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 overflow-x-auto py-3">
          <Link href="/" className="flex items-center gap-1.5 text-yellow-300 font-semibold shrink-0">
            <Home className="w-4 h-4" /> Home
          </Link>
          <Link href="/shop?category=Laptops" className="hover:text-blue-200 shrink-0">Laptops</Link>
          <Link href="/shop?category=TV" className="hover:text-blue-200 shrink-0">TV</Link>
          <Link href="/shop?category=Repairs" className="hover:text-blue-200 shrink-0">Repairs</Link>
          <Link href="/shop?category=Supplies" className="hover:text-blue-200 shrink-0">Supplies & More</Link>
          <Link href="/about" className="hover:text-blue-200 shrink-0">About Us</Link>
          <Link href="/contact" className="hover:text-blue-200 shrink-0">Contact Us</Link>
        </div>
      </nav>

      {/* 4. Hero & Sidebar Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Left: Shop by Category Sidebar */}
          <aside className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
            <div className="bg-[#0B2C5D] text-white px-4 py-3 font-bold flex items-center gap-2">
              <Menu className="w-5 h-5" />
              <span>Shop by Category</span>
            </div>
            <ul className="divide-y divide-slate-100">
              <li>
                <Link href="/shop?category=Laptops" className="flex items-center gap-3 px-4 py-3.5 hover:bg-blue-50 font-medium text-slate-700">
                  <Laptop className="w-5 h-5 text-[#0B2C5D]" /> Laptops
                </Link>
              </li>
              <li>
                <Link href="/shop?category=TV" className="flex items-center gap-3 px-4 py-3.5 hover:bg-blue-50 font-medium text-slate-700">
                  <Tv className="w-5 h-5 text-[#0B2C5D]" /> TV
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Repairs" className="flex items-center gap-3 px-4 py-3.5 hover:bg-blue-50 font-medium text-slate-700">
                  <Wrench className="w-5 h-5 text-[#0B2C5D]" /> Repairs
                </Link>
              </li>
            </ul>
          </aside>

          {/* Right: Main Hero Banner */}
                    {/* Right: Main Hero Banner */}
          <div className="md:col-span-3 bg-gradient-to-r from-[#EBF4FF] via-[#DCEBFF] to-[#BBD8FF] rounded-2xl border border-blue-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center overflow-hidden">
            {/* Left Column: Headline, Pill & Clean Shop Now Button */}
            <div className="lg:col-span-5 p-7 md:p-10 flex flex-col items-start">
              <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#0B2C5D] leading-[1.1] tracking-tight">
                Laptops, TV, <br /> Repairs & More
              </h1>

              <div className="mt-4 bg-[#0B2C5D] text-white text-sm md:text-base font-bold px-5 py-1.5 rounded-full shadow-sm whitespace-nowrap">
                Shop <span className="text-blue-300 mx-1">•</span> Repair{' '}
                <span className="text-blue-300 mx-1">•</span> Upgrade
              </div>

              <Link
                href="/shop"
                className="mt-5 bg-[#113D7A] hover:bg-[#0B2C5D] text-white font-bold px-7 py-2.5 rounded-full inline-flex items-center gap-2 transition"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Column: Laptop, TV & Repair Tools (White background blended & shifted up) */}
            <div className="lg:col-span-7 flex items-center justify-center lg:justify-end p-4 lg:pr-8">
              <img
                src="/hero-banner-items.png"
                alt="Laptops, Smart TVs, and Repair Tools"
                className="w-full max-w-md lg:max-w-lg max-h-64 md:max-h-72 object-contain mix-blend-multiply -mt-2"
              />
            </div>
          </div>

        </div>

         {/* 5. Our Products Category Cards */}
              {/* 5. Our Products Category Cards */}
        <section>
          <div className="inline-block bg-gradient-to-r from-[#0B2C5D] to-[#113D7A] text-white font-bold px-8 py-2 rounded-full text-lg mb-4 shadow-sm">
            Our Products
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group border border-slate-200 rounded-2xl p-4 flex flex-col items-center text-center bg-white hover:shadow-md hover:border-[#0B2C5D] transition"
              >
                <div className="w-full h-40 bg-white rounded-xl mb-3 flex items-center justify-center p-2 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                  />
                </div>
                <span className="w-full bg-gradient-to-r from-[#0B2C5D] to-[#113D7A] group-hover:from-blue-900 group-hover:to-[#0B2C5D] text-white font-bold py-2.5 px-4 rounded-full transition shadow-sm">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

      </main>

      {/* 6. Bottom Navy Banner Footer */}
      <footer className="bg-[#0B2C5D] text-white py-4 px-4 text-center mt-10">
        <p className="text-base md:text-lg font-bold italic tracking-wide">
          Your Trusted Electronics Store <span className="text-yellow-400 mx-2">•</span> Quality You Can Count On
        </p>
      </footer>
    </div>
  )
}
