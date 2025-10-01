import { Link, NavLink } from 'react-router-dom'

export default function Navbar({ dark, setDark }) {
  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive ? 'bg-indigo-600 text-white' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
    }`

  return (
    <nav className="bg-white/80 dark:bg-gray-950/60 backdrop-blur sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded grid place-items-center text-white font-bold">C</div>
              <span className="font-semibold text-gray-900 dark:text-gray-50">College Dashboard</span>
            </Link>
          </div>
          <div className="flex items-center gap-1">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/colleges" className={navLinkClass}>Colleges</NavLink>
            <NavLink to="/reviews" className={navLinkClass}>Reviews</NavLink>
            <NavLink to="/favorites" className={navLinkClass}>Favorites</NavLink>
            <NavLink to="/logout" className={navLinkClass}>Logout</NavLink>
            <button
              onClick={() => setDark(d => !d)}
              className="ml-2 px-3 py-2 rounded-md text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
            >
              {dark ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
