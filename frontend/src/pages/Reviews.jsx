import { useEffect, useState } from 'react'
import api from '../services/api'

const USER = 'demo-user'

export default function Reviews() {
  const [colleges, setColleges] = useState([])
  const [reviews, setReviews] = useState([])
  const [form, setForm] = useState({ college: '', rating: 5, comment: '' })

  useEffect(() => {
    async function load() {
      const [cRes, rRes] = await Promise.all([
        api.get('/colleges'),
        api.get('/reviews')
      ])
      setColleges(cRes.data)
      setReviews(rRes.data)
    }
    load()
  }, [])

  async function submit(e) {
    e.preventDefault()
    if (!form.college) return
    const res = await api.post('/reviews', { ...form, user: USER })
    setReviews(r => [res.data, ...r])
    setForm({ college: '', rating: 5, comment: '' })
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={submit} className="bg-white dark:bg-gray-800 p-4 rounded border border-gray-200 dark:border-gray-700 space-y-3">
        <h2 className="text-lg font-semibold">Add Review</h2>
        <select
          className="w-full px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
          value={form.college}
          onChange={(e) => setForm(f => ({ ...f, college: e.target.value }))}
        >
          <option value="">Select College</option>
          {colleges.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input
          type="number"
          min={1}
          max={5}
          className="w-full px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
          value={form.rating}
          onChange={(e) => setForm(f => ({ ...f, rating: Number(e.target.value) }))}
        />
        <textarea
          className="w-full px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
          placeholder="Your comment"
          value={form.comment}
          onChange={(e) => setForm(f => ({ ...f, comment: e.target.value }))}
        />
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">Submit</button>
      </form>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Recent Reviews</h2>
        {reviews.map(r => (
          <div key={r._id} className="bg-white dark:bg-gray-800 p-4 rounded border border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-500">{r.user} on {r.college?.name ?? ''}</div>
            <div>Rating: {r.rating} ⭐</div>
            <div className="text-gray-700 dark:text-gray-200">{r.comment}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
