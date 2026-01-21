import { create } from 'zustand'
import type { AlertItem, AlertRule, AlertSettings } from '@/types'

interface AlertState {
  alerts: AlertItem[]
  unreadCount: number
  rules: AlertRule[]
  activeAlert: AlertItem | null
  showAlertDialog: boolean
  settings: AlertSettings
  
  setAlerts: (alerts: AlertItem[]) => void
  addAlert: (alert: AlertItem) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  dismissAlert: (id: string) => void
  setRules: (rules: AlertRule[]) => void
  addRule: (rule: AlertRule) => void
  updateRule: (id: string, rule: Partial<AlertRule>) => void
  deleteRule: (id: string) => void
  triggerAlert: (alert: AlertItem) => void
  closeAlertDialog: () => void
  setSettings: (settings: Partial<AlertSettings>) => void
}

const defaultSettings: AlertSettings = {
  soundEnabled: true,
  desktopNotification: true,
  autoPopup: true,
  popupDuration: 10000,
}

export const useAlertStore = create<AlertState>((set, get) => ({
  alerts: [],
  unreadCount: 0,
  rules: [],
  activeAlert: null,
  showAlertDialog: false,
  settings: defaultSettings,

  setAlerts: (alerts) => set({ 
    alerts, 
    unreadCount: alerts.filter(a => !a.isRead).length 
  }),
  
  addAlert: (alert) => set((state) => ({ 
    alerts: [alert, ...state.alerts],
    unreadCount: state.unreadCount + 1
  })),
  
  markAsRead: (id) => set((state) => ({
    alerts: state.alerts.map(a => a.id === id ? { ...a, isRead: true } : a),
    unreadCount: Math.max(0, state.unreadCount - 1)
  })),
  
  markAllAsRead: () => set((state) => ({
    alerts: state.alerts.map(a => ({ ...a, isRead: true })),
    unreadCount: 0
  })),
  
  dismissAlert: (id) => set((state) => ({
    alerts: state.alerts.filter(a => a.id !== id)
  })),
  
  setRules: (rules) => set({ rules }),
  
  addRule: (rule) => set((state) => ({ 
    rules: [...state.rules, rule] 
  })),
  
  updateRule: (id, rule) => set((state) => ({
    rules: state.rules.map(r => r.id === id ? { ...r, ...rule } : r)
  })),
  
  deleteRule: (id) => set((state) => ({
    rules: state.rules.filter(r => r.id !== id)
  })),
  
  triggerAlert: (alert) => {
    const { settings } = get()
    set({ activeAlert: alert, showAlertDialog: settings.autoPopup })
    
    if (settings.desktopNotification && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('舆情告警', {
        body: alert.titleCn || alert.title,
        icon: '/alert-icon.png',
        tag: alert.id,
      })
    }
    
    if (settings.soundEnabled) {
      const audio = new Audio('/alert-sound.mp3')
      audio.play().catch(() => {})
    }
  },
  
  closeAlertDialog: () => set({ showAlertDialog: false, activeAlert: null }),
  
  setSettings: (settings) => set((state) => ({
    settings: { ...state.settings, ...settings }
  })),
}))
