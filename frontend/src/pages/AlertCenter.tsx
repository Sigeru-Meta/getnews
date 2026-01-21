import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Plus, Trash2, Edit, CheckCircle, Circle, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useAlertStore } from '@/stores/alertStore'
import { formatDate, importanceLabels } from '@/lib/utils'
import type { AlertItem, AlertRule } from '@/types'

const mockAlerts: AlertItem[] = [
  {
    id: '1',
    newsId: '1',
    title: 'US Navy Conducts FONOP in South China Sea',
    titleCn: '美国海军在南海进行航行自由行动',
    summary: '美国海军"米利厄斯"号驱逐舰在南海西沙群岛附近进行航行自由行动...',
    importance: 'critical',
    triggeredRule: '南海关键词监控',
    triggeredAt: new Date().toISOString(),
    isRead: false,
    location: { lat: 16.5, lng: 112.0, name: '西沙群岛' },
  },
  {
    id: '2',
    newsId: '3',
    title: 'Russia Tests Hypersonic Missile',
    titleCn: '俄罗斯测试高超音速导弹',
    summary: '俄罗斯国防部宣布成功测试新型高超音速导弹系统...',
    importance: 'critical',
    triggeredRule: '武器试验监控',
    triggeredAt: new Date(Date.now() - 3600000).toISOString(),
    isRead: false,
  },
  {
    id: '3',
    newsId: '2',
    title: 'NATO Baltic Sea Exercise',
    titleCn: '北约波罗的海军演',
    summary: '北约宣布将于下月在波罗的海举行大规模联合军事演习...',
    importance: 'high',
    triggeredRule: '北约动态监控',
    triggeredAt: new Date(Date.now() - 7200000).toISOString(),
    isRead: true,
  },
]

const mockRules: AlertRule[] = [
  {
    id: '1',
    name: '南海关键词监控',
    description: '监控涉及南海的重要新闻',
    conditions: [
      { type: 'keyword', operator: 'contains', value: '南海' },
      { type: 'importance', operator: 'in', value: ['critical', 'high'] },
    ],
    logic: 'and',
    enabled: true,
    priority: 1,
    soundEnabled: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: '武器试验监控',
    description: '监控各国武器试验新闻',
    conditions: [
      { type: 'keyword', operator: 'contains', value: '导弹' },
      { type: 'keyword', operator: 'contains', value: '试验' },
    ],
    logic: 'or',
    enabled: true,
    priority: 2,
    soundEnabled: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: '北约动态监控',
    description: '监控北约相关新闻',
    conditions: [
      { type: 'keyword', operator: 'contains', value: 'NATO' },
    ],
    logic: 'and',
    enabled: true,
    priority: 3,
    soundEnabled: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export default function AlertCenter() {
  const navigate = useNavigate()
  const { markAsRead, markAllAsRead } = useAlertStore()
  const [activeTab, setActiveTab] = useState<'alerts' | 'rules'>('alerts')
  const [alerts] = useState<AlertItem[]>(mockAlerts)
  const [rules] = useState<AlertRule[]>(mockRules)

  const unreadCount = alerts.filter(a => !a.isRead).length

  return (
    <div className="space-y-3 p-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">告警中心</h1>
          <p className="text-xs text-muted-foreground">
            管理告警规则和查看告警历史
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" className="h-7 px-2 text-xs" onClick={markAllAsRead}>
            <CheckCircle className="mr-1 h-3 w-3" />
            全部已读
          </Button>
          <Button size="sm" className="h-7 px-2 text-xs">
            <Plus className="mr-1 h-3 w-3" />
            新建规则
          </Button>
        </div>
      </div>

      <div className="flex gap-1">
        <Button
          variant={activeTab === 'alerts' ? 'default' : 'outline'}
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => setActiveTab('alerts')}
        >
          <Bell className="mr-1 h-3 w-3" />
          告警记录
          {unreadCount > 0 && (
            <span className="ml-1 rounded-full bg-destructive px-1.5 py-0 text-[10px]">
              {unreadCount}
            </span>
          )}
        </Button>
        <Button
          variant={activeTab === 'rules' ? 'default' : 'outline'}
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => setActiveTab('rules')}
        >
          <Settings className="mr-1 h-3 w-3" />
          告警规则
        </Button>
      </div>

      {activeTab === 'alerts' ? (
        <Card>
          <CardHeader className="p-2">
            <CardTitle className="text-sm">告警记录</CardTitle>
          </CardHeader>
          <CardContent className="p-2 pt-0">
            <ScrollArea className="h-[calc(100vh-14rem)]">
              <div className="space-y-2">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`cursor-pointer rounded border p-2 transition-colors hover:bg-accent ${
                      !alert.isRead ? 'border-destructive/50 bg-destructive/5' : 'border-border'
                    }`}
                    onClick={() => {
                      markAsRead(alert.id)
                      navigate(`/news/${alert.newsId}`)
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {!alert.isRead ? (
                          <Circle className="h-2 w-2 fill-destructive text-destructive" />
                        ) : (
                          <CheckCircle className="h-2 w-2 text-muted-foreground" />
                        )}
                        <div>
                          <div className="mb-1 flex items-center gap-1">
                            <Badge variant={alert.importance as 'critical' | 'high'} className="text-[10px] px-1 py-0">
                              {importanceLabels[alert.importance]}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground">
                              触发规则: {alert.triggeredRule}
                            </span>
                          </div>
                          <h4 className="text-sm font-medium">{alert.titleCn}</h4>
                          <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                            {alert.summary}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                        {formatDate(alert.triggeredAt, 'relative')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader className="p-2">
            <CardTitle className="text-sm">告警规则</CardTitle>
          </CardHeader>
          <CardContent className="p-2 pt-0">
            <ScrollArea className="h-[calc(100vh-14rem)]">
              <div className="space-y-2">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded border border-border p-2"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="mb-1 flex items-center gap-1">
                          <h4 className="text-sm font-medium">{rule.name}</h4>
                          <Badge variant={rule.enabled ? 'default' : 'secondary'} className="text-[10px] px-1 py-0">
                            {rule.enabled ? '启用' : '禁用'}
                          </Badge>
                          {rule.soundEnabled && (
                            <Badge variant="outline" className="text-[10px] px-1 py-0">声音提醒</Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {rule.description}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {rule.conditions.map((cond, i) => (
                            <Badge key={i} variant="secondary" className="text-[10px] px-1 py-0">
                              {cond.type}: {Array.isArray(cond.value) ? cond.value.join(', ') : cond.value}
                            </Badge>
                          ))}
                          <span className="text-[10px] text-muted-foreground">
                            逻辑: {rule.logic.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Trash2 className="h-3 w-3 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
