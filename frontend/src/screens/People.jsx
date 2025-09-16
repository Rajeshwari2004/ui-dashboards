import React, { useEffect, useState } from 'react'
import { PEOPLE_URL } from '../api'
import { Link, Routes, Route, useNavigate } from 'react-router-dom'
import PersonDetail from './PersonDetail'

function safeLocation(loc) {
  // API returns escaped commas like "Jaipur\, India"
  return (loc || '').replace(/\\,/g, ',')
}

export default function People() {
  const [people, setPeople] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    fetch(PEOPLE_URL)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch people')
        return res.json()
      })
      .then(data => {
        setPeople(data.people || data)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-6 bg-white rounded shadow">Loading people...</div>
  if (error) return <div className="p-6 bg-red-50 text-red-700 rounded">{error}</div>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">People</h1>
      <div className="bg-white rounded shadow">
        <table className="w-full">
          <thead>
            <tr className="text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Age</th>
              <th className="p-3">Location</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {people.map(p => (
              <tr key={p.id || p._id} className="border-t">
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.age}</td>
                <td className="p-3">{safeLocation(p.location)}</td>
                <td className="p-3">
                  <button className="px-3 py-1 rounded bg-slate-100" onClick={() => navigate(`/people/${p.id || p._id}`)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Routes>
        <Route path=":id" element={<PersonDetail people={people} />} />
      </Routes>
    </div>
  )
}
