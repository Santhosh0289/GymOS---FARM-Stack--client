import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Register from './pages/Register'
import MemberDashboard from './pages/member/MemberDashboard'
import Classes from './pages/member/Classes'
import MyBookings from './pages/member/MyBookings'
import WorkoutLog from './pages/member/WorkoutLog'
import Progress from './pages/member/Progress'
import TrainerDashboard from './pages/trainer/TrainerDashboard'
import MyClients from './pages/trainer/MyClients'
import Schedule from './pages/trainer/Schedule'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageMembers from './pages/admin/ManageMembers'
import ManageTrainers from './pages/admin/ManageTrainers'
import ManageMemberships from './pages/admin/ManageMemberships'
import Reports from './pages/admin/Reports'

function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Member Routes */}
          <Route path="/member" element={<ProtectedRoute allowedRoles={['member']}><AppLayout><MemberDashboard /></AppLayout></ProtectedRoute>} />
          <Route path="/member/classes" element={<ProtectedRoute allowedRoles={['member']}><AppLayout><Classes /></AppLayout></ProtectedRoute>} />
          <Route path="/member/bookings" element={<ProtectedRoute allowedRoles={['member']}><AppLayout><MyBookings /></AppLayout></ProtectedRoute>} />
          <Route path="/member/workouts" element={<ProtectedRoute allowedRoles={['member']}><AppLayout><WorkoutLog /></AppLayout></ProtectedRoute>} />
          <Route path="/member/progress" element={<ProtectedRoute allowedRoles={['member']}><AppLayout><Progress /></AppLayout></ProtectedRoute>} />

          {/* Trainer Routes */}
          <Route path="/trainer" element={<ProtectedRoute allowedRoles={['trainer']}><AppLayout><TrainerDashboard /></AppLayout></ProtectedRoute>} />
          <Route path="/trainer/clients" element={<ProtectedRoute allowedRoles={['trainer']}><AppLayout><MyClients /></AppLayout></ProtectedRoute>} />
          <Route path="/trainer/schedule" element={<ProtectedRoute allowedRoles={['trainer']}><AppLayout><Schedule /></AppLayout></ProtectedRoute>} />
3

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AppLayout><AdminDashboard /></AppLayout></ProtectedRoute>} />
          <Route path="/admin/members" element={<ProtectedRoute allowedRoles={['admin']}><AppLayout><ManageMembers /></AppLayout></ProtectedRoute>} />
          <Route path="/admin/trainers" element={<ProtectedRoute allowedRoles={['admin']}><AppLayout><ManageTrainers /></AppLayout></ProtectedRoute>} />
          <Route path="/admin/memberships" element={<ProtectedRoute allowedRoles={['admin']}><AppLayout><ManageMemberships /></AppLayout></ProtectedRoute>} />
          <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><AppLayout><Reports /></AppLayout></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}