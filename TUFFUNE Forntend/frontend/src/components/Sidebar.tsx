import { Link, useLocation } from 'react-router-dom'

export default function Sidebar() {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/browse', label: 'Browse', icon: '📚' },
    { path: '/search', label: 'Search', icon: '🔍' },
  ]

  return (
    <aside className="w-64 bg-gray-950/80 backdrop-blur-sm border-r border-gray-800 p-6 flex flex-col overflow-y-auto">
      {/* Logo */}
      <div className="mb-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg flex items-center justify-center font-bold text-lg">
            T
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            TUFFUNE
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-8">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive(item.path)
                ? 'bg-primary-600 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Playlists Section */}
      <div className="mb-6">
        <h3 className="text-xs uppercase font-semibold text-gray-500 mb-3">Your Playlists</h3>
        <div className="space-y-2">
          <div className="px-4 py-2 text-sm text-gray-400 hover:text-white cursor-pointer transition-colors truncate">
            Favorites
          </div>
          <div className="px-4 py-2 text-sm text-gray-400 hover:text-white cursor-pointer transition-colors truncate">
            Recently Played
          </div>
          <div className="px-4 py-2 text-sm text-gray-400 hover:text-white cursor-pointer transition-colors truncate">
            Discover Weekly
          </div>
        </div>
      </div>

      {/* Create Playlist */}
      <button className="w-full px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors mb-auto">
        + Create Playlist
      </button>
    </aside>
  )
}
