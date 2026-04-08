import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function ManageTrainers() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    api.get('/api/admin/users').then(r => setUsers(r.data.filter(u => u.role === 'trainer')))
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-white mb-2">Manage Trainers</h1>
      <p className="text-gray-500 mb-6">{users.length} registered trainers</p>
      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              {['Name', 'Email', 'Status'].map(h => (
                <th key={h} className="text-left px-6 py-4 text-gray-400 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id || u._id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="px-6 py-4 text-white font-medium">{u.name}</td>
                <td className="px-6 py-4 text-gray-400">{u.email}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${u.is_active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {u.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="text-gray-500 p-6">No trainers registered yet.</p>}
      </div>
    </div>
  )
}