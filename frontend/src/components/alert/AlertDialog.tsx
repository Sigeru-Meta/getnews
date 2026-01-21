import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, X, ExternalLink, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAlertStore } from '@/stores/alertStore'
import type { AlertItem } from '@/types'
import { formatDate, importanceLabels } from '@/lib/utils'

interface AlertDialogProps {
  alert: AlertItem
}

export default function AlertDialog({ alert }: AlertDialogProps) {
  const navigate = useNavigate()
  const { closeAlertDialog, markAsRead, settings } = useAlertStore()

  useEffect(() => {
    if (settings.popupDuration > 0) {
      const timer = setTimeout(() => {
        closeAlertDialog()
      }, settings.popupDuration)
      return () => clearTimeout(timer)
    }
  }, [settings.popupDuration, closeAlertDialog])

  const handleViewDetail = () => {
    markAsRead(alert.id)
    closeAlertDialog()
    navigate(`/news/${alert.newsId}`)
  }

  const handleDismiss = () => {
    markAsRead(alert.id)
    closeAlertDialog()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
      <div className="fixed inset-0 bg-black/50" onClick={handleDismiss} />
      <div className="relative z-10 w-full max-w-lg animate-in fade-in slide-in-from-top-4 duration-300">
        <div className="rounded-lg border border-destructive/50 bg-card shadow-2xl">
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/20">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold">舆情告警</h3>
                <p className="text-xs text-muted-foreground">
                  {formatDate(alert.triggeredAt, 'full')}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleDismiss}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-4">
            <div className="mb-3 flex items-center gap-2">
              <Badge variant={alert.importance as 'critical' | 'high'}>
                {importanceLabels[alert.importance]}
              </Badge>
              <span className="text-xs text-muted-foreground">
                触发规则: {alert.triggeredRule}
              </span>
            </div>

            <h4 className="mb-2 text-lg font-medium leading-tight">
              {alert.titleCn || alert.title}
            </h4>

            <p className="mb-4 text-sm text-muted-foreground line-clamp-3">
              {alert.summary}
            </p>

            {alert.location && (
              <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{alert.location.name}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-border p-4">
            <Button variant="outline" onClick={handleDismiss}>
              稍后查看
            </Button>
            <Button onClick={handleViewDetail}>
              <ExternalLink className="mr-2 h-4 w-4" />
              查看详情
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
