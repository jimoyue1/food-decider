import { useState, useEffect } from 'react'
import { randomPick, isFavorited, addFavorite, removeFavorite, addHistory, categoryColors, regionLabels } from '../utils/helpers.js'
import foodDatabase from '../data/foods.js'

export default function DetailPage({ food, onBack, onNavigate }) {
  const [faved, setFaved] = useState(false)
  useEffect(() => { if (food) setFaved(isFavorited(food.id)) }, [food])
  if (!food) { onBack(); return null }

  const handleFav = () => {
    if (faved) { removeFavorite(food.id); setFaved(false) }
    else { addFavorite(food); setFaved(true); addHistory({ type: 'favorite', food: food.name, emoji: food.emoji }) }
  }
  const handleChange = () => {
    const same = foodDatabase.filter((f) => f.category === food.category && f.id !== food.id)
    const next = same.length > 0 ? same[Math.floor(Math.random() * same.length)] : randomPick()
    addHistory({ type: 'change', food: next.name, emoji: next.emoji })
    onNavigate('detail', next)
  }

  const catInfo = categoryColors[food.category] || categoryColors.carbs
  const timeLabels = { '早': '早餐', '午': '午餐', '晚': '晚餐', '深夜': '宵夜' }
  const bestTime = food.tags.filter(t => timeLabels[t]).map(t => timeLabels[t]).join(' / ') || '全天候'

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      <header className="px-5 pt-10 pb-4 flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-sm active:scale-90"
          style={{ border: '1px solid #eee' }}>←</button>
        <h1 className="text-lg font-bold" style={{ color: 'var(--text)' }}>食物详情</h1>
      </header>

      <div className="text-center py-4">
        <div className="text-7xl animate-[float_3s_ease-in-out_infinite]">{food.emoji}</div>
      </div>

      <div className="px-5 text-center">
        <h2 className="text-xl font-bold" style={{ color: 'var(--text)' }}>{food.name}</h2>
        <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
          <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${catInfo.bg} ${catInfo.text}`}>{catInfo.label}</span>
          <span className="text-xs px-3 py-1.5 rounded-full text-white" style={{ background: 'var(--primary)' }}>{regionLabels[food.region] || food.region}</span>
          <span className="text-xs px-3 py-1.5 rounded-full" style={{ background: '#FFF3E0', color: '#E65100' }}>🔥{food.calories}大卡</span>
          <span className="text-xs px-3 py-1.5 rounded-full" style={{ background: '#E8F5E9', color: '#2E7D32' }}>💪{food.protein}g</span>
        </div>
      </div>

      <div className="px-5 mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-2xl p-3 text-center" style={{ background: 'var(--card)' }}>
          <div className="text-xl mb-1">🍽️</div>
          <p className="text-xs" style={{ color: 'var(--text)' }}>{catInfo.label}</p>
        </div>
        <div className="rounded-2xl p-3 text-center" style={{ background: 'var(--card)' }}>
          <div className="text-xl mb-1">🌏</div>
          <p className="text-xs" style={{ color: 'var(--text)' }}>{regionLabels[food.region]}</p>
        </div>
        <div className="rounded-2xl p-3 text-center" style={{ background: 'var(--card)' }}>
          <div className="text-xl mb-1">⏰</div>
          <p className="text-xs" style={{ color: 'var(--text)' }}>{bestTime}</p>
        </div>
      </div>

      <div className="px-5 mt-4 pb-28">
        <div className="rounded-2xl p-5" style={{ background: 'var(--card)' }}>
          <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--text)' }}>📋 怎么做/怎么点</h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-light)' }}>{food.tips}</p>
        </div>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto px-5 py-3 flex gap-3"
        style={{ background: 'rgba(255,249,240,0.95)', backdropFilter: 'blur(8px)', borderTop: '1px solid #eee' }}>
        <button onClick={handleFav}
          className="flex-1 py-3.5 rounded-2xl text-sm font-bold active:scale-[0.97]"
          style={{ background: faved ? '#FFF0F0' : 'var(--card)', color: faved ? '#E53935' : 'var(--text)', border: faved ? '1px solid #FFCDD2' : '1px solid #eee' }}>
          {faved ? '❤️ 已收藏' : '🤍 收藏'}</button>
        <button onClick={handleChange}
          className="flex-1 py-3.5 rounded-2xl text-sm font-bold text-white active:scale-[0.97]"
          style={{ background: 'var(--primary)' }}>🔄 换一个</button>
      </footer>
    </div>
  )
}
