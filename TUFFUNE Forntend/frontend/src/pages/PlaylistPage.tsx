import { useParams } from 'react-router-dom'

export default function PlaylistPage() {
  const { id } = useParams()

  return (
    <div className="space-y-6 pb-40">
      {/* Playlist Header */}
      <div className="flex gap-6">
        <div className="w-48 h-48 bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg flex items-center justify-center text-6xl flex-shrink-0">
          🎵
        </div>
        <div className="flex flex-col justify-end">
          <span className="badge mb-4">Public Playlist</span>
          <h1 className="text-5xl font-bold mb-4">Playlist #{id}</h1>
          <p className="text-gray-400 mb-6">Created by <span className="text-white font-semibold">TUFFUNE</span></p>
          <div className="flex gap-4">
            <button className="btn-primary">Play</button>
            <button className="btn-secondary">❤️ Save</button>
            <button className="btn-secondary">⋯</button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-3xl font-bold">87</p>
          <p className="text-gray-400 text-sm">Songs</p>
        </div>
        <div>
          <p className="text-3xl font-bold">5h 23m</p>
          <p className="text-gray-400 text-sm">Duration</p>
        </div>
        <div>
          <p className="text-3xl font-bold">12.5K</p>
          <p className="text-gray-400 text-sm">Followers</p>
        </div>
      </div>

      {/* Song List */}
      <div className="space-y-2">
        <div className="flex items-center text-gray-400 text-sm font-semibold px-4 py-2 border-b border-gray-800">
          <div className="w-8 text-center">#</div>
          <div className="flex-1 ml-4">Title</div>
          <div className="w-32">Artist</div>
          <div className="w-24 text-right">Duration</div>
        </div>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <div key={i} className="card flex items-center p-4 hover:bg-gray-800/80">
            <div className="w-8 text-center text-gray-400">{i}</div>
            <div className="flex items-center gap-3 flex-1 ml-4">
              <div className="w-10 h-10 bg-gray-700 rounded text-sm flex items-center justify-center">
                🎵
              </div>
              <div>
                <p className="font-semibold">Song {i}</p>
                <p className="text-xs text-gray-400">feat. Artist</p>
              </div>
            </div>
            <div className="w-32 text-gray-400">Artist Name</div>
            <div className="w-24 text-right text-gray-400">3:45</div>
          </div>
        ))}
      </div>
    </div>
  )
}
