import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function MyClients() {
  const [clients, setClients] = useState([])
  const [classes, setClasses] = useState([])

  useEffect(() => {
    api.get('/api/classes/').then(r => setClasses(r.data))
    api.get('/api/admin/users').then(r =>
      setClients(r.data.filter(u => u.role === 'member'))
    ).catch(() => {})
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-white mb-2">My Clients</h1>
      <p className="text-gray-500 mb-6">Members enrolled in your classes</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-500 text-sm">Total Classes</p>
          <p className="text-3xl font-black text-orange-400">{classes.length}</p>
        </div>
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-500 text-sm">Total Enrolled</p>
          <p className="text-3xl font-black text-green-400">
            {classes.reduce((a, c) => a + (c.enrolled_count || 0), 0)}
          </p>
        </div>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800">
          <h2 className="text-white font-bold">Classes & Enrollment</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              {['Class Name', 'Category', 'Date', 'Enrolled', 'Status'].map(h => (
                <th key={h} className="text-left px-6 py-3 text-gray-400 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {classes.map(c => (
              <tr key={c._id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="px-6 py-3 text-white font-medium">{c.name}</td>
                <td className="px-6 py-3">
                  <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">{c.category}</span>
                </td>
                <td className="px-6 py-3 text-gray-400">{new Date(c.start_time).toLocaleDateString()}</td>
                <td className="px-6 py-3 text-gray-400">{c.enrolled_count}/{c.capacity}</td>
                <td className="px-6 py-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${c.is_cancelled ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                    {c.is_cancelled ? 'Cancelled' : 'Active'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {classes.length === 0 && <p className="text-gray-500 p-6">No classes created yet.</p>}
      </div>
    </div>
  )
}