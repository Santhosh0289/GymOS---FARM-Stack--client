import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function ManageMemberships() {
  const [plans, setPlans] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', price: '', duration_days: '', features: '' })

  const load = () => api.get('/api/memberships/').then(r => setPlans(r.data))
  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    await api.post('/api/memberships/', {
      ...form,
      price: +form.price,
      duration_days: +form.duration_days,
      features: form.features.split(',').map(f => f.trim()).filter(Boolean)
    })
    setShowForm(false)
    load()
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">Membership Plans</h1>
          <p className="text-gray-500">Create and manage subscription tiers</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-4 py-2 rounded-lg">+ New Plan</button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8 grid grid-cols-2 gap-4">
          {[['name', 'Plan Name'], ['description', 'Description'], ['price', 'Price (₹)'], ['duration_days', 'Duration (days)']].map(([k, ph]) => (
            <div key={k}>
              <label className="text-gray-400 text-xs mb-1 block">{ph}</label>
              <input value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} placeholder={ph} required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" />
            </div>
          ))}
          <div className="col-span-2">
            <label className="text-gray-400 text-xs mb-1 block">Features (comma separated)</label>
            <input value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} placeholder="Unlimited classes, Pool access, Locker"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" />
          </div>
          <div className="col-span-2 flex gap-3">
            <button type="submit" className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-4 py-2 rounded-lg">Create Plan</button>
            <button type="button" onClick={() => setShowForm(false)} className="text-gray-400 px-4 py-2">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map(p => (
          <div key={p._id} className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h3 className="text-white font-bold text-lg">{p.name}</h3>
            <p className="text-3xl font-black text-orange-400 mt-2">₹{p.price}</p>
            <p className="text-gray-500 text-sm">{p.duration_days} days</p>
            <ul className="mt-4 space-y-1">
              {p.features?.map((f, i) => <li key={i} className="text-gray-400 text-sm">✓ {f}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}