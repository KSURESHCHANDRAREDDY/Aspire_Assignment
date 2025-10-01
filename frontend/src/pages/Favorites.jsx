import { useEffect, useState } from 'react'
import api from '../services/api'
import CollegeCard from '../components/CollegeCard'

const USER = 'demo-user'

export default function Favorites() {
  const [favorites, setFavorites] = useState([])

  async function load() {
    const res = await api.get('/favorites', { params: { user: USER } })
    setFavorites(res.data)
  }

  useEffect(() => {
    load()
  }, [])

  async function removeFavorite(id) {
    await api.delete(`/favorites/${id}`)
    setFavorites(f => f.filter(x => x._id !== id))
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Your Favorites</h2>
      {favorites.length === 0 && (
        <div className="p-6 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded">
          No favorites yet.
        </div>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {favorites.map(f => (
          <CollegeCard
            key={f._id}
            college={f.college}
            onFavorite={() => {}}
            isFavorite={f}
            onRemoveFavorite={removeFavorite}
          />
        ))}
      </div>
    </div>
  )
}
