import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function Schedule() {
  const [classes, setClasses] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', category: 'cardio', start_time: '', end_time: '', capacity: 20, location: '', description: '' })

  const load = () => api.get('/api/classes/').then(r => setClasses(r.data))
  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    await api.post('/api/classes/', { ...form, capacity: +form.capacity })
    setShowForm(false)
    load()
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">My Schedule</h1>
          <p className="text-gray-500">Manage your classes</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-4 py-2 rounded-lg">+ Create Class</button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8 grid grid-cols-2 gap-4">
          {[['name', 'Class Name', 'text'], ['location', 'Location', 'text'], ['capacity', 'Capacity', 'number']].map(([k, ph, type]) => (
            <div key={k}>
              <label className="text-gray-400 text-xs mb-1 block">{ph}</label>
              <input type={type} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" required />
            </div>
          ))}
          <div>
            <label className="text-gray-400 text-xs mb-1 block">Category</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500">
              {['cardio', 'yoga', 'strength', 'hiit', 'pilates', 'dance'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-gray-400 text-xs mb-1 block">Start Time</label>
            <input type="datetime-local" value={form.start_time} onChange={e => setForm({ ...form, start_time: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" required />
          </div>
          <div>
            <label className="text-gray-400 text-xs mb-1 block">End Time</label>
            <input type="datetime-local" value={form.end_time} onChange={e => setForm({ ...form, end_time: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" required />
          </div>
          <div className="col-span-2 flex gap-3">
            <button type="submit" className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-4 py-2 rounded-lg">Create</button>
            <button type="button" onClick={() => setShowForm(false)} className="text-gray-400 px-4 py-2">Cancel</button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {classes.map(c => (
          <div key={c._id} className="bg-gray-900 rounded-2xl p-5 border border-gray-800 flex justify-between items-center">
            <div>
              <h3 className="text-white font-bold">{c.name}</h3>
              <p className="text-gray-500 text-sm">{new Date(c.start_time).toLocaleString()} · {c.location}</p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">{c.category}</span>
              <p className="text-gray-400 text-sm mt-1">{c.enrolled_count}/{c.capacity} enrolled</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}