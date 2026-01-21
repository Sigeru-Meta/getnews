export * from './news'
export * from './alert'

export interface ApiResponse<T> {
  code: number
  message?: string
  data: T
}

export interface User {
  id: string
  username: string
  email: string
  role: 'admin' | 'analyst' | 'viewer'
  avatar?: string
}

export interface DataSource {
  id: string
  name: string
  url: string
  type: 'rss' | 'api' | 'scraper'
  category: string
  country: string
  language: string
  enabled: boolean
  lastFetchAt?: string
  fetchInterval: number
  status: 'active' | 'error' | 'disabled'
  errorMessage?: string
}
