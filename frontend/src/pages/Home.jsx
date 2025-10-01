import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl md:text-5xl font-bold">Welcome to the College Dashboard</h1>
      <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        Browse colleges, filter by location, course, and fee, add your favorites, and share reviews.
      </p>
      <Link to="/colleges" className="inline-block mt-8 px-6 py-3 bg-indigo-600 text-white rounded-md">Get Started</Link>
    </div>
  )
}
