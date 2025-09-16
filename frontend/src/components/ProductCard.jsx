import React from 'react'

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex gap-4 items-center">
      <img src={product.image || 'https://via.placeholder.com/80'} alt={product.name} className="w-20 h-20 object-cover rounded-md" />
      <div className="flex-1">
        <div className="font-semibold">{product.name}</div>
        <div className="text-sm text-slate-500">Price: ₹{product.price}</div>
        <div className="text-sm text-slate-400">Total items: {product.total || product.totalItems || 0}</div>
      </div>
    </div>
  )
}
