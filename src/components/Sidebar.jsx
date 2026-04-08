import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const memberLinks = [
  { to: '/member', label: ' Dashboard' },
  { to: '/member/classes', label: ' Classes' },
  { to: '/member/bookings', label: ' My Bookings' },
  { to: '/member/workouts', label: ' Workout Log' },
  { to: '/member/progress', label: ' Progress' },
]

const trainerLinks = [
  { to: '/trainer', label: ' Dashboard' },
  { to: '/trainer/clients', label: ' My Clients' },
  { to: '/trainer/schedule', label: ' Schedule' },
]

const adminLinks = [
  { to: '/admin', label: ' Dashboard' },
  { to: '/admin/members', label: ' Members' },
  { to: '/admin/trainers', label: ' Trainers' },
  { to: '/admin/memberships', label: ' Memberships' },
  { to: '/admin/reports', label: ' Reports' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const links = user?.role === 'admin' ? adminLinks : user?.role === 'trainer' ? trainerLinks : memberLinks

  return (
    <div className="w-64 min-h-screen bg-gray-900 border-r border-gray-800 flex flex-col">
      <div className="p-6 border-b border-gray-800">
  <div className="flex items-center gap-3">
    <img
      src="/45671-removebg-preview.svg"
      alt="User Icon"
      className="w-12 h-12"   
    />
    
    <h1 className="text-2xl font-black text-orange-400 tracking-tight">
      GymOS
    </h1>
  </div>

  <p className="text-xs text-gray-500 mt-1 capitalize">
    {user?.role} Portal
  </p>
</div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to.split('/').length === 2}
            className={({ isActive }) =>
              `block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-800">
        <p className="text-xs text-gray-500 mb-2">Signed in as</p>
        <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
        <button
          onClick={() => { logout(); navigate('/login') }}
          className="mt-3 w-full text-xs text-red-400 hover:text-red-300 text-left"
        >
          → Sign out
        </button>
      </div>
    </div>
  )
}