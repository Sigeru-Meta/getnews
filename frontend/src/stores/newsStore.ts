import { create } from 'zustand'
import type { NewsItem, NewsFilters, NewsPagination } from '@/types'

interface NewsState {
  newsList: NewsItem[]
  currentNews: NewsItem | null
  mapNews: NewsItem[]
  filters: NewsFilters
  pagination: NewsPagination
  loading: boolean
  error: string | null
  
  setNewsList: (news: NewsItem[]) => void
  setCurrentNews: (news: NewsItem | null) => void
  setMapNews: (news: NewsItem[]) => void
  setFilters: (filters: Partial<NewsFilters>) => void
  resetFilters: () => void
  setPagination: (pagination: Partial<NewsPagination>) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

const defaultFilters: NewsFilters = {
  category: [],
  region: [],
  source: [],
  importance: [],
  dateRange: null,
  keyword: '',
}

const defaultPagination: NewsPagination = {
  page: 1,
  pageSize: 20,
  total: 0,
}

export const useNewsStore = create<NewsState>((set) => ({
  newsList: [],
  currentNews: null,
  mapNews: [],
  filters: defaultFilters,
  pagination: defaultPagination,
  loading: false,
  error: null,

  setNewsList: (news) => set({ newsList: news }),
  setCurrentNews: (news) => set({ currentNews: news }),
  setMapNews: (news) => set({ mapNews: news }),
  setFilters: (filters) => set((state) => ({ 
    filters: { ...state.filters, ...filters },
    pagination: { ...state.pagination, page: 1 }
  })),
  resetFilters: () => set({ filters: defaultFilters, pagination: defaultPagination }),
  setPagination: (pagination) => set((state) => ({ 
    pagination: { ...state.pagination, ...pagination } 
  })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}))
