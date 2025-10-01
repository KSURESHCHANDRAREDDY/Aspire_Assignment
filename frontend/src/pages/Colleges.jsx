import { useEffect, useMemo, useState } from 'react'
import api from '../services/api'
import Filters from '../components/Filters'
import CollegeCard from '../components/CollegeCard'

const USER = 'demo-user' // placeholder user id/name

export default function Colleges() {
  const [colleges, setColleges] = useState([])
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({ location: '', course: '', minFee: '', maxFee: '', search: '', sort: '' })

  const params = useMemo(() => {
    const p = {}
    if (filters.location) p.location = filters.location
    if (filters.course) p.course = filters.course
    if (filters.minFee) p.minFee = filters.minFee
    if (filters.maxFee) p.maxFee = filters.maxFee
    if (filters.search) p.search = filters.search
    if (filters.sort) p.sort = filters.sort
    return p
  }, [filters])

  async function fetchColleges() {
    try {
      setLoading(true)
      setError('')
      const res = await api.get('/colleges', { params })
      setColleges(res.data)
    } catch (e) {
      setError('Failed to load colleges')
    } finally {
      setLoading(false)
    }
  }

  async function fetchFavorites() {
    try {
      const res = await api.get('/favorites', { params: { user: USER } })
      setFavorites(res.data)
    } catch {}
  }

  useEffect(() => {
    fetchColleges()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)])

  useEffect(() => {
    fetchFavorites()
  }, [])

  const mapFavoriteByCollege = useMemo(() => {
    const map = new Map()
    favorites.forEach(f => map.set(f.college._id, f))
    return map
  }, [favorites])

  async function addFavorite(college) {
    const res = await api.post('/favorites', { user: USER, college: college._id })
    setFavorites(f => [res.data, ...f])
  }

  async function removeFavorite(favoriteId) {
    await api.delete(`/favorites/${favoriteId}`)
    setFavorites(f => f.filter(x => x._id !== favoriteId))
  }

  return (
    <div className="space-y-4">
      <Filters filters={filters} setFilters={setFilters} onApply={fetchColleges} />

      {loading && <p>Loading colleges...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && colleges.length === 0 && (
        <div className="p-6 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded">
          No colleges match the current filters/search.
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {colleges.map(c => (
          <CollegeCard
            key={c._id}
            college={c}
            onFavorite={addFavorite}
            onRemoveFavorite={removeFavorite}
            isFavorite={mapFavoriteByCollege.get(c._id)}
          />
        ))}
      </div>
    </div>
  )
}
