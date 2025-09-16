import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Cards1 from './screens/Cards1'
import Cards2 from './screens/Cards2'
import Charts from './screens/Charts'
import People from './screens/People'

export default function App() {
  return (
    <div className="min-h-screen flex">
      <aside className="hidden md:block">
        <Sidebar />
      </aside>

      <main className="flex-1">
        <div className="md:hidden p-3 bg-white shadow">
          <div className="font-semibold">UI Dashboards (mobile)</div>
        </div>

        <Routes>
          <Route path="/" element={<Cards1 />} />
          <Route path="/cards2" element={<Cards2 />} />
          <Route path="/charts" element={<Charts />} />
          <Route path="/people/*" element={<People />} />
          <Route path="*" element={<div className="p-6">Not found</div>} />
        </Routes>
      </main>
    </div>
  )
}
