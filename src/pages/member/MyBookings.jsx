import { useEffect, useState } from 'react'
import api from '../../api/axios'

const statusColors = {
  confirmed: 'bg-green-500/20 text-green-400',
  waitlisted: 'bg-yellow-500/20 text-yellow-400',
  cancelled: 'bg-red-500/20 text-red-400',
  completed: 'bg-blue-500/20 text-blue-400',
}

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const load = () => {
    api.get('/api/bookings/my')
      .then(r => { setBookings(r.data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const cancel = async (id) => {
    try {
      await api.patch(`/api/bookings/${id}/cancel`)
      setMessage('Booking cancelled successfully')
      load()
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Failed to cancel')
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-white mb-2">My Bookings</h1>
      <p className="text-gray-500 mb-6">Your class bookings and sessions</p>

      {message && (
        <div className="bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm rounded-lg p-3 mb-6">
          {message}
        </div>
      )}

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : bookings.length === 0 ? (
        <p className="text-gray-500">No bookings yet. Book a class first!</p>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b._id} className="bg-gray-900 rounded-2xl p-5 border border-gray-800 flex justify-between items-center">
              <div>
                <p className="text-white font-bold capitalize">{b.booking_type.replace('_', ' ')}</p>
                <p className="text-gray-500 text-sm mt-1">
                  📅 {new Date(b.scheduled_at).toLocaleString()}
                </p>
                <p className="text-gray-600 text-xs mt-1">Ref: {b.reference_id}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`text-xs px-3 py-1 rounded-full ${statusColors[b.status] || 'bg-gray-700 text-gray-300'}`}>
                  {b.status}
                </span>
                {b.status === 'confirmed' && (
                  <button
                    onClick={() => cancel(b._id)}
                    className="text-xs text-red-400 hover:text-red-300"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}