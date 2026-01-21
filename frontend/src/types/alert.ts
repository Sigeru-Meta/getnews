import type { NewsImportance, NewsCategory, NewsRegion } from './news'

export interface AlertItem {
  id: string
  newsId: string
  title: string
  titleCn: string
  summary: string
  importance: NewsImportance
  triggeredRule: string
  triggeredAt: string
  isRead: boolean
  location?: {
    lat: number
    lng: number
    name: string
  }
}

export type AlertRuleType = 'keyword' | 'region' | 'source' | 'importance' | 'category'
export type AlertRuleOperator = 'contains' | 'equals' | 'in'

export interface AlertRuleCondition {
  type: AlertRuleType
  operator: AlertRuleOperator
  value: string | string[]
}

export interface AlertRule {
  id: string
  name: string
  description?: string
  conditions: AlertRuleCondition[]
  logic: 'and' | 'or'
  enabled: boolean
  priority: number
  soundEnabled: boolean
  createdAt: string
  updatedAt: string
}

export interface AlertSettings {
  soundEnabled: boolean
  desktopNotification: boolean
  autoPopup: boolean
  popupDuration: number
}
