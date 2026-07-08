export default function BrowsePage() {
  const categories = [
    { name: 'Pop', icon: '🎤' },
    { name: 'Rock', icon: '🎸' },
    { name: 'Hip-Hop', icon: '🎧' },
    { name: 'Jazz', icon: '🎷' },
    { name: 'Classical', icon: '🎻' },
    { name: 'Electronic', icon: '🎹' },
    { name: 'Country', icon: '🤠' },
    { name: 'Soul', icon: '💿' },
    { name: 'Latin', icon: '🎺' },
    { name: 'Folk', icon: '🪕' },
    { name: 'Metal', icon: '⚡' },
    { name: 'Indie', icon: '🎼' },
  ]

  return (
    <div className="space-y-8 pb-40">
      <div>
        <h1 className="text-4xl font-bold mb-2">Browse All</h1>
        <p className="text-gray-400">Explore music by genre and mood</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div
            key={category.name}
            className="card group h-32 flex flex-col justify-center items-center text-center hover:scale-105 transition-transform"
          >
            <div className="text-5xl mb-3">{category.icon}</div>
            <h3 className="text-2xl font-bold">{category.name}</h3>
          </div>
        ))}
      </div>

      <section className="space-y-4 pt-8">
        <h2 className="text-3xl font-bold">Curated Playlists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="card">
              <div className="w-full aspect-square bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg mb-4 flex items-center justify-center text-4xl">
                🎵
              </div>
              <h3 className="font-semibold truncate">Curated Playlist {i}</h3>
              <p className="text-sm text-gray-400 truncate">by TUFFUNE</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
