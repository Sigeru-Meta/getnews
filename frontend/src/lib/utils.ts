import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date, format: 'full' | 'short' | 'relative' = 'short'): string {
  const d = new Date(date)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  
  if (format === 'relative') {
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    
    if (minutes < 1) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时前`
    if (days < 7) return `${days}天前`
  }
  
  if (format === 'full') {
    return d.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }
  
  return d.toLocaleDateString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export const importanceLabels: Record<string, string> = {
  critical: '紧急',
  high: '重要',
  medium: '一般',
  low: '低',
}

export const categoryLabels: Record<string, string> = {
  military: '军事',
  political: '政治',
  economic: '经济',
  technology: '科技',
  other: '其他',
}

export const regionLabels: Record<string, string> = {
  'asia-pacific': '亚太',
  'europe': '欧洲',
  'middle-east': '中东',
  'americas': '美洲',
  'africa': '非洲',
  'global': '全球',
}

export const importanceColors: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-yellow-500',
  low: 'bg-green-500',
}

export const categoryColors: Record<string, string> = {
  military: 'text-red-400',
  political: 'text-blue-400',
  economic: 'text-green-400',
  technology: 'text-purple-400',
  other: 'text-gray-400',
}
