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

  // 恢复深色模式
  useEffect(() => {
    if (localStorage.getItem('fd-dark') === '1') {
      document.body.classList.add('dark')
    }
  }, [])

  // 页面导航
  const navigate = (target, food) => {
    if (target === 'detail' && food) {
      setDetailFood(food)
      setPage('detail')
    } else if (target === 'profile') {
      setPage('profile')
    } else if (target === 'download') {
      setPage('download')
    } else if (target === 'home') {
      setPage('home')
    }
  }

  // 返回上一页
  const goBack = () => {
    setPage('home')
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
