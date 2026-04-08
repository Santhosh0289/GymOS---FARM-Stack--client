import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { useAuth } from '../../context/AuthContext'

export default function MemberDashboard() {
  const { user } = useAuth()
  const [subscription, setSubscription] = useState(null)
  const [workouts, setWorkouts] = useState([])

  useEffect(() => {
    api.get('/api/memberships/my-subscription').then(r => setSubscription(r.data)).catch(() => {})
    api.get('/api/workouts/').then(r => setWorkouts(r.data)).catch(() => {})
  }, [])

  const daysLeft = subscription
    ? Math.max(0, Math.floor((new Date(subscription.end_date) - new Date()) / 86400000))
    : null

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-white mb-2">Welcome back, {user?.name?.split(' ')[0]} </h1>
      <p className="text-gray-500 mb-8">Here's your fitness overview</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-500 text-sm">Membership</p>
          {subscription ? (
            <>
              <p className="text-2xl font-bold text-white mt-1">{daysLeft} days left</p>
              <p className="text-orange-400 text-sm mt-1">{subscription.membership?.name || 'Active Plan'}</p>
            </>
          ) : (
            <p className="text-gray-400 mt-1">No active plan</p>
          )}
        </div>
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-500 text-sm">Workouts Logged</p>
          <p className="text-2xl font-bold text-white mt-1">{workouts.length}</p>
          <p className="text-green-400 text-sm mt-1">Total sessions</p>
        </div>
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-500 text-sm">This Week</p>
          <p className="text-2xl font-bold text-white mt-1">
            {workouts.filter(w => new Date(w.date) > new Date(Date.now() - 7 * 86400000)).length}
          </p>
          <p className="text-blue-400 text-sm mt-1">Workouts this week</p>
        </div>
      </div>
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">Recent Workouts</h2>
        {workouts.length === 0 ? (
          <p className="text-gray-500">No workouts logged yet. Start tracking!</p>
        ) : (
          <div className="space-y-3">
            {workouts.slice(0, 5).map(w => (
              <div key={w._id} className="flex justify-between items-center py-2 border-b border-gray-800">
                <div>
                  <p className="text-white font-medium">{w.title}</p>
                  <p className="text-gray-500 text-sm">{w.exercises?.length || 0} exercises</p>
                </div>
                <p className="text-gray-400 text-sm">{new Date(w.date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}