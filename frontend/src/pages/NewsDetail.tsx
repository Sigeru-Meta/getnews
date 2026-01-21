import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  ExternalLink, 
  Share2, 
  BookmarkPlus,
  Globe,
  Clock,
  MapPin,
  FileText,
  MessageSquare,
  Download,
  Loader2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { formatDate, importanceLabels, categoryLabels } from '@/lib/utils'

const mockNewsDetail = {
  id: '1',
  title: 'US Navy Conducts Freedom of Navigation Operation in South China Sea',
  titleCn: '美国海军在南海进行航行自由行动',
  summary: 'The US Navy conducted a freedom of navigation operation near the Paracel Islands in the South China Sea.',
  summaryCn: '美国海军"米利厄斯"号驱逐舰在南海西沙群岛附近进行航行自由行动，这是今年第三次此类行动。',
  content: `The U.S. Navy's guided-missile destroyer USS Milius (DDG 69) conducted a freedom of navigation operation (FONOP) in the South China Sea on January 19, 2026, sailing near the Paracel Islands.

This marks the third such operation this year, demonstrating the United States' commitment to maintaining freedom of navigation in international waters.

The Chinese military responded by tracking and warning the vessel, calling the operation a "serious violation" of Chinese sovereignty.

Pentagon spokesperson stated that the operation was conducted in accordance with international law and that the U.S. will continue to fly, sail, and operate wherever international law allows.`,
  contentCn: `美国海军"米利厄斯"号导弹驱逐舰（DDG 69）于2026年1月19日在南海进行航行自由行动，驶近西沙群岛附近海域。

这是今年第三次此类行动，表明美国致力于维护国际水域的航行自由。

中国军方对此作出回应，对该舰进行跟踪监视并发出警告，称此次行动是对中国主权的"严重侵犯"。

五角大楼发言人表示，此次行动是根据国际法进行的，美国将继续在国际法允许的任何地方飞行、航行和作业。`,
  location: { lat: 16.5, lng: 112.0, name: '西沙群岛', country: '中国' },
  category: 'military',
  importance: 'critical',
  region: 'asia-pacific',
  source: 'Defense News',
  sourceUrl: 'https://defensenews.com',
  originalUrl: 'https://defensenews.com/article/1',
  author: 'John Smith',
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  aiSummary: `【事件概述】
2026年1月19日，美国海军"米利厄斯"号导弹驱逐舰在南海西沙群岛附近进行航行自由行动，这是今年第三次此类行动。

【关键信息】
- 执行舰艇：USS Milius (DDG 69) 导弹驱逐舰
- 行动区域：南海西沙群岛附近海域
- 行动性质：航行自由行动（FONOP）
- 中方反应：跟踪监视并发出警告

【背景分析】
美国定期在南海进行航行自由行动，以挑战中国在该地区的主权主张。此类行动通常会引发中美之间的外交摩擦。

【影响评估】
此次行动可能加剧中美在南海问题上的紧张关系，但不太可能导致直接军事冲突。需持续关注后续发展。

【信息来源】
来源可信度：高（主流防务媒体报道）`,
}

export default function NewsDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'summary' | 'translation' | 'original'>('summary')
  const [isResearching, setIsResearching] = useState(false)
  const [researchResult, setResearchResult] = useState<string | null>(null)
  const [qaInput, setQaInput] = useState('')
  const [qaHistory, setQaHistory] = useState<{ role: 'user' | 'assistant'; content: string }[]>([])

  const news = mockNewsDetail

  const handleDeepResearch = async () => {
    setIsResearching(true)
    setTimeout(() => {
      setResearchResult(`## 深度研究报告

### 一、事件起因
美国长期以来坚持在南海进行航行自由行动，以挑战中国在该地区的主权主张。此次行动是美国"印太战略"的一部分。

### 二、事件经过
1. 2026年1月19日，USS Milius驶入西沙群岛12海里范围内
2. 中国海军对其进行跟踪监视
3. 中方发出警告，要求美舰离开
4. 美舰完成既定航线后离开

### 三、当前状态
双方均发表声明，各执一词。局势暂时平稳。

### 四、影响评估
- **军事层面**：短期内不会升级为军事冲突
- **外交层面**：可能影响中美关系
- **地区层面**：周边国家密切关注

### 五、趋势预测
美国预计将继续进行此类行动，频率可能保持或增加。建议持续关注。`)
      setIsResearching(false)
    }, 2000)
  }

  const handleQA = () => {
    if (!qaInput.trim()) return
    const question = qaInput
    setQaHistory([...qaHistory, { role: 'user', content: question }])
    setQaInput('')
    
    setTimeout(() => {
      setQaHistory(prev => [...prev, { 
        role: 'assistant', 
        content: `关于"${question}"的回答：\n\n根据现有信息分析，此次航行自由行动是美国常规军事活动的一部分。美国每年在南海进行多次此类行动，旨在维护其所主张的"航行自由"原则。\n\n如需更详细的分析，请继续提问。`
      }])
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-2">
            <Badge variant={news.importance as 'critical' | 'high'}>
              {importanceLabels[news.importance]}
            </Badge>
            <Badge variant={news.category as 'military' | 'political'}>
              {categoryLabels[news.category]}
            </Badge>
            <span className="text-sm text-muted-foreground">{news.source}</span>
          </div>
          <h1 className="text-2xl font-bold">{news.titleCn}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <BookmarkPlus className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Share2 className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" asChild>
            <a href={news.originalUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              原文
            </a>
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          <span>{formatDate(news.publishedAt, 'full')}</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="h-4 w-4" />
          <span>{news.location.name}, {news.location.country}</span>
        </div>
        <div className="flex items-center gap-1">
          <Globe className="h-4 w-4" />
          <span>{news.source}</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex gap-2">
                {(['summary', 'translation', 'original'] as const).map((tab) => (
                  <Button
                    key={tab}
                    variant={activeTab === tab ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'summary' && '情报摘要'}
                    {tab === 'translation' && '中文翻译'}
                    {tab === 'original' && '外语原文'}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                {activeTab === 'summary' && (
                  <div className="prose prose-invert max-w-none whitespace-pre-wrap">
                    {news.aiSummary}
                  </div>
                )}
                {activeTab === 'translation' && (
                  <div className="prose prose-invert max-w-none whitespace-pre-wrap">
                    {news.contentCn}
                  </div>
                )}
                {activeTab === 'original' && (
                  <div className="prose prose-invert max-w-none whitespace-pre-wrap">
                    {news.content}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                深度研究
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!researchResult ? (
                <div className="text-center py-8">
                  <p className="mb-4 text-muted-foreground">
                    点击下方按钮，AI将对该事件进行深度分析
                  </p>
                  <Button onClick={handleDeepResearch} disabled={isResearching}>
                    {isResearching && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isResearching ? '分析中...' : '开始深度研究'}
                  </Button>
                </div>
              ) : (
                <ScrollArea className="h-[400px]">
                  <div className="prose prose-invert max-w-none whitespace-pre-wrap">
                    {researchResult}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      导出报告
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setResearchResult(null)}>
                      重新分析
                    </Button>
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                智能问答
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px] mb-4">
                {qaHistory.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>针对该新闻提出问题</p>
                    <p className="text-xs mt-2">例如：这次行动的目的是什么？</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {qaHistory.map((msg, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-lg ${
                          msg.role === 'user'
                            ? 'bg-primary text-primary-foreground ml-8'
                            : 'bg-secondary mr-8'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={qaInput}
                  onChange={(e) => setQaInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleQA()}
                  placeholder="输入问题..."
                  className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm"
                />
                <Button onClick={handleQA}>发送</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>相关新闻</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  '中国回应美舰南海航行：坚决反对',
                  '日本关注南海局势发展',
                  '菲律宾就南海问题发表声明',
                ].map((title, i) => (
                  <div
                    key={i}
                    className="cursor-pointer rounded-lg border border-border p-3 transition-colors hover:bg-accent"
                  >
                    <p className="text-sm font-medium">{title}</p>
                    <p className="text-xs text-muted-foreground mt-1">2小时前</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
