import { Suspense } from 'react'
import ShopClient from './ShopClient'

async function ShopLoader({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}) {
  const resolvedParams = await searchParams
  const initialCategory = resolvedParams?.category || 'All'
  const initialQuery = resolvedParams?.q || ''

  return <ShopClient initialCategory={initialCategory} initialQuery={initialQuery} />
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}) {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-600">Loading store...</div>}>
      <ShopLoader searchParams={searchParams} />
    </Suspense>
  )
}
