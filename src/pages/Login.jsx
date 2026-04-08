import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const form = new FormData()
      form.append('username', email)
      form.append('password', password)
      const res = await api.post('/api/auth/login', form)
      login(res.data.access_token, res.data.role, res.data.name)
      const role = res.data.role
      navigate(role === 'admin' ? '/admin' : role === 'trainer' ? '/trainer' : '/member')
    } catch {
      setError('Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
  <div className="flex items-center justify-center gap-3 pr-16.5">
    <img
      src="/45671-removebg-preview.svg"
      alt="GymOS Icon"
      className="w-24 h-24 "   
    />

    <h1 className="text-5xl font-black text-orange-400">
      GymOS
    </h1>
  </div>

  <p className="text-gray-500 mt-2">
    Your fitness management system
  </p>
</div>
        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
          <h2 className="text-xl font-bold text-white mb-6">Sign In</h2>
          {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3 mb-4">{error}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                placeholder="you@example.com" required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Password</label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                placeholder="••••••••" required
              />
            </div>
          </div>
          <button
            type="submit" disabled={loading}
            className="mt-6 w-full bg-orange-500 hover:bg-orange-400 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          <p className="text-center text-gray-500 text-sm mt-4">
            No account? <Link to="/register" className="text-orange-400 hover:underline">Register</Link>
          </p>
        </form>
      </div>
    </div>
  )
}