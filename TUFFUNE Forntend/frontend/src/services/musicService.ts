import axios from 'axios'
import { Song, Playlist, Artist, Album } from '../types'

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.tuffune.com'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
})

export const musicService = {
  // Songs
  async getSongs(): Promise<Song[]> {
    const response = await apiClient.get('/songs')
    return response.data
  },

  async searchSongs(query: string): Promise<Song[]> {
    const response = await apiClient.get('/songs/search', { params: { q: query } })
    return response.data
  },

  // Playlists
  async getPlaylists(): Promise<Playlist[]> {
    const response = await apiClient.get('/playlists')
    return response.data
  },

  async getPlaylist(id: string): Promise<Playlist> {
    const response = await apiClient.get(`/playlists/${id}`)
    return response.data
  },

  async createPlaylist(title: string, description: string): Promise<Playlist> {
    const response = await apiClient.post('/playlists', { title, description })
    return response.data
  },

  // Artists
  async getArtists(): Promise<Artist[]> {
    const response = await apiClient.get('/artists')
    return response.data
  },

  async getArtist(id: string): Promise<Artist> {
    const response = await apiClient.get(`/artists/${id}`)
    return response.data
  },

  // Albums
  async getAlbums(): Promise<Album[]> {
    const response = await apiClient.get('/albums')
    return response.data
  },

  async getAlbum(id: string): Promise<Album> {
    const response = await apiClient.get(`/albums/${id}`)
    return response.data
  },

  // Search
  async search(query: string) {
    const response = await apiClient.get('/search', { params: { q: query } })
    return response.data
  },
}
