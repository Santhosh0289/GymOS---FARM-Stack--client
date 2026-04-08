import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'member',
    invite_code: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [showInvite, setShowInvite] = useState(false)
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})

  const handleRoleChange = (role) => {
    setForm({ ...form, role, invite_code: '' })
    setShowInvite(role === 'admin')
  }

  const validate = () => {
  const newErrors = {}

  if (!form.name.trim()) {
    newErrors.name = "Name is required"
  } else if (form.name.length < 3) {
    newErrors.name = "Name must be at least 3 characters"
  }

  if (!form.email) {
    newErrors.email = "Email is required"
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    newErrors.email = "Invalid email address"
  }

  if (!form.password) {
    newErrors.password = "Password is required"
  } else if (form.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters"
  }

  if (form.role === "admin" && !form.invite_code) {
    newErrors.invite_code = "Invite code is required for admin"
  }

  setErrors(newErrors)

  return Object.keys(newErrors).length === 0
}

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setError('')
    
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        ...(form.invite_code && { invite_code: form.invite_code })
      }
      await api.post('/api/auth/register', payload)
      setSuccess(true)
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-10 ">
  <div className="flex items-center justify-center gap-3 pr-10">
    <img
      src="/45671-removebg-preview.svg"
      alt="GymOS Icon"
      className="w-24 h-24"
    />

    <h1 className="text-5xl font-black text-orange-400">
      GymOS
    </h1>
  </div>
</div>
        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
          <h2 className="text-xl font-bold text-white mb-6">Create Account</h2>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3 mb-4">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm rounded-lg p-3 mb-4">
              Account created! Redirecting to login...
            </div>
          )}

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Full Name</label>
              <input
                type="text" value={form.name} placeholder="John Doe" required
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
              />
              {errors.name && (
  <p className="text-red-400 text-xs mt-1">{errors.name}</p>
)}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Email</label>
              <input
                type="email" value={form.email} placeholder="you@example.com" required
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
              />
              {errors.email && (
  <p className="text-red-400 text-xs mt-1">{errors.email}</p>
)}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Password</label>
              <input
                type="password" value={form.password} placeholder="Min 8 characters" required
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
              />
              {errors.invite_code && (
  <p className="text-red-400 text-xs mt-1">{errors.invite_code}</p>
)}
            </div>

            {/* Role selector */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Register as</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'member', label: ' Member', desc: 'Join classes & track fitness' },
                  { value: 'trainer', label: ' Trainer', desc: 'Manage classes & clients' },
                  { value: 'admin', label: ' Admin', desc: 'Requires invite code' },
                ].map(r => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => handleRoleChange(r.value)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      form.role === r.value
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                    }`}
                  >
                    <p className="text-white text-sm font-semibold">{r.label}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Invite code — only shown when admin is selected */}
            {showInvite && (
              <div className="border border-orange-500/30 bg-orange-500/5 rounded-xl p-4">
                <label className="block text-sm text-orange-400 mb-1 font-semibold">
                  🔐 Admin Invite Code
                </label>
                <p className="text-gray-500 text-xs mb-2">
                  Contact your gym owner for the invite code
                </p>
                <input
                  type="password"
                  value={form.invite_code}
                  placeholder="Enter invite code"
                  onChange={e => setForm({ ...form, invite_code: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                  required={form.role === 'admin'}
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-orange-500 hover:bg-orange-400 text-white font-bold py-3 rounded-lg transition-colors"
          >
            Create Account
          </button>

          <p className="text-center text-gray-500 text-sm mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-orange-400 hover:underline">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  )
}