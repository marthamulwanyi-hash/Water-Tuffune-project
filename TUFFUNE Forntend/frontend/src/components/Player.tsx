import { useState } from 'react'

export default function Player() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-gray-950 to-gray-900 border-t border-gray-800 px-6 py-4">
      {/* Progress Bar */}
      <div className="mb-4 flex items-center gap-2">
        <span className="text-xs text-gray-500">0:00</span>
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
          className="flex-1 h-1 bg-gray-700 rounded-full cursor-pointer accent-primary-600"
        />
        <span className="text-xs text-gray-500">3:45</span>
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-between">
        {/* Now Playing Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">Now Playing Track</p>
          <p className="text-xs text-gray-400 truncate">Artist Name</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 px-6">
          <button className="text-gray-400 hover:text-white transition-colors">
            🔀
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            ⏮️
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors text-lg"
          >
            {isPlaying ? '⏸' : '▶️'}
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            ⏭️
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            🔁
          </button>
        </div>

        {/* Volume */}
        <div className="flex-1 flex items-center justify-end gap-2">
          <span className="text-sm">🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="70"
            className="w-24 h-1 bg-gray-700 rounded-full cursor-pointer accent-primary-600"
          />
        </div>
      </div>
    </div>
  )
}
