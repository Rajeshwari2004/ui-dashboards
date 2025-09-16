import React, { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import ChartCard from '../components/ChartCard'

const barData = [
  { date: '01-01-2025', Mobile: 80, Desktop: 100 },
  { date: '01-02-2025', Mobile: 70, Desktop: 90 },
  { date: '01-03-2025', Mobile: 60, Desktop: 70 },
  { date: '01-04-2025', Mobile: 85, Desktop: 95 },
  { date: '01-05-2025', Mobile: 80, Desktop: 100 },
]

const pieDataRaw = [
  { date: '01-01-2025', revenue: 18000 },
  { date: '01-02-2025', revenue: 28000 },
  { date: '01-03-2025', revenue: 12000 },
  { date: '01-04-2025', revenue: 22000 },
  { date: '01-05-2025', revenue: 20000 }
]

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#8dd1e1', '#d0ed57']

export default function Charts() {
  const [selectedBar, setSelectedBar] = useState(null)
  const [selectedPie, setSelectedPie] = useState(null)

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Charts</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Sale By Device">
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={barData} onClick={(e) => {
                if (e && e.activePayload) setSelectedBar(e.activeLabel || e.activePayload[0]?.payload?.date)
              }}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="Mobile" />
                <Bar dataKey="Desktop" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {selectedBar && (
            <div className="mt-3 text-sm text-slate-600">
              Selected: {selectedBar} — Mobile: {barData.find(d => d.date === selectedBar)?.Mobile} | Desktop: {barData.find(d => d.date === selectedBar)?.Desktop}
            </div>
          )}
        </ChartCard>

        <ChartCard title="Revenue Contribution">
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pieDataRaw}
                  dataKey="revenue"
                  nameKey="date"
                  innerRadius={60}
                  outerRadius={100}
                  onClick={(e) => {
                    if (e && e.payload) setSelectedPie(e.payload.date)
                  }}
                >
                  {pieDataRaw.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {selectedPie && (
            <div className="mt-3 text-sm text-slate-600">
              Selected: {selectedPie} — Revenue: ₹{pieDataRaw.find(d => d.date === selectedPie)?.revenue}
            </div>
          )}
        </ChartCard>
      </div>
    </div>
  )
}
