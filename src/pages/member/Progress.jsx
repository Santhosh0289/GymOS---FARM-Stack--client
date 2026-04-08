import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import api from '../../api/axios'

export default function Progress() {
  const [records, setRecords] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ date: new Date().toISOString().slice(0, 10), weight_kg: '', waist_cm: '', notes: '' })

  const load = () => api.get('/api/progress/').then(r => setRecords(r.data))
  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    await api.post('/api/progress/', { ...form, weight_kg: +form.weight_kg || null, waist_cm: +form.waist_cm || null })
    setShowForm(false)
    load()
  }

  const chartData = records.map(r => ({
    date: new Date(r.date).toLocaleDateString(),
    weight: r.weight_kg,
    waist: r.waist_cm,
  }))

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">Progress Tracker</h1>
          <p className="text-gray-500">Monitor your fitness journey</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-4 py-2 rounded-lg">
          + Log Measurement
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-gray-400 text-xs mb-1 block">Date</label>
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block">Weight (kg)</label>
              <input type="number" step="0.1" value={form.weight_kg} onChange={e => setForm({ ...form, weight_kg: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block">Waist (cm)</label>
              <input type="number" step="0.1" value={form.waist_cm} onChange={e => setForm({ ...form, waist_cm: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block">Notes</label>
              <input value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-4 py-2 rounded-lg">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="text-gray-400 px-4 py-2">Cancel</button>
          </div>
        </form>
      )}

      {chartData.length > 1 && (
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <h2 className="text-white font-bold mb-4">Weight Progress</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#6b7280" tick={{ fontSize: 12 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }} />
              <Line type="monotone" dataKey="weight" stroke="#f97316" strokeWidth={2} dot={{ fill: '#f97316' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="space-y-3">
        {records.slice().reverse().map(r => (
          <div key={r._id} className="bg-gray-900 rounded-xl p-4 border border-gray-800 flex gap-6">
            <p className="text-gray-500 text-sm w-24">{new Date(r.date).toLocaleDateString()}</p>
            {r.weight_kg && <p className="text-white text-sm">⚖️ {r.weight_kg} kg</p>}
            {r.waist_cm && <p className="text-white text-sm">📏 {r.waist_cm} cm waist</p>}
            {r.notes && <p className="text-gray-400 text-sm">{r.notes}</p>}
          </div>
        ))}
        {records.length === 0 && <p className="text-gray-500">No progress records yet.</p>}
      </div>
    </div>
  )
}