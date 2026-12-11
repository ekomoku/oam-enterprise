'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Laptop, PlusCircle, LogOut, Store } from 'lucide-react'
import { createClient } from '@/lib/supabase'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [checkingAuth, setCheckingAuth] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
      } else {
        setCheckingAuth(false)
      }
    }
    checkUser()
  }, [router, supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-600">
        Verifying OAM Admin access...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <nav className="bg-[#0B2C5D] text-white px-6 py-4 shadow">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <Link href="/admin" className="flex items-center gap-2 font-extrabold text-lg">
            <Laptop className="w-6 h-6 text-yellow-400" />
            <span>OAM Admin Panel</span>
          </Link>

          <div className="flex items-center gap-5 text-sm font-medium">
            <Link href="/admin/new" className="flex items-center gap-1.5 bg-yellow-400 text-[#0B2C5D] px-3 py-1.5 rounded-md font-bold hover:bg-yellow-300 transition">
              <PlusCircle className="w-4 h-4" /> Add Product
            </Link>
            <Link href="/" className="flex items-center gap-1.5 hover:text-blue-200">
              <Store className="w-4 h-4" /> View Store
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-red-300 hover:text-red-100">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto p-6">{children}</main>
    </div>
  )
}
