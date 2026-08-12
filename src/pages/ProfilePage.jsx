import { useState, useEffect } from 'react'
import { getFavorites, removeFavorite, getHistory, getTodayStats, saveJSON } from '../utils/helpers.js'

export default function ProfilePage({ onBack, onNavigate }) {
  const [nickname, setNickname] = useState('纠结星人')
  const [editing, setEditing] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [history, setHistory] = useState([])
  const [stats, setStats] = useState(getTodayStats())
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    setFavorites(getFavorites())
    setHistory(getHistory())
    const dm = document.body.classList.contains('dark')
    setDarkMode(dm)
  }, [])

  // 深色模式切换
  const toggleDarkMode = () => {
    const next = !darkMode
    setDarkMode(next)
    if (next) {
      document.body.classList.add('dark')
      localStorage.setItem('fd-dark', '1')
    } else {
      document.body.classList.remove('dark')
      localStorage.removeItem('fd-dark')
    }
  }

  // 重置所有数据
  const handleReset = () => {
    if (window.confirm('确定要清除所有数据吗？包括收藏、历史和统计。此操作不可恢复。')) {
      localStorage.removeItem('fd-fav')
      localStorage.removeItem('fd-history')
      localStorage.removeItem('fd-stats')
      localStorage.removeItem('food-decider-last')
      setFavorites([])
      setHistory([])
      setStats({ date: new Date().toDateString(), views: 0, decisions: 0, shakes: 0, totalCal: 0, count: 0 })
    }
  }

  // 分享
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: '纠结食堂 · 食物决策器',
        text: '专治选择困难症！帮你3秒决定吃什么 🍔',
        url: window.location.href,
      }).catch(() => {})
    } else {
      alert('你的浏览器不支持分享功能，可以截图发给朋友哦～')
    }
  }

  const avgCal = stats.count > 0 ? Math.round(stats.totalCal / stats.count) : 0

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* 顶部 */}
      <header className="px-5 pt-10 pb-4 flex items-center gap-3" style={{ background: 'var(--bg)' }}>
        <button
          onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-sm text-lg active:scale-90 transition-all"
          style={{ border: '1px solid #eee' }}
        >
          ←
        </button>
        <h1 className="text-lg font-bold" style={{ color: 'var(--text)' }}>我的</h1>
      </header>

      {/* 头像区 */}
      <div className="px-5 pb-5">
        <div className="flex items-center gap-4 rounded-2xl p-5" style={{ background: 'var(--card)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div className="text-5xl">🍔</div>
          <div className="flex-1">
            {editing ? (
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                onBlur={() => setEditing(false)}
                onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
                autoFocus
                className="text-lg font-bold w-full border-b-2 outline-none"
                style={{ borderColor: 'var(--primary)', color: 'var(--text)', background: 'transparent' }}
                maxLength={12}
              />
            ) : (
              <h2
                className="text-lg font-bold cursor-pointer"
                style={{ color: 'var(--text)' }}
                onClick={() => setEditing(true)}
              >
                {nickname} ✏️
              </h2>
            )}
            <p className="text-xs mt-1" style={{ color: 'var(--text-light)' }}>
              今日浏览 {stats.views} · 决策 {stats.decisions} · 摇一摇 {stats.shakes}
            </p>
            {avgCal > 0 && (
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-light)' }}>
                推荐食物平均 🔥 {avgCal} 大卡
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 收藏夹 */}
      <div className="px-5 pb-4">
        <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--text)' }}>
          ❤️ 我的收藏（{favorites.length}）
        </h3>
        {favorites.length === 0 ? (
          <div className="rounded-2xl p-6 text-center" style={{ background: 'var(--card)' }}>
            <p className="text-sm" style={{ color: 'var(--text-light)' }}>还没有收藏，去首页逛逛吧</p>
          </div>
        ) : (
          <div className="space-y-2">
            {favorites.map((f) => (
              <div
                key={f.id}
                className="flex items-center gap-3 rounded-2xl p-3 active:scale-[0.98] transition-all cursor-pointer"
                style={{ background: 'var(--card)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
                onClick={() => onNavigate('detail', f)}
              >
                <span className="text-3xl">{f.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--text)' }}>{f.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-light)' }}>🔥 {f.calories} kcal · 💪 {f.protein}g 蛋白</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    removeFavorite(f.id)
                    setFavorites(getFavorites())
                  }}
                  className="text-sm px-3 py-1 rounded-xl active:scale-90 transition-all"
                  style={{ color: '#E53935', background: '#FFF0F0' }}
                >
                  取消
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 历史决策 */}
      <div className="px-5 pb-4">
        <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--text)' }}>
          ⏰ 最近决策（{history.length}）
        </h3>
        {history.length === 0 ? (
          <div className="rounded-2xl p-6 text-center" style={{ background: 'var(--card)' }}>
            <p className="text-sm" style={{ color: 'var(--text-light)' }}>还没有决策记录</p>
          </div>
        ) : (
          <div className="space-y-1.5 max-h-64 overflow-y-auto">
            {history.slice(0, 10).map((h, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-2 px-3 rounded-xl"
                style={{ background: 'var(--card)' }}
              >
                <span className="text-xl">{h.emoji}</span>
                <span className="text-sm flex-1 truncate" style={{ color: 'var(--text)' }}>{h.food}</span>
                <span className="text-xs flex-shrink-0" style={{ color: 'var(--text-light)' }}>
                  {new Date(h.ts).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 设置 */}
      <div className="px-5 pb-28">
        <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--text)' }}>⚙️ 设置</h3>
        <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--card)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          {/* 深色模式 */}
          <div
            className="flex items-center justify-between px-5 py-4 cursor-pointer active:bg-gray-50 transition-all"
            style={{ borderBottom: '1px solid #f0f0f0' }}
            onClick={toggleDarkMode}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">🌙</span>
              <span className="text-sm" style={{ color: 'var(--text)' }}>深色模式</span>
            </div>
            <div
              className="w-12 h-7 rounded-full relative transition-all"
              style={{ background: darkMode ? 'var(--primary)' : '#DDD' }}
            >
              <div
                className="w-5 h-5 rounded-full bg-white absolute top-1 shadow-sm transition-all"
                style={{ left: darkMode ? '26px' : '2px' }}
              />
            </div>
          </div>

          {/* 重置 */}
          <div
            className="flex items-center justify-between px-5 py-4 cursor-pointer active:bg-gray-50 transition-all"
            style={{ borderBottom: '1px solid #f0f0f0' }}
            onClick={handleReset}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">🗑️</span>
              <span className="text-sm" style={{ color: '#E53935' }}>重置所有数据</span>
            </div>
            <span style={{ color: 'var(--text-light)' }}>→</span>
          </div>

          {/* 分享 */}
          <div
            className="flex items-center justify-between px-5 py-4 cursor-pointer active:bg-gray-50 transition-all"
            onClick={handleShare}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">📱</span>
              <span className="text-sm" style={{ color: 'var(--text)' }}>分享给朋友</span>
            </div>
            <span style={{ color: 'var(--text-light)' }}>→</span>
          </div>
        </div>

        <p className="text-center text-xs mt-6" style={{ color: 'var(--text-light)' }}>
          纠结食堂 · 专治选择困难
        </p>
      </div>
    </div>
  )
}
