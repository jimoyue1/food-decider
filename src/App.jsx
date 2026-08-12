import { useState, useEffect } from 'react'
import HomePage from './pages/HomePage.jsx'
import DetailPage from './pages/DetailPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import DownloadPage from './pages/DownloadPage.jsx'
import './App.css'

/**
 * 纠结食堂 · 食物决策器
 * 三页面架构：首页决策大厅 / 食物详情 / 我的
 */
export default function App() {
  const [page, setPage] = useState('home')
  const [detailFood, setDetailFood] = useState(null)

  // 恢复深色模式 + SPA 路径恢复
  useEffect(() => {
    if (localStorage.getItem('fd-dark') === '1') {
      document.body.classList.add('dark')
    }
    // GitHub Pages SPA: 从 404 页面恢复路径
    try {
      const savedPath = sessionStorage.getItem('__spa_path__')
      if (savedPath) {
        sessionStorage.removeItem('__spa_path__')
        const path = savedPath.replace('/food-decider/', '').replace('/food-decider', '')
        if (path === 'profile') setPage('profile')
        else if (path === 'download') setPage('download')
        else setPage('home')
      }
    } catch {}
  }, [])

  // 页面导航（同步更新 URL）
  const navigate = (target, food) => {
    const base = '/food-decider'
    if (target === 'detail' && food) {
      setDetailFood(food)
      setPage('detail')
      window.history.pushState({}, '', base + '/detail')
    } else if (target === 'profile') {
      setPage('profile')
      window.history.pushState({}, '', base + '/profile')
    } else if (target === 'download') {
      setPage('download')
      window.history.pushState({}, '', base + '/download')
    } else if (target === 'home') {
      setPage('home')
      window.history.pushState({}, '', base + '/')
    }
  }

  // 返回上一页
  const goBack = () => {
    setPage('home')
    window.history.pushState({}, '', '/food-decider/')
  }

  return (
    <div className="max-w-md mx-auto min-h-screen relative overflow-x-hidden" style={{ background: 'var(--bg)' }}>
      {page === 'home' && <HomePage onNavigate={navigate} />}
      {page === 'detail' && <DetailPage food={detailFood} onBack={goBack} onNavigate={navigate} />}
      {page === 'profile' && <ProfilePage onBack={goBack} onNavigate={navigate} />}
      {page === 'download' && <DownloadPage onBack={goBack} />}
    </div>
  )
}
