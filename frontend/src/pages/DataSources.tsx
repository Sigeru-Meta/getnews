import { useState } from 'react'
import { Plus, RefreshCw, ExternalLink, CheckCircle, XCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { DataSource } from '@/types'

const mockDataSources: DataSource[] = [
  {
    id: '1',
    name: 'Defense News',
    url: 'https://www.defensenews.com',
    type: 'rss',
    category: '防务新闻',
    country: '美国',
    language: 'en',
    enabled: true,
    lastFetchAt: new Date().toISOString(),
    fetchInterval: 300,
    status: 'active',
  },
  {
    id: '2',
    name: "Jane's Defence",
    url: 'https://www.janes.com',
    type: 'scraper',
    category: '防务新闻',
    country: '英国',
    language: 'en',
    enabled: true,
    lastFetchAt: new Date(Date.now() - 600000).toISOString(),
    fetchInterval: 600,
    status: 'active',
  },
  {
    id: '3',
    name: 'US Department of Defense',
    url: 'https://www.defense.gov',
    type: 'rss',
    category: '官方网站',
    country: '美国',
    language: 'en',
    enabled: true,
    lastFetchAt: new Date(Date.now() - 300000).toISOString(),
    fetchInterval: 300,
    status: 'active',
  },
  {
    id: '4',
    name: 'NATO',
    url: 'https://www.nato.int',
    type: 'rss',
    category: '官方网站',
    country: '国际',
    language: 'en',
    enabled: true,
    lastFetchAt: new Date(Date.now() - 900000).toISOString(),
    fetchInterval: 600,
    status: 'active',
  },
  {
    id: '5',
    name: 'Russian MoD',
    url: 'https://mil.ru',
    type: 'scraper',
    category: '官方网站',
    country: '俄罗斯',
    language: 'ru',
    enabled: true,
    lastFetchAt: new Date(Date.now() - 1800000).toISOString(),
    fetchInterval: 900,
    status: 'error',
    errorMessage: '连接超时',
  },
  {
    id: '6',
    name: 'Japan MoD',
    url: 'https://www.mod.go.jp',
    type: 'rss',
    category: '官方网站',
    country: '日本',
    language: 'ja',
    enabled: false,
    fetchInterval: 600,
    status: 'disabled',
  },
]

export default function DataSources() {
  const [sources] = useState<DataSource[]>(mockDataSources)
  const [filter, setFilter] = useState<'all' | 'active' | 'error' | 'disabled'>('all')

  const filteredSources = sources.filter(s => {
    if (filter === 'all') return true
    return s.status === filter
  })

  const stats = {
    total: sources.length,
    active: sources.filter(s => s.status === 'active').length,
    error: sources.filter(s => s.status === 'error').length,
    disabled: sources.filter(s => s.status === 'disabled').length,
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-3 w-3 text-green-500" />
      case 'error':
        return <XCircle className="h-3 w-3 text-red-500" />
      default:
        return <Clock className="h-3 w-3 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-green-500 text-[10px] px-1 py-0">正常</Badge>
      case 'error':
        return <Badge variant="destructive" className="text-[10px] px-1 py-0">错误</Badge>
      default:
        return <Badge variant="secondary" className="text-[10px] px-1 py-0">禁用</Badge>
    }
  }

  return (
    <div className="space-y-3 p-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">数据源管理</h1>
          <p className="text-xs text-muted-foreground">
            管理新闻采集数据源
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
            <RefreshCw className="mr-1 h-3 w-3" />
            全部刷新
          </Button>
          <Button size="sm" className="h-7 px-2 text-xs">
            <Plus className="mr-1 h-3 w-3" />
            添加数据源
          </Button>
        </div>
      </div>

      <div className="grid gap-2 grid-cols-4">
        <Card className="cursor-pointer p-2" onClick={() => setFilter('all')}>
          <CardContent className="p-1">
            <div className="text-lg font-bold">{stats.total}</div>
            <p className="text-[10px] text-muted-foreground">全部数据源</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer p-2" onClick={() => setFilter('active')}>
          <CardContent className="p-1">
            <div className="text-lg font-bold text-green-500">{stats.active}</div>
            <p className="text-[10px] text-muted-foreground">正常运行</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer p-2" onClick={() => setFilter('error')}>
          <CardContent className="p-1">
            <div className="text-lg font-bold text-red-500">{stats.error}</div>
            <p className="text-[10px] text-muted-foreground">异常</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer p-2" onClick={() => setFilter('disabled')}>
          <CardContent className="p-1">
            <div className="text-lg font-bold text-muted-foreground">{stats.disabled}</div>
            <p className="text-[10px] text-muted-foreground">已禁用</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="p-2">
          <CardTitle className="text-sm">
            数据源列表
            {filter !== 'all' && (
              <Badge variant="outline" className="ml-1 text-[10px] px-1 py-0">
                筛选: {filter}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-2 pt-0">
          <ScrollArea className="h-[calc(100vh-16rem)]">
            <div className="space-y-2">
              {filteredSources.map((source) => (
                <div
                  key={source.id}
                  className="flex items-center justify-between rounded border border-border p-2"
                >
                  <div className="flex items-center gap-2">
                    {getStatusIcon(source.status)}
                    <div>
                      <div className="flex items-center gap-1 flex-wrap">
                        <h4 className="text-sm font-medium">{source.name}</h4>
                        {getStatusBadge(source.status)}
                        <Badge variant="outline" className="text-[10px] px-1 py-0">{source.type.toUpperCase()}</Badge>
                        <Badge variant="secondary" className="text-[10px] px-1 py-0">{source.category}</Badge>
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-[10px] text-muted-foreground flex-wrap">
                        <span>{source.country}</span>
                        <span>·</span>
                        <span>{source.language.toUpperCase()}</span>
                        <span>·</span>
                        <span>间隔: {source.fetchInterval}秒</span>
                        {source.lastFetchAt && (
                          <>
                            <span>·</span>
                            <span>上次采集: {new Date(source.lastFetchAt).toLocaleTimeString()}</span>
                          </>
                        )}
                      </div>
                      {source.errorMessage && (
                        <p className="mt-0.5 text-[10px] text-red-500">{source.errorMessage}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-6 w-6" asChild>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" className="h-6 px-2 text-xs">
                      编辑
                    </Button>
                    <Button variant="outline" size="sm" className="h-6 px-2 text-xs">
                      {source.enabled ? '禁用' : '启用'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
