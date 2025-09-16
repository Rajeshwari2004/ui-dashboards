import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function PersonDetail({ people = [] }) {
  const { id } = useParams()
  const person = people.find(p => String(p.id || p._id) === String(id))
  const [imageData, setImageData] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem(`person_photo_${id}`)
    if (saved) setImageData(saved)
  }, [id])

  if (!person) return <div className="p-6">Person not found.</div>

  function onFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const data = reader.result
      setImageData(data)
      // persist locally
      localStorage.setItem(`person_photo_${id}`, data)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="mt-6 bg-white p-6 rounded shadow max-w-xl">
      <h2 className="text-xl font-semibold mb-2">{person.name}</h2>
      <div className="text-sm text-slate-600 mb-4">Age: {person.age}</div>
      <div className="mb-4">Location: {(person.location || '').replace(/\\,/g, ',')}</div>

      <div className="mb-4">
        <label className="block text-sm mb-2">Attach photo (camera/gallery):</label>
        <input type="file" accept="image/*" capture="environment" onChange={onFile} />
      </div>

      {imageData ? (
        <div>
          <div className="mb-2 text-sm text-slate-500">Saved photo:</div>
          <img src={imageData} alt="attached" className="w-64 rounded-md shadow" />
        </div>
      ) : (
        <div className="text-sm text-slate-500">No photo attached yet.</div>
      )}
    </div>
  )
}
