# 全球舆情监控系统 - 技术架构设计文档

## 1. 系统架构概览

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              前端应用层                                   │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
│  │   地图视图   │ │  新闻列表   │ │  新闻详情   │ │  告警中心   │       │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘       │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
│  │  深度研究   │ │  仪表盘    │ │  数据源管理  │ │  系统设置   │       │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘       │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                              API 网关层                                   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  REST API  │  WebSocket  │  认证鉴权  │  限流  │  日志  │       │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                              业务服务层                                   │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐              │
│  │ 新闻服务  │ │ 告警服务  │ │ 分析服务  │ │ 用户服务  │              │
│  └───────────┘ └───────────┘ └───────────┘ └───────────┘              │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                              AI 能力层                                    │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐              │
│  │ 翻译服务  │ │ 摘要服务  │ │ 地点提取  │ │ 深度分析  │              │
│  └───────────┘ └───────────┘ └───────────┘ └───────────┘              │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                              数据层                                       │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐              │
│  │  数据库   │ │   缓存    │ │  消息队列  │ │  文件存储  │              │
│  └───────────┘ └───────────┘ └───────────┘ └───────────┘              │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                              外部集成                                     │
│  ┌───────────────────┐ ┌───────────────────┐                           │
│  │  新闻源爬虫/RSS   │ │  旌旗态势感知系统  │                           │
│  └───────────────────┘ └───────────────────┘                           │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. 前端架构设计

### 2.1 技术选型

| 类别 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 框架 | React | 18.x | 主流前端框架 |
| 语言 | TypeScript | 5.x | 类型安全 |
| 构建 | Vite | 5.x | 快速构建工具 |
| 样式 | TailwindCSS | 3.x | 原子化CSS |
| UI组件 | shadcn/ui | latest | 高质量组件库 |
| 状态管理 | Zustand | 4.x | 轻量级状态管理 |
| 路由 | React Router | 6.x | 客户端路由 |
| 地图 | Mapbox GL JS | 3.x | 高性能地图库 |
| 图表 | ECharts | 5.x | 数据可视化 |
| 图标 | Lucide React | latest | 图标库 |
| HTTP | Axios | 1.x | HTTP客户端 |
| WebSocket | socket.io-client | 4.x | 实时通信 |
| 日期 | dayjs | 1.x | 日期处理 |

### 2.2 目录结构

```
src/
├── assets/                 # 静态资源
│   ├── images/
│   └── fonts/
├── components/             # 通用组件
│   ├── ui/                 # shadcn/ui 组件
│   ├── layout/             # 布局组件
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── MainLayout.tsx
│   ├── map/                # 地图相关组件
│   │   ├── WorldMap.tsx
│   │   ├── NewsBubble.tsx
│   │   └── MapControls.tsx
│   ├── news/               # 新闻相关组件
│   │   ├── NewsCard.tsx
│   │   ├── NewsList.tsx
│   │   ├── NewsDetail.tsx
│   │   └── NewsSummary.tsx
│   ├── alert/              # 告警相关组件
│   │   ├── AlertDialog.tsx
│   │   ├── AlertConfig.tsx
│   │   └── AlertHistory.tsx
│   └── research/           # 深度研究组件
│       ├── ResearchPanel.tsx
│       ├── QAChat.tsx
│       └── ReportExport.tsx
├── pages/                  # 页面组件
│   ├── Dashboard.tsx       # 仪表盘
│   ├── MapView.tsx         # 地图视图
│   ├── NewsList.tsx        # 新闻列表
│   ├── NewsDetail.tsx      # 新闻详情
│   ├── AlertCenter.tsx     # 告警中心
│   ├── DataSources.tsx     # 数据源管理
│   └── Settings.tsx        # 系统设置
├── hooks/                  # 自定义Hooks
│   ├── useNews.ts
│   ├── useAlert.ts
│   ├── useMap.ts
│   └── useWebSocket.ts
├── stores/                 # Zustand状态
│   ├── newsStore.ts
│   ├── alertStore.ts
│   ├── userStore.ts
│   └── settingsStore.ts
├── services/               # API服务
│   ├── api.ts              # Axios实例
│   ├── newsService.ts
│   ├── alertService.ts
│   ├── aiService.ts
│   └── websocket.ts
├── types/                  # TypeScript类型
│   ├── news.ts
│   ├── alert.ts
│   ├── user.ts
│   └── api.ts
├── utils/                  # 工具函数
│   ├── format.ts
│   ├── geo.ts
│   └── constants.ts
├── styles/                 # 全局样式
│   └── globals.css
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

### 2.3 核心组件设计

#### 2.3.1 WorldMap 组件
```typescript
interface WorldMapProps {
  news: NewsItem[];
  onBubbleClick: (news: NewsItem) => void;
  onBubbleHover: (news: NewsItem | null) => void;
  filters: MapFilters;
}

interface NewsItem {
  id: string;
  title: string;
  titleCn: string;
  summary: string;
  location: {
    lat: number;
    lng: number;
    name: string;
    country: string;
  };
  category: 'military' | 'political' | 'economic';
  importance: 'critical' | 'high' | 'medium' | 'low';
  source: string;
  publishedAt: string;
  originalUrl: string;
}
```

#### 2.3.2 AlertDialog 组件
```typescript
interface AlertDialogProps {
  alert: AlertItem;
  onDismiss: () => void;
  onViewDetail: () => void;
}

interface AlertItem {
  id: string;
  newsId: string;
  title: string;
  summary: string;
  importance: 'critical' | 'high';
  triggeredRule: string;
  triggeredAt: string;
}
```

---

## 3. 状态管理设计

### 3.1 News Store
```typescript
interface NewsState {
  // 数据
  newsList: NewsItem[];
  currentNews: NewsItem | null;
  mapNews: NewsItem[];
  
  // 筛选
  filters: {
    category: string[];
    region: string[];
    source: string[];
    dateRange: [Date, Date] | null;
    importance: string[];
  };
  
  // 分页
  pagination: {
    page: number;
    pageSize: number;
    total: number;
  };
  
  // 加载状态
  loading: boolean;
  error: string | null;
  
  // Actions
  fetchNews: () => Promise<void>;
  fetchNewsById: (id: string) => Promise<void>;
  setFilters: (filters: Partial<NewsState['filters']>) => void;
  setPage: (page: number) => void;
}
```

### 3.2 Alert Store
```typescript
interface AlertState {
  // 告警数据
  alerts: AlertItem[];
  unreadCount: number;
  
  // 规则配置
  rules: AlertRule[];
  
  // 弹窗控制
  activeAlert: AlertItem | null;
  showAlertDialog: boolean;
  
  // Actions
  fetchAlerts: () => Promise<void>;
  dismissAlert: (id: string) => void;
  markAsRead: (id: string) => void;
  addRule: (rule: AlertRule) => Promise<void>;
  deleteRule: (id: string) => Promise<void>;
  triggerAlert: (alert: AlertItem) => void;
}
```

---

## 4. API 接口设计

### 4.1 新闻接口

#### 获取新闻列表
```
GET /api/news
Query:
  - page: number
  - pageSize: number
  - category: string[]
  - region: string[]
  - source: string[]
  - startDate: string
  - endDate: string
  - importance: string[]
  - keyword: string

Response:
{
  code: 0,
  data: {
    list: NewsItem[],
    total: number,
    page: number,
    pageSize: number
  }
}
```

#### 获取地图新闻
```
GET /api/news/map
Query:
  - bounds: { north, south, east, west }
  - zoom: number
  - category: string[]

Response:
{
  code: 0,
  data: {
    news: NewsItem[],
    clusters: ClusterItem[]
  }
}
```

#### 获取新闻详情
```
GET /api/news/:id

Response:
{
  code: 0,
  data: {
    ...NewsItem,
    content: string,
    contentCn: string,
    aiSummary: string,
    relatedNews: NewsItem[]
  }
}
```

### 4.2 AI 接口

#### 翻译
```
POST /api/ai/translate
Body:
{
  text: string,
  from: string,
  to: string
}

Response:
{
  code: 0,
  data: {
    translated: string
  }
}
```

#### 生成摘要
```
POST /api/ai/summary
Body:
{
  newsId: string,
  format: 'intelligence' | 'brief'
}

Response:
{
  code: 0,
  data: {
    summary: string
  }
}
```

#### 深度研究
```
POST /api/ai/research
Body:
{
  newsId: string,
  type: 'full' | 'cause' | 'process' | 'impact' | 'prediction'
}

Response:
{
  code: 0,
  data: {
    research: {
      cause: string,
      process: string,
      currentStatus: string,
      impact: string,
      prediction: string
    }
  }
}
```

#### 问答
```
POST /api/ai/qa
Body:
{
  newsId: string,
  question: string,
  history: { role: string, content: string }[]
}

Response:
{
  code: 0,
  data: {
    answer: string
  }
}
```

### 4.3 告警接口

#### 获取告警列表
```
GET /api/alerts
Query:
  - status: 'unread' | 'read' | 'all'
  - page: number
  - pageSize: number

Response:
{
  code: 0,
  data: {
    list: AlertItem[],
    total: number,
    unreadCount: number
  }
}
```

#### 告警规则CRUD
```
GET    /api/alert-rules
POST   /api/alert-rules
PUT    /api/alert-rules/:id
DELETE /api/alert-rules/:id
```

### 4.4 WebSocket 事件

```typescript
// 连接
socket.connect('/ws')

// 订阅新闻更新
socket.on('news:new', (news: NewsItem) => {})
socket.on('news:update', (news: NewsItem) => {})

// 订阅告警
socket.on('alert:trigger', (alert: AlertItem) => {})

// 心跳
socket.on('ping', () => socket.emit('pong'))
```

---

## 5. 地图技术方案

### 5.1 Mapbox GL JS 配置
```typescript
const mapConfig = {
  style: 'mapbox://styles/mapbox/dark-v11',
  center: [105, 35], // 中国中心
  zoom: 3,
  minZoom: 1,
  maxZoom: 18,
  attributionControl: false,
};
```

### 5.2 气泡聚合算法
使用 Supercluster 进行点聚合：
```typescript
const cluster = new Supercluster({
  radius: 60,
  maxZoom: 14,
  map: (props) => ({
    importance: props.importance,
    category: props.category,
  }),
  reduce: (accumulated, props) => {
    // 聚合时保留最高重要度
    if (importanceOrder[props.importance] > importanceOrder[accumulated.importance]) {
      accumulated.importance = props.importance;
    }
  },
});
```

### 5.3 气泡样式
```typescript
const bubbleStyles = {
  critical: { color: '#ef4444', size: 24, pulse: true },
  high: { color: '#f97316', size: 20, pulse: false },
  medium: { color: '#eab308', size: 16, pulse: false },
  low: { color: '#22c55e', size: 12, pulse: false },
};

const categoryColors = {
  military: '#ef4444',
  political: '#3b82f6',
  economic: '#22c55e',
};
```

---

## 6. 性能优化策略

### 6.1 前端优化
- **代码分割**：React.lazy + Suspense 按路由分割
- **虚拟列表**：新闻列表使用 react-window
- **图片懒加载**：Intersection Observer
- **地图优化**：视口外气泡不渲染
- **缓存策略**：SWR/React Query 数据缓存

### 6.2 网络优化
- **请求合并**：批量获取新闻
- **增量更新**：WebSocket 推送增量
- **压缩**：Gzip/Brotli 压缩
- **CDN**：静态资源 CDN 加速

---

## 7. 安全设计

### 7.1 前端安全
- XSS 防护：React 自动转义 + DOMPurify
- CSRF 防护：Token 验证
- 敏感信息：不在前端存储敏感数据

### 7.2 认证授权
- JWT Token 认证
- Token 刷新机制
- 权限路由守卫

---

## 8. 部署架构

```
                    ┌─────────────┐
                    │   Nginx     │
                    │  (反向代理)  │
                    └──────┬──────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
           ▼               ▼               ▼
    ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
    │  前端静态   │ │  API服务    │ │  WebSocket  │
    │  资源服务   │ │  集群       │ │  服务       │
    └─────────────┘ └─────────────┘ └─────────────┘
```

---

*文档版本：1.0*
*创建日期：2026-01-20*
