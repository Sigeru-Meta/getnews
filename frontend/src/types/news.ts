export interface NewsLocation {
  lat: number
  lng: number
  name: string
  country: string
  countryCode?: string
}

export type NewsCategory = 'military' | 'political' | 'economic' | 'technology' | 'other'
export type NewsImportance = 'critical' | 'high' | 'medium' | 'low'
export type NewsRegion = 'asia-pacific' | 'europe' | 'middle-east' | 'americas' | 'africa' | 'global'

export interface NewsItem {
  id: string
  title: string
  titleCn: string
  summary: string
  summaryCn: string
  content?: string
  contentCn?: string
  location: NewsLocation
  category: NewsCategory
  importance: NewsImportance
  region: NewsRegion
  source: string
  sourceUrl: string
  originalUrl: string
  author?: string
  publishedAt: string
  createdAt: string
  updatedAt: string
  imageUrl?: string
  tags?: string[]
  aiSummary?: string
  relatedNewsIds?: string[]
}

export interface NewsCluster {
  id: string
  lat: number
  lng: number
  count: number
  importance: NewsImportance
  newsIds: string[]
}

export interface NewsFilters {
  category: NewsCategory[]
  region: NewsRegion[]
  source: string[]
  importance: NewsImportance[]
  dateRange: [string, string] | null
  keyword: string
}

export interface NewsPagination {
  page: number
  pageSize: number
  total: number
}

export interface NewsListResponse {
  list: NewsItem[]
  total: number
  page: number
  pageSize: number
}

export interface NewsMapResponse {
  news: NewsItem[]
  clusters: NewsCluster[]
}

export interface NewsDetailResponse extends NewsItem {
  relatedNews: NewsItem[]
}

export interface ResearchResult {
  cause: string
  process: string
  currentStatus: string
  impact: string
  prediction: string
}

export interface QAMessage {
  role: 'user' | 'assistant'
  content: string
}
