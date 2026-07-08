import { useSearchParams } from 'react-router-dom'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  return (
    <div className="space-y-8 pb-40">
      <div>
        <h1 className="text-4xl font-bold mb-2">Search Results</h1>
        <p className="text-gray-400">Results for "{query}"</p>
      </div>

      {/* Top Result */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Top Result</h2>
        <div className="card p-6 bg-gradient-to-br from-primary-600/20 to-accent-500/20">
          <div className="w-24 h-24 bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg mb-4 flex items-center justify-center text-4xl">
            🎵
          </div>
          <h3 className="text-2xl font-bold mb-2">Artist Name</h3>
          <p className="text-gray-400 mb-4">Artist • 2.5M monthly listeners</p>
          <button className="btn-primary">Follow</button>
        </div>
      </section>

      {/* Songs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Songs</h2>
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="card flex items-center justify-between p-4">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-500 rounded text-xl flex items-center justify-center">
                  🎵
                </div>
                <div className="flex-1">
                  <p className="font-semibold">Song Title {i}</p>
                  <p className="text-sm text-gray-400">Artist Name</p>
                </div>
              </div>
              <div className="text-gray-400">3:45</div>
            </div>
          ))}
        </div>
      </section>

      {/* Artists */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Artists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card text-center">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary-600 to-accent-500 rounded-full mb-4 flex items-center justify-center text-3xl">
                👤
              </div>
              <h3 className="font-semibold mb-2">Artist {i}</h3>
              <p className="text-xs text-gray-400 mb-4">Artist</p>
              <button className="btn-secondary w-full">Follow</button>
            </div>
          ))}
        </div>
      </section>

      {/* Albums */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Albums</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card">
              <div className="w-full aspect-square bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg mb-3 flex items-center justify-center text-3xl">
                🎵
              </div>
              <h3 className="font-semibold text-sm truncate">Album {i}</h3>
              <p className="text-xs text-gray-400 truncate">2024</p>
            </div>
          ))}
        </div>
      </section>

      {/* Playlists */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Playlists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card">
              <div className="w-full aspect-square bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg mb-3 flex items-center justify-center text-3xl">
                🎵
              </div>
              <h3 className="font-semibold truncate">Playlist {i}</h3>
              <p className="text-xs text-gray-400 truncate">by TUFFUNE</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
