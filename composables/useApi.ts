const BASE = 'https://api.cms.reearth.io/api/p/user-001/library'

export interface Book {
  id: string
  title: string
  slug: string
  isbn: string
  language: string
  'page-count': number
  'published-date': string
  synopsis: string
  status: string
  'cover-image'?: { type: string; id: string; url: string }
  author: Author
  genre: Genre
  publisher: Publisher
}

export interface Author {
  id: string
  name: string
  slug: string
  bio: string
  'birth-date': string
  nationality: string
}

export interface Genre {
  id: string
  name: string
  slug: string
  description: string
  'parent-genre'?: Genre
}

export interface Publisher {
  id: string
  name: string
  country: string
  'founded-year': number
}

export interface Asset {
  id: string
  url: string
  contentType: string
}

async function fetchAll<T>(endpoint: string): Promise<T[]> {
  const res = await fetch(`${BASE}/${endpoint}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.results ?? []
}

export const useBooks = () => fetchAll<Book>('book')
export const useAuthors = () => fetchAll<Author>('author')
export const useGenres = () => fetchAll<Genre>('genre')
export const usePublishers = () => fetchAll<Publisher>('publisher')
export const useAssets = () => fetchAll<Asset>('assets')
