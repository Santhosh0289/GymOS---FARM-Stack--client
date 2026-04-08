import { useEffect, useState } from 'react'
import api from '../../api/axios'

const emptyExercise = { name: '', sets: '', reps: '', weight_kg: '', duration_minutes: '', notes: '' }

export default function WorkoutLog() {
  const [workouts, setWorkouts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', date: new Date().toISOString().slice(0, 10), exercises: [{ ...emptyExercise }], notes: '' })

  const load = () => api.get('/api/workouts/').then(r => setWorkouts(r.data))
  useEffect(() => { load() }, [])

  const addExercise = () => setForm({ ...form, exercises: [...form.exercises, { ...emptyExercise }] })

  const updateExercise = (i, key, val) => {
    const exs = [...form.exercises]
    exs[i][key] = val
    setForm({ ...form, exercises: exs })
  }

  const submit = async (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      exercises: form.exercises.map(ex => ({
        ...ex,
        sets: ex.sets ? +ex.sets : null,
        reps: ex.reps ? +ex.reps : null,
        weight_kg: ex.weight_kg ? +ex.weight_kg : null,
        duration_minutes: ex.duration_minutes ? +ex.duration_minutes : null,
      }))
    }
    await api.post('/api/workouts/', payload)
    setShowForm(false)
    setForm({ title: '', date: new Date().toISOString().slice(0, 10), exercises: [{ ...emptyExercise }], notes: '' })
    load()
  }

  const deleteWorkout = async (id) => {
    await api.delete(`/api/workouts/${id}`)
    load()
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">Workout Log</h1>
          <p className="text-gray-500">Track your training sessions</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-4 py-2 rounded-lg">
          + Log Workout
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
          <h2 className="text-white font-bold text-lg mb-4">New Workout</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="Workout title" required
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" />
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500" />
          </div>
          <h3 className="text-gray-400 text-sm font-semibold mb-3">EXERCISES</h3>
          {form.exercises.map((ex, i) => (
            <div key={i} className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-2">
              {[['name', 'Exercise name'], ['sets', 'Sets'], ['reps', 'Reps'], ['weight_kg', 'Weight (kg)'], ['duration_minutes', 'Duration (min)'], ['notes', 'Notes']].map(([k, ph]) => (
                <input key={k} value={ex[k]} onChange={e => updateExercise(i, k, e.target.value)}
                  placeholder={ph}
                  className="bg-gray-800 border border-gray-700 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-orange-500" />
              ))}
            </div>
          ))}
          <button type="button" onClick={addExercise} className="text-orange-400 text-sm hover:underline mt-1">+ Add Exercise</button>
          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-4 py-2 rounded-lg">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white px-4 py-2">Cancel</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {workouts.map(w => (
          <div key={w._id} className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white font-bold text-lg">{w.title}</h3>
                <p className="text-gray-500 text-sm">{new Date(w.date).toLocaleDateString()} · {w.exercises?.length || 0} exercises</p>
              </div>
              <button onClick={() => deleteWorkout(w._id)} className="text-red-500 hover:text-red-400 text-xs">Delete</button>
            </div>
            {w.exercises?.length > 0 && (
              <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-2">
                {w.exercises.slice(0, 6).map((ex, i) => (
                  <div key={i} className="bg-gray-800 rounded-lg px-3 py-2 text-sm">
                    <p className="text-white font-medium">{ex.name}</p>
                    <p className="text-gray-400">{[ex.sets && `${ex.sets}x${ex.reps}`, ex.weight_kg && `${ex.weight_kg}kg`].filter(Boolean).join(' · ')}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {workouts.length === 0 && <p className="text-gray-500">No workouts yet. Log your first session!</p>}
      </div>
    </div>
  )
}