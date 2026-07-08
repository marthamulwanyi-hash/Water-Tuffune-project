import { useState, useEffect } from 'react'
import { Song } from '../types'

export const useCurrentSong = () => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const play = (song: Song) => {
    setCurrentSong(song)
    setIsPlaying(true)
  }

  const pause = () => {
    setIsPlaying(false)
  }

  const resume = () => {
    setIsPlaying(true)
  }

  return {
    currentSong,
    isPlaying,
    play,
    pause,
    resume,
  }
}

export const useAudio = (url: string) => {
  const [audio] = useState(new Audio(url))
  const [isPlaying, setIsPlaying] = useState(false)

  const play = () => {
    audio.play()
    setIsPlaying(true)
  }

  const pause = () => {
    audio.pause()
    setIsPlaying(false)
  }

  useEffect(() => {
    return () => {
      audio.pause()
    }
  }, [audio])

  return { isPlaying, play, pause }
}
