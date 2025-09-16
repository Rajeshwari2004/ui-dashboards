import React from 'react'

export default function ChartCard({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="font-semibold mb-2">{title}</div>
      <div>{children}</div>
    </div>
  )
}
