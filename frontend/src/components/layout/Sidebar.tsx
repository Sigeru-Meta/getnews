import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Map, 
  Newspaper, 
  Bell, 
  Database, 
  Settings
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAlertStore } from '@/stores/alertStore'

const navItems = [
  { path: '/dashboard', label: '仪表盘', icon: LayoutDashboard },
  { path: '/map', label: '地图视图', icon: Map },
  { path: '/news', label: '新闻列表', icon: Newspaper },
  { path: '/alerts', label: '告警中心', icon: Bell },
  { path: '/sources', label: '数据源', icon: Database },
  { path: '/settings', label: '系统设置', icon: Settings },
]

export default function Sidebar() {
  const { unreadCount } = useAlertStore()

  return (
    <aside className="flex flex-col border-r border-border bg-card w-10">
      <div className="flex items-center justify-center border-b border-border h-8 px-1" title="靖安科技">
        <img src="/images/logo.png" alt="靖安科技" className="h-5 w-5 flex-shrink-0" />
      </div>
      
      <nav className="flex-1 space-y-0.5 p-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={item.label}
            className={({ isActive }) =>
              cn(
                'relative flex items-center justify-center rounded p-1.5 text-xs font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )
            }
          >
            <item.icon className="h-3.5 w-3.5 flex-shrink-0" />
            {item.path === '/alerts' && unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-3 min-w-3 items-center justify-center rounded-full bg-destructive text-[8px] text-destructive-foreground">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
