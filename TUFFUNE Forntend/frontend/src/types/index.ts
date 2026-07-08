export interface Song {
  id: string
  title: string
  artist: string
  album: string
  duration: number
  coverUrl: string
}

export interface Playlist {
  id: string
  title: string
  description: string
  coverUrl: string
  songs: Song[]
  followers: number
}

export interface Artist {
  id: string
  name: string
  imageUrl: string
  followers: number
  monthlyListeners: number
}

export interface Album {
  id: string
  title: string
  artist: string
  releaseDate: string
  coverUrl: string
  songs: Song[]
}
