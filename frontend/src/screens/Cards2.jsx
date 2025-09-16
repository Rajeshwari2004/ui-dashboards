import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { PRODUCTS_URL } from '../api'

export default function Cards2() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch(PRODUCTS_URL)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products')
        return res.json()
      })
      .then(data => {
        setProducts(data.products || data)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Cards 2</h1>

      {loading && <div className="bg-white p-4 rounded shadow">Loading products...</div>}
      {error && <div className="bg-red-50 text-red-700 p-4 rounded">{error}</div>}

      <div className="grid gap-4">
        {products.map(p => <ProductCard key={p.id || p._id || p.name} product={p} />)}
      </div>
    </div>
  )
}
