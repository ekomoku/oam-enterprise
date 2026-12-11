'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { PlusCircle, Trash2, Package, Inbox } from 'lucide-react'
import { createClient } from '@/lib/supabase'

interface Product {
  id: string
  name: string
  category: string
  condition: string
  price: number
  stock_quantity: number
  images: string[]
}

interface Inquiry {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  shipping_address: string
  items: any[]
  estimated_total: number
  status: string
  created_at: string
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'products' | 'inquiries'>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchData = async () => {
    setLoading(true)
    const [prodRes, inqRes] = await Promise.all([
      supabase.from('products').select('*').order('created_at', { ascending: false }),
      supabase.from('inquiries').select('*').order('created_at', { ascending: false }),
    ])
    if (prodRes.data) setProducts(prodRes.data)
    if (inqRes.data) setInquiries(inqRes.data)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return
    await supabase.from('products').delete().eq('id', id)
    fetchData()
  }

  const handleStatusChange = async (id: string, newStatus: string) => {
    await supabase.from('inquiries').update({ status: newStatus }).eq('id', id)
    fetchData()
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B2C5D]">OAM Store Management</h1>
          <p className="text-slate-600 text-sm mt-1">
            Manage electronics inventory and respond to customer order inquiries.
          </p>
        </div>
        <Link
          href="/admin/new"
          className="bg-[#0B2C5D] hover:bg-blue-900 text-white px-5 py-2.5 rounded-lg font-bold inline-flex items-center gap-2 transition"
        >
          <PlusCircle className="w-5 h-5" /> Add New Product
        </Link>
      </div>

      {/* Switch Tabs */}
      <div className="flex gap-3">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition ${
            activeTab === 'products'
              ? 'bg-[#0B2C5D] text-white'
              : 'bg-white text-slate-700 border border-slate-200'
          }`}
        >
          <Package className="w-4 h-4" /> Inventory ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition ${
            activeTab === 'inquiries'
              ? 'bg-[#0B2C5D] text-white'
              : 'bg-white text-slate-700 border border-slate-200'
          }`}
        >
          <Inbox className="w-4 h-4" /> Order Inquiries ({inquiries.length})
        </button>
      </div>

      {/* Tab 1: Products Table */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-slate-500">Loading inventory...</div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center text-slate-600">No products uploaded yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                  <tr>
                    <th className="py-3 px-4">Product</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Condition</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src={item.images?.[0] || ''}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-md border border-slate-200"
                        />
                        <span className="font-semibold text-slate-900">{item.name}</span>
                      </td>
                      <td className="py-3 px-4">{item.category}</td>
                      <td className="py-3 px-4">{item.condition}</td>
                      <td className="py-3 px-4 font-bold">${Number(item.price).toFixed(2)}</td>
                      <td className="py-3 px-4">{item.stock_quantity}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDeleteProduct(item.id)}
                          className="text-red-600 hover:text-red-800 p-1.5 rounded hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Customer Inquiries */}
      {activeTab === 'inquiries' && (
        <div className="space-y-4">
          {inquiries.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-slate-200 text-center text-slate-600">
              No customer order inquiries yet.
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap justify-between items-start gap-4 border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">{inq.customer_name}</h3>
                    <p className="text-xs text-slate-500">
                      {inq.customer_email} • {inq.customer_phone}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      <strong>Address:</strong> {inq.shipping_address}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-lg font-extrabold text-[#0B2C5D]">
                      ${Number(inq.estimated_total).toFixed(2)}
                    </span>
                    <select
                      value={inq.status}
                      onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                      className="text-xs font-bold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50"
                    >
                      <option value="pending">Pending</option>
                      <option value="contacted">Contacted / Invoiced</option>
                      <option value="completed">Completed / Shipped</option>
                    </select>
                  </div>
                </div>

                <div className="text-sm space-y-1">
                  {inq.items?.map((item: any, i: number) => (
                    <div key={i} className="flex justify-between text-slate-700">
                      <span>
                        {item.quantity}x <strong>{item.name}</strong> ({item.condition})
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
