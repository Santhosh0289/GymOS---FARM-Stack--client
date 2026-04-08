import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/api/admin/dashboard').then(r => setStats(r.data)).catch(() => {})
  }, [])

  const cards = stats ? [
    { label: 'Total Members', value: stats.total_members, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Total Trainers', value: stats.total_trainers, color: 'text-green-400', bg: 'bg-green-500/10' },
    { label: 'Active Subscriptions', value: stats.active_subscriptions, color: 'text-orange-400', bg: 'bg-orange-500/10' },
    { label: 'Total Bookings', value: stats.total_bookings, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ] : []

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-white mb-2">Admin Dashboard</h1>
      <p className="text-gray-500 mb-8">Gym overview and metrics</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {cards.map(c => (
          <div key={c.label} className={`${c.bg} rounded-2xl p-6 border border-gray-800`}>
            <p className="text-gray-400 text-sm">{c.label}</p>
            <p className={`text-4xl font-black mt-2 ${c.color}`}>{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}