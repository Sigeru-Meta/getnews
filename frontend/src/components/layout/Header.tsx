import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Bell, User, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAlertStore } from '@/stores/alertStore'
import { useNewsStore } from '@/stores/newsStore'

export default function Header() {
  const navigate = useNavigate()
  const { unreadCount, alerts } = useAlertStore()
  const { setFilters } = useNewsStore()
  const [searchValue, setSearchValue] = useState('')
  const [isDark, setIsDark] = useState(true)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchValue.trim()) {
      setFilters({ keyword: searchValue.trim() })
      navigate('/news')
    }
  }

  const latestAlerts = alerts.filter(a => !a.isRead).slice(0, 3)

  return (
    <header className="flex h-8 items-center justify-between border-b border-border bg-card px-3">
      <form onSubmit={handleSearch} className="flex w-64 items-center gap-1">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="搜索..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-6 pl-7 text-xs"
          />
        </div>
        <Button type="submit" size="sm" className="h-6 px-2 text-xs">
          搜索
        </Button>
      </form>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={() => setIsDark(!isDark)}
        >
          {isDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
        </Button>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => navigate('/alerts')}
          >
            <Bell className="h-3 w-3" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-3 min-w-3 items-center justify-center rounded-full bg-destructive px-0.5 text-[8px] text-destructive-foreground">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Button>
        </div>

        <div className="flex items-center gap-1.5 border-l border-border pl-2">
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <User className="h-3 w-3" />
          </Button>
          <span className="text-xs font-medium">管理员</span>
        </div>
      </div>
    </header>
  )
}
