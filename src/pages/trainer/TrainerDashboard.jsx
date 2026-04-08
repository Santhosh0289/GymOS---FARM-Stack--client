import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { useAuth } from '../../context/AuthContext'

export default function TrainerDashboard() {
  const { user } = useAuth()
  const [classes, setClasses] = useState([])

  useEffect(() => {
    api.get('/api/classes/').then(r => setClasses(r.data))
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-white mb-2">Trainer Dashboard</h1>
      <p className="text-gray-500 mb-8">Welcome, {user?.name}</p>
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-500 text-sm">Total Classes</p>
          <p className="text-3xl font-black text-orange-400">{classes.length}</p>
        </div>
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-500 text-sm">Total Students</p>
          <p className="text-3xl font-black text-green-400">
            {classes.reduce((a, c) => a + (c.enrolled_count || 0), 0)}
          </p>
        </div>
      </div>
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <h2 className="text-white font-bold mb-4">Your Upcoming Classes</h2>
        <div className="space-y-3">
          {classes.slice(0, 5).map(c => (
            <div key={c._id} className="flex justify-between items-center py-2 border-b border-gray-800">
              <div>
                <p className="text-white font-medium">{c.name}</p>
                <p className="text-gray-500 text-sm">{new Date(c.start_time).toLocaleString()}</p>
              </div>
              <span className="text-gray-400 text-sm">{c.enrolled_count}/{c.capacity}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}