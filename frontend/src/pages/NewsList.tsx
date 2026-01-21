import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Filter, SortAsc, Grid, List as ListIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useNewsStore } from '@/stores/newsStore'
import { formatDate, importanceLabels, categoryLabels, regionLabels } from '@/lib/utils'
import type { NewsItem } from '@/types'

const mockNewsList: NewsItem[] = [
  {
    id: '1',
    title: 'US Navy Conducts Freedom of Navigation Operation in South China Sea',
    titleCn: '美国海军在南海进行航行自由行动',
    summary: 'The US Navy conducted a freedom of navigation operation near the Paracel Islands...',
    summaryCn: '美国海军"米利厄斯"号驱逐舰在南海西沙群岛附近进行航行自由行动，这是今年第三次此类行动...',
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
    imageUrl: 'https://images.unsplash.com/photo-1569974507005-6dc61f97fb5c?w=400',
  },
  {
    id: '2',
    title: 'NATO Announces New Military Exercise in Baltic Sea',
    titleCn: '北约宣布在波罗的海举行新军事演习',
    summary: 'NATO announced a large-scale joint military exercise in the Baltic Sea...',
    summaryCn: '北约宣布将于下月在波罗的海举行大规模联合军事演习，参演国家包括美国、英国、德国等...',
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
    summary: 'Russia successfully tested a new hypersonic missile system...',
    summaryCn: '俄罗斯国防部宣布成功测试新型高超音速导弹系统，该导弹可携带常规或核弹头...',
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
  {
    id: '4',
    title: 'Japan Increases Defense Budget by 26%',
    titleCn: '日本国防预算增加26%',
    summary: 'Japan announced a significant increase in its defense budget...',
    summaryCn: '日本政府宣布大幅增加国防预算，增幅达26%，创历史新高...',
    location: { lat: 35.7, lng: 139.7, name: '东京', country: '日本' },
    category: 'political',
    importance: 'high',
    region: 'asia-pacific',
    source: 'Japan MoD',
    sourceUrl: 'https://mod.go.jp',
    originalUrl: 'https://mod.go.jp/article/4',
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    updatedAt: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    id: '5',
    title: 'UK Deploys Additional Troops to Eastern Europe',
    titleCn: '英国向东欧增派部队',
    summary: 'The UK announced the deployment of additional troops to Eastern Europe...',
    summaryCn: '英国宣布向东欧增派部队，以加强北约东翼防御能力...',
    location: { lat: 52.2, lng: 21.0, name: '华沙', country: '波兰' },
    category: 'military',
    importance: 'medium',
    region: 'europe',
    source: 'UK MoD',
    sourceUrl: 'https://gov.uk/mod',
    originalUrl: 'https://gov.uk/mod/article/5',
    publishedAt: new Date(Date.now() - 14400000).toISOString(),
    createdAt: new Date(Date.now() - 14400000).toISOString(),
    updatedAt: new Date(Date.now() - 14400000).toISOString(),
  },
]

export default function NewsList() {
  const navigate = useNavigate()
  const { filters, setFilters } = useNewsStore()
  const [searchValue, setSearchValue] = useState(filters.keyword || '')
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setFilters({ keyword: searchValue })
  }

  return (
    <div className="space-y-3 p-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">新闻列表</h1>
          <p className="text-xs text-muted-foreground">浏览和搜索全球防务新闻</p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon"
            className="h-6 w-6"
            onClick={() => setViewMode('list')}
          >
            <ListIcon className="h-3 w-3" />
          </Button>
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="icon"
            className="h-6 w-6"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <form onSubmit={handleSearch} className="flex flex-1 items-center gap-1">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="搜索新闻标题、内容..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="h-7 pl-7 text-xs"
            />
          </div>
          <Button type="submit" size="sm" className="h-7 px-2 text-xs">搜索</Button>
        </form>
        <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
          <Filter className="mr-1 h-3 w-3" />
          筛选
        </Button>
        <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
          <SortAsc className="mr-1 h-3 w-3" />
          排序
        </Button>
      </div>

      <div className="flex gap-1 flex-wrap">
        {['全部', '军事', '政治', '经济'].map((cat) => (
          <Button key={cat} variant={cat === '全部' ? 'default' : 'outline'} size="sm" className="h-6 px-2 text-xs">
            {cat}
          </Button>
        ))}
        <span className="mx-1 border-l border-border" />
        {['全部地区', '亚太', '欧洲', '中东', '美洲'].map((region) => (
          <Button key={region} variant="outline" size="sm" className="h-6 px-2 text-xs">
            {region}
          </Button>
        ))}
      </div>

      <ScrollArea className="h-[calc(100vh-14rem)]">
        <div className={viewMode === 'grid' ? 'grid gap-2 md:grid-cols-2 lg:grid-cols-3' : 'space-y-2'}>
          {mockNewsList.map((news) => (
            <Card
              key={news.id}
              className="cursor-pointer p-2 transition-colors hover:bg-accent"
              onClick={() => navigate(`/news/${news.id}`)}
            >
              <div className={viewMode === 'grid' ? '' : 'flex gap-2'}>
                {news.imageUrl && viewMode === 'list' && (
                  <img
                    src={news.imageUrl}
                    alt={news.titleCn}
                    className="h-16 w-28 rounded object-cover"
                  />
                )}
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-1 flex-wrap">
                    <Badge variant={news.importance as 'critical' | 'high' | 'medium' | 'low'} className="text-[10px] px-1 py-0">
                      {importanceLabels[news.importance]}
                    </Badge>
                    <Badge variant={news.category as 'military' | 'political' | 'economic'} className="text-[10px] px-1 py-0">
                      {categoryLabels[news.category]}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">{news.source}</span>
                  </div>
                  <h3 className="mb-1 text-sm font-medium leading-tight line-clamp-2">
                    {news.titleCn}
                  </h3>
                  <p className="mb-1 text-xs text-muted-foreground line-clamp-2">
                    {news.summaryCn}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <span>{news.location.name}</span>
                      <span>·</span>
                      <span>{regionLabels[news.region]}</span>
                    </div>
                    <span>{formatDate(news.publishedAt, 'relative')}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </ScrollArea>

      <div className="flex items-center justify-between">
        <p className="text-[10px] text-muted-foreground">
          共 {mockNewsList.length} 条新闻
        </p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" className="h-6 px-2 text-xs" disabled>
            上一页
          </Button>
          <Button variant="outline" size="sm" className="h-6 px-2 text-xs">
            下一页
          </Button>
        </div>
      </div>
    </div>
  )
}
