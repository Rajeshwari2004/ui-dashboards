import React from 'react'
import CardBox from '../components/CardBox'

const data = [
  { title: "Total Orders", value: 862, timestamp: 1754476592000 },
  { title: "Ordered Items This Week", value: 156, timestamp: 1754641532000 },
  { title: "Return Orders", value: 12, timestamp: 1754562992000 },
  { title: "Fulfilled Orders This Week", value: 124, timestamp: 1754627132000 }
]

export default function Cards1() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Cards 1</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((d, i) => <CardBox key={i} {...d} />)}
      </div>
    </div>
  )
}
