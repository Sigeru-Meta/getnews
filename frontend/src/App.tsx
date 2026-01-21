import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import MapView from './pages/MapView'
import NewsList from './pages/NewsList'
import NewsDetail from './pages/NewsDetail'
import AlertCenter from './pages/AlertCenter'
import DataSources from './pages/DataSources'
import Settings from './pages/Settings'
import { useAlertStore } from './stores/alertStore'
import AlertDialog from './components/alert/AlertDialog'
import { useThemeStore, applyTheme } from './stores/themeStore'

function App() {
  const { activeAlert, showAlertDialog } = useAlertStore()
  const { theme } = useThemeStore()

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  return (
    <>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/news" element={<NewsList />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/alerts" element={<AlertCenter />} />
          <Route path="/sources" element={<DataSources />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </MainLayout>
      
      {showAlertDialog && activeAlert && (
        <AlertDialog alert={activeAlert} />
      )}
    </>
  )
}

export default App
