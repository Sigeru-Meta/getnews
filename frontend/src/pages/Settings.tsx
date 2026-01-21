import { useState } from 'react'
import { Save, Bell, Globe, Palette, Shield, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useThemeStore } from '@/stores/themeStore'

export default function Settings() {
  const { theme, setTheme } = useThemeStore()
  const [settings, setSettings] = useState({
    alertSound: true,
    desktopNotification: true,
    autoPopup: true,
    popupDuration: 10,
    language: 'zh-CN',
    mapboxToken: '',
    aiApiKey: '',
    aiApiUrl: '',
  })

  const handleSave = () => {
    console.log('Saving settings:', settings)
  }

  return (
    <div className="space-y-3 p-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">系统设置</h1>
          <p className="text-xs text-muted-foreground">配置系统参数和偏好</p>
        </div>
        <Button size="sm" className="h-7 px-2 text-xs" onClick={handleSave}>
          <Save className="mr-1 h-3 w-3" />
          保存设置
        </Button>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader className="p-2">
            <CardTitle className="flex items-center gap-1 text-sm">
              <Bell className="h-3 w-3" />
              告警设置
            </CardTitle>
            <CardDescription className="text-[10px]">配置告警通知方式</CardDescription>
          </CardHeader>
          <CardContent className="p-2 pt-0 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium">声音提醒</p>
                <p className="text-[10px] text-muted-foreground">收到告警时播放提示音</p>
              </div>
              <Button
                variant={settings.alertSound ? 'default' : 'outline'}
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={() => setSettings({ ...settings, alertSound: !settings.alertSound })}
              >
                {settings.alertSound ? '开启' : '关闭'}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium">桌面通知</p>
                <p className="text-[10px] text-muted-foreground">通过浏览器发送桌面通知</p>
              </div>
              <Button
                variant={settings.desktopNotification ? 'default' : 'outline'}
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={() => setSettings({ ...settings, desktopNotification: !settings.desktopNotification })}
              >
                {settings.desktopNotification ? '开启' : '关闭'}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium">自动弹窗</p>
                <p className="text-[10px] text-muted-foreground">收到重要告警时自动弹出详情</p>
              </div>
              <Button
                variant={settings.autoPopup ? 'default' : 'outline'}
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={() => setSettings({ ...settings, autoPopup: !settings.autoPopup })}
              >
                {settings.autoPopup ? '开启' : '关闭'}
              </Button>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium">弹窗持续时间（秒）</p>
              <Input
                type="number"
                className="h-7 text-xs"
                value={settings.popupDuration}
                onChange={(e) => setSettings({ ...settings, popupDuration: parseInt(e.target.value) || 10 })}
                min={5}
                max={60}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-2">
            <CardTitle className="flex items-center gap-1 text-sm">
              <Palette className="h-3 w-3" />
              显示设置
            </CardTitle>
            <CardDescription className="text-[10px]">配置界面显示偏好</CardDescription>
          </CardHeader>
          <CardContent className="p-2 pt-0 space-y-2">
            <div className="space-y-1">
              <p className="text-xs font-medium">界面语言</p>
              <div className="flex gap-1">
                <Button
                  variant={settings.language === 'zh-CN' ? 'default' : 'outline'}
                  size="sm"
                  className="h-6 px-2 text-xs"
                  onClick={() => setSettings({ ...settings, language: 'zh-CN' })}
                >
                  简体中文
                </Button>
                <Button
                  variant={settings.language === 'en' ? 'default' : 'outline'}
                  size="sm"
                  className="h-6 px-2 text-xs"
                  onClick={() => setSettings({ ...settings, language: 'en' })}
                >
                  English
                </Button>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium">主题</p>
              <div className="flex gap-1">
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  size="sm"
                  className="h-6 px-2 text-xs"
                  onClick={() => setTheme('dark')}
                >
                  深色
                </Button>
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  size="sm"
                  className="h-6 px-2 text-xs"
                  onClick={() => setTheme('light')}
                >
                  浅色
                </Button>
                <Button
                  variant={theme === 'system' ? 'default' : 'outline'}
                  size="sm"
                  className="h-6 px-2 text-xs"
                  onClick={() => setTheme('system')}
                >
                  跟随系统
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-2">
            <CardTitle className="flex items-center gap-1 text-sm">
              <Globe className="h-3 w-3" />
              地图设置
            </CardTitle>
            <CardDescription className="text-[10px]">配置地图服务</CardDescription>
          </CardHeader>
          <CardContent className="p-2 pt-0 space-y-2">
            <div className="space-y-1">
              <p className="text-xs font-medium">Mapbox Access Token</p>
              <Input
                type="password"
                className="h-7 text-xs"
                placeholder="pk.eyJ1..."
                value={settings.mapboxToken}
                onChange={(e) => setSettings({ ...settings, mapboxToken: e.target.value })}
              />
              <p className="text-[10px] text-muted-foreground">
                从 mapbox.com 获取访问令牌
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-2">
            <CardTitle className="flex items-center gap-1 text-sm">
              <Database className="h-3 w-3" />
              AI 服务设置
            </CardTitle>
            <CardDescription className="text-[10px]">配置 AI 翻译和分析服务</CardDescription>
          </CardHeader>
          <CardContent className="p-2 pt-0 space-y-2">
            <div className="space-y-1">
              <p className="text-xs font-medium">API 地址</p>
              <Input
                type="text"
                className="h-7 text-xs"
                placeholder="https://api.openai.com/v1"
                value={settings.aiApiUrl}
                onChange={(e) => setSettings({ ...settings, aiApiUrl: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium">API Key</p>
              <Input
                type="password"
                className="h-7 text-xs"
                placeholder="sk-..."
                value={settings.aiApiKey}
                onChange={(e) => setSettings({ ...settings, aiApiKey: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="p-2">
            <CardTitle className="flex items-center gap-1 text-sm">
              <Shield className="h-3 w-3" />
              系统信息
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2 pt-0">
            <div className="grid gap-2 md:grid-cols-3">
              <div>
                <p className="text-[10px] text-muted-foreground">系统版本</p>
                <p className="text-xs font-medium">GPOMS v1.0.0</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">前端框架</p>
                <p className="text-xs font-medium">React 18 + TypeScript</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">构建时间</p>
                <p className="text-xs font-medium">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
