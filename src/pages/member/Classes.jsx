import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function Classes() {
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get('/api/classes/').then(r => { setClasses(r.data); setLoading(false) })
  }, [])

  const book = async (id) => {
    try {
      const res = await api.post(`/api/classes/${id}/book`)
      setMessage(res.data.message + ' — Status: ' + res.data.status)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Booking failed')
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-white mb-2">Available Classes</h1>
      <p className="text-gray-500 mb-6">Book your next session</p>
      {message && <div className="bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm rounded-lg p-3 mb-6">{message}</div>}
      {loading ? <p className="text-gray-400">Loading...</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map(c => (
            <div key={c._id} className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">{c.category}</span>
              <h3 className="text-white font-bold text-lg mt-3">{c.name}</h3>
              <p className="text-gray-500 text-sm mt-1">{c.description}</p>
              <div className="mt-4 space-y-1 text-sm text-gray-400">
                <p>📅 {new Date(c.start_time).toLocaleString()}</p>
                <p>📍 {c.location || 'Main Hall'}</p>
                <p>👥 {c.enrolled_count}/{c.capacity} enrolled</p>
              </div>
              <button
                onClick={() => book(c._id)}
                disabled={c.enrolled_count >= c.capacity && c.waitlist?.length > 0}
                className="mt-4 w-full bg-orange-500 hover:bg-orange-400 text-white font-semibold py-2 rounded-lg text-sm transition-colors"
              >
                {c.enrolled_count >= c.capacity ? 'Join Waitlist' : 'Book Now'}
              </button>
            </div>
          ))}
          {classes.length === 0 && <p className="text-gray-500 col-span-3">No classes available</p>}
        </div>
      )}
    </div>
  )
}