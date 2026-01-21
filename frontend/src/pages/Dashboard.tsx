import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Newspaper, 
  AlertTriangle, 
  Globe2, 
  TrendingUp,
  ArrowRight,
  Clock
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useNewsStore } from '@/stores/newsStore'
import { useAlertStore } from '@/stores/alertStore'
import { formatDate, importanceLabels, categoryLabels, importanceColors } from '@/lib/utils'
import type { NewsItem } from '@/types'

const mockStats = {
  totalNews: 1247,
  todayNews: 86,
  activeAlerts: 12,
  monitoredSources: 24,
}

const mockRecentNews: NewsItem[] = [
  {
    id: '1',
    title: 'US Navy Conducts Freedom of Navigation Operation in South China Sea',
    titleCn: '美国海军在南海进行航行自由行动',
    summary: '美国海军"米利厄斯"号驱逐舰在南海西沙群岛附近进行航行自由行动...',
    summaryCn: '美国海军"米利厄斯"号驱逐舰在南海西沙群岛附近进行航行自由行动...',
    location: { lat: 16.5, lng: 112.0, name: '西沙群岛', country: '中国' },
    category: 'military',
    importance: 'critical',
    region: 'asia-pacific',
    source: 'Defense News',
    sourceUrl: 'https://defensenews.com',
    originalUrl: 'https://defensenews.com/article/1',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'NATO Announces New Military Exercise in Baltic Sea',
    titleCn: '北约宣布在波罗的海举行新军事演习',
    summary: '北约宣布将于下月在波罗的海举行大规模联合军事演习...',
    summaryCn: '北约宣布将于下月在波罗的海举行大规模联合军事演习...',
    location: { lat: 57.0, lng: 20.0, name: '波罗的海', country: '国际水域' },
    category: 'military',
    importance: 'high',
    region: 'europe',
    source: 'NATO',
    sourceUrl: 'https://nato.int',
    originalUrl: 'https://nato.int/article/2',
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '3',
    title: 'Russia Tests New Hypersonic Missile System',
    titleCn: '俄罗斯测试新型高超音速导弹系统',
    summary: '俄罗斯国防部宣布成功测试新型高超音速导弹系统...',
    summaryCn: '俄罗斯国防部宣布成功测试新型高超音速导弹系统...',
    location: { lat: 55.7, lng: 37.6, name: '莫斯科', country: '俄罗斯' },
    category: 'military',
    importance: 'critical',
    region: 'europe',
    source: 'Russian MoD',
    sourceUrl: 'https://mil.ru',
    originalUrl: 'https://mil.ru/article/3',
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { unreadCount } = useAlertStore()
  const [recentNews] = useState<NewsItem[]>(mockRecentNews)

  return (
    <div className="space-y-4 p-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">仪表盘</h1>
          <p className="text-xs text-muted-foreground">全球舆情监控系统概览</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>最后更新: {formatDate(new Date(), 'full')}</span>
        </div>
      </div>

      <div className="grid gap-2 grid-cols-2 lg:grid-cols-4">
        <Card className="p-2">
          <CardHeader className="flex flex-row items-center justify-between p-1 pb-1">
            <CardTitle className="text-xs font-medium">今日新闻</CardTitle>
            <Newspaper className="h-3 w-3 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-1">
            <div className="text-lg font-bold">{mockStats.todayNews}</div>
            <p className="text-[10px] text-muted-foreground">
              总计 {mockStats.totalNews} 条
            </p>
          </CardContent>
        </Card>

        <Card className="p-2">
          <CardHeader className="flex flex-row items-center justify-between p-1 pb-1">
            <CardTitle className="text-xs font-medium">活跃告警</CardTitle>
            <AlertTriangle className="h-3 w-3 text-destructive" />
          </CardHeader>
          <CardContent className="p-1">
            <div className="text-lg font-bold text-destructive">
              {unreadCount || mockStats.activeAlerts}
            </div>
            <p className="text-[10px] text-muted-foreground">
              需要关注告警
            </p>
          </CardContent>
        </Card>

        <Card className="p-2">
          <CardHeader className="flex flex-row items-center justify-between p-1 pb-1">
            <CardTitle className="text-xs font-medium">监控数据源</CardTitle>
            <Globe2 className="h-3 w-3 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-1">
            <div className="text-lg font-bold">{mockStats.monitoredSources}</div>
            <p className="text-[10px] text-muted-foreground">
              全球防务网站
            </p>
          </CardContent>
        </Card>

        <Card className="p-2">
          <CardHeader className="flex flex-row items-center justify-between p-1 pb-1">
            <CardTitle className="text-xs font-medium">热点地区</CardTitle>
            <TrendingUp className="h-3 w-3 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-1">
            <div className="text-lg font-bold">亚太</div>
            <p className="text-[10px] text-muted-foreground">
              新闻最多地区
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader className="flex flex-row items-center justify-between p-2">
            <CardTitle className="text-sm">最新重要新闻</CardTitle>
            <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={() => navigate('/news')}>
              查看全部
              <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent className="p-2 pt-0">
            <ScrollArea className="h-[300px]">
              <div className="space-y-2">
                {recentNews.map((news) => (
                  <div
                    key={news.id}
                    className="cursor-pointer rounded border border-border p-2 transition-colors hover:bg-accent"
                    onClick={() => navigate(`/news/${news.id}`)}
                  >
                    <div className="mb-1 flex items-center gap-1 flex-wrap">
                      <Badge variant={news.importance as 'critical' | 'high' | 'medium' | 'low'} className="text-[10px] px-1 py-0">
                        {importanceLabels[news.importance]}
                      </Badge>
                      <Badge variant={news.category as 'military' | 'political' | 'economic'} className="text-[10px] px-1 py-0">
                        {categoryLabels[news.category]}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {news.source}
                      </span>
                    </div>
                    <h4 className="mb-1 text-sm font-medium leading-tight">
                      {news.titleCn}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {news.summaryCn}
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>{news.location.name}</span>
                      <span>{formatDate(news.publishedAt, 'relative')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader className="flex flex-row items-center justify-between p-2">
            <CardTitle className="text-sm">地区分布</CardTitle>
            <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={() => navigate('/map')}>
              地图视图
              <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent className="p-2 pt-0">
            <div className="space-y-2">
              {[
                { region: '亚太', count: 342, percentage: 35 },
                { region: '欧洲', count: 289, percentage: 29 },
                { region: '中东', count: 198, percentage: 20 },
                { region: '美洲', count: 112, percentage: 11 },
                { region: '非洲', count: 48, percentage: 5 },
              ].map((item) => (
                <div key={item.region} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span>{item.region}</span>
                    <span className="text-muted-foreground">{item.count} 条</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded bg-secondary/50 p-2">
              <h4 className="mb-1.5 text-xs font-medium">快速操作</h4>
              <div className="grid grid-cols-2 gap-1">
                <Button variant="outline" size="sm" className="h-6 text-xs" onClick={() => navigate('/map')}>
                  打开地图
                </Button>
                <Button variant="outline" size="sm" className="h-6 text-xs" onClick={() => navigate('/alerts')}>
                  查看告警
                </Button>
                <Button variant="outline" size="sm" className="h-6 text-xs" onClick={() => navigate('/sources')}>
                  数据源管理
                </Button>
                <Button variant="outline" size="sm" className="h-6 text-xs" onClick={() => navigate('/settings')}>
                  系统设置
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
