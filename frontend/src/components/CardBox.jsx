import React from 'react'

export default function CardBox({ title, value, timestamp }) {
  const date = new Date(Number(timestamp))
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm w-full max-w-sm">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="mt-2 text-3xl font-bold">{value}</div>
      <div className="text-xs text-slate-400 mt-2">{date.toLocaleString()}</div>
    </div>
  )
}
