import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts'
import api from '../../api/axios'

const COLORS = ['#f97316', '#3b82f6', '#22c55e', '#a855f7']

export default function Reports() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/api/admin/dashboard').then(r => setStats(r.data)).catch(() => {})
  }, [])

  const barData = stats ? [
    { name: 'Members', value: stats.total_members },
    { name: 'Trainers', value: stats.total_trainers },
    { name: 'Active Subs', value: stats.active_subscriptions },
    { name: 'Bookings', value: stats.total_bookings },
  ] : []

  const pieData = stats ? [
    { name: 'Members', value: stats.total_members },
    { name: 'Trainers', value: stats.total_trainers },
  ] : []

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-white mb-2">Reports</h1>
      <p className="text-gray-500 mb-8">Gym analytics overview</p>

      {!stats ? (
        <p className="text-gray-400">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-white font-bold mb-4">Overview Stats</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#6b7280" tick={{ fontSize: 12 }} />
                <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }} />
                <Bar dataKey="value" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-white font-bold mb-4">User Distribution</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 md:col-span-2">
            <h2 className="text-white font-bold mb-4">Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {barData.map((item, i) => (
                <div key={item.name} className="bg-gray-800 rounded-xl p-4 text-center">
                  <p className="text-gray-400 text-sm">{item.name}</p>
                  <p className="text-3xl font-black mt-1" style={{ color: COLORS[i] }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}