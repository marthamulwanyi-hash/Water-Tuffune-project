export default function HomePage() {
  return (
    <div className="space-y-8 pb-40">
      {/* Welcome Section */}
      <section className="space-y-4">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-500 bg-clip-text text-transparent">
          Welcome to TUFFUNE
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl">
          Discover, stream, and share your favorite music with millions of listeners worldwide.
        </p>
        <div className="flex gap-4 pt-4">
          <button className="btn-primary">Start Exploring</button>
          <button className="btn-secondary">Learn More</button>
        </div>
      </section>

      {/* Featured Playlists */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold">Featured This Week</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card group">
              <div className="w-full aspect-square bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg mb-4 flex items-center justify-center text-4xl group-hover:scale-105 transition-transform">
                🎵
              </div>
              <h3 className="font-semibold truncate">Playlist {i}</h3>
              <p className="text-sm text-gray-400 truncate">by TUFFUNE</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Songs */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold">Popular Right Now</h2>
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

      {/* New Releases */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold">New Releases</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card text-center">
              <div className="w-full aspect-square bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg mb-3 flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
                🎵
              </div>
              <h3 className="font-semibold text-sm truncate">Album {i}</h3>
              <p className="text-xs text-gray-400 truncate">Artist</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
