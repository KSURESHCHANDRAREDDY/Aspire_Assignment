export default function CollegeCard({ college, onFavorite, isFavorite, onRemoveFavorite }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <img src={college.image} alt={college.name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{college.name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">{college.location} • {college.course}</p>
        <p className="mt-1">Fee: ₹{college.fee.toLocaleString()}</p>
        <p className="text-sm">Rating: {college.rating ?? 0} ⭐</p>
        <div className="mt-3 flex gap-2">
          {!isFavorite ? (
            <button onClick={() => onFavorite(college)} className="px-3 py-2 bg-yellow-500 text-white rounded">Add to Favorites ⭐</button>
          ) : (
            <button onClick={() => onRemoveFavorite(isFavorite._id)} className="px-3 py-2 bg-red-600 text-white rounded">Remove Favorite</button>
          )}
        </div>
      </div>
    </div>
  )
}
