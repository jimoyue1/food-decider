import { useState, useEffect, useRef } from 'react'
import foodDatabase from '../data/foods.js'
import DecisionModal from '../components/DecisionModal.jsx'
import {
  getTimeSlot, timeSlotLabels, matchFood, randomPick,
  getTodayStats, updateTodayStats, addHistory,
  categoryColors, regionLabels,
} from '../utils/helpers.js'

const tabs = [
  { key: 'light', label: '🥗 轻食' },
  { key: 'takeout', label: '🍔 外卖' },
  { key: 'homecook', label: '🍳 家常' },
  { key: 'bbq', label: '🔥 烧烤' },
  { key: 'carbs', label: '🍜 碳水' },
  { key: 'dessert', label: '🧋 甜水' },
  { key: 'fruits', label: '🥬 果蔬' },
]

export default function HomePage({ onNavigate }) {
  const [activeCat, setActiveCat] = useState('takeout')
  const [showModal, setShowModal] = useState(false)
  const [decisionResult, setDecisionResult] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [shakeResult, setShakeResult] = useState(null)
  const [shaking, setShaking] = useState(false)
  const [stats, setStats] = useState(getTodayStats())
  const [lastDecision, setLastDecision] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('food-decider-last')
      if (raw) { const d = JSON.parse(raw); if (Date.now() - d.time < 864e5) setLastDecision(d) }
    } catch {}
  }, [])

  const shakingRef = useRef(false)

  const handleDecisionConfirm = (answers) => {
    const { food, reason } = matchFood(answers.time, answers.sport, answers.taste, answers.region, answers.goal)
    const result = { food, reason, category: food.category }
    setDecisionResult(result); setShowResult(true)
    try { localStorage.setItem('food-decider-last', JSON.stringify({ ...result, time: Date.now() })) } catch {}
    setLastDecision(result)
    addHistory({ type: 'decision', food: food.name, emoji: food.emoji })
    const s = updateTodayStats({ decisions: stats.decisions + 1, totalCal: stats.totalCal + food.calories, count: stats.count + 1 })
    setStats(s)
  }

  const handleView = (food) => {
    updateTodayStats({ views: stats.views + 1 })
    onNavigate('detail', food)
  }

  const handleShake = () => {
    if (shakingRef.current) return
    shakingRef.current = true
    setShaking(true)
    setShakeResult(null)
    if (navigator.vibrate) navigator.vibrate([30, 50, 30, 50, 30])

    let count = 0
    const iv = setInterval(() => {
      count++
      if (count >= 15) {
        clearInterval(iv)
        const r = randomPick()
        setShakeResult(r)
        setShaking(false)
        shakingRef.current = false
        addHistory({ type: 'shake', food: r.name, emoji: r.emoji })
        updateTodayStats({ shakes: stats.shakes + 1, totalCal: stats.totalCal + r.calories, count: stats.count + 1 })
      } else {
        // 动画期间快速闪动不同emoji
        const quickPick = foodDatabase[Math.floor(Math.random() * foodDatabase.length)]
        setShakeResult(quickPick)
      }
    }, 80)
  }

  const ts = getTimeSlot()
  const catFoods = foodDatabase.filter((f) => f.category === activeCat)
  const catInfo = categoryColors[activeCat] || categoryColors.carbs

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Nav */}
      <header className="px-5 pt-10 pb-4 flex items-center justify-between" style={{ background: 'var(--bg)' }}>
        <h1 className="text-xl font-extrabold" style={{ color: 'var(--primary)' }}>🍔 纠结食堂</h1>
        <button onClick={() => onNavigate('profile')}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-sm text-lg" style={{ border: '1px solid #eee' }}>⚙️</button>
      </header>

      {/* CTA */}
      <section className="px-5 pb-5 text-center">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--dark)', fontSize: '27px' }}>今天到底吃什么？</h2>
        <p className="text-sm mt-1.5" style={{ color: 'var(--text-light)' }}>3秒终结纠结，闭着眼选都好吃</p>
        <button onClick={() => { setShowModal(true); setShowResult(false) }}
          className="w-full py-4 mt-4 rounded-3xl text-white font-bold text-lg active:scale-[0.97] animate-[sparkle_2s_infinite]"
          style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6B35)', boxShadow: 'var(--shadow)' }}>✨ 帮帮我！✨</button>
        {lastDecision && !showResult && (
          <div className="mt-3 py-2.5 px-4 rounded-xl text-sm cursor-pointer active:scale-[0.98]" style={{ background: 'var(--primary-bg)', color: 'var(--primary)' }}
            onClick={() => { setDecisionResult(lastDecision); setShowResult(true) }}>
            📋 上次：{lastDecision.food.emoji} {lastDecision.food.name}</div>
        )}
      </section>

      {/* 决策结果卡片 —— 两级展示 */}
      {showResult && decisionResult && (
        <div className="mx-5 mb-5 rounded-2xl overflow-hidden animate-[slideUp_0.4s]" style={{ background: 'var(--card)', border: '2px solid var(--primary)', boxShadow: 'var(--shadow)' }}>
          <div className="text-center px-5 pt-5 pb-3">
            <p className="text-sm font-medium mb-3" style={{ color: 'var(--text-light)' }}>🎯 今日推荐组合</p>
            {/* 第一级：类别大标题 */}
            <div className={`inline-block px-5 py-2 rounded-2xl text-lg font-bold mb-3 ${categoryColors[decisionResult.food.category]?.bg} ${categoryColors[decisionResult.food.category]?.text}`}>
              {categoryColors[decisionResult.food.category]?.label}
            </div>
            <div className="text-6xl mb-2">{decisionResult.food.emoji}</div>
            {/* 第二级：具体食物 */}
            <h3 className="text-xl font-bold" style={{ color: 'var(--text)' }}>{decisionResult.food.name}</h3>
            <div className="flex items-center justify-center gap-2 mt-2 flex-wrap">
              <span className="text-xs px-2.5 py-1 rounded-full text-white" style={{ background: 'var(--primary)' }}>
                {regionLabels[decisionResult.food.region] || decisionResult.food.region}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: '#FFF3E0', color: '#E65100' }}>🔥{decisionResult.food.calories}大卡</span>
              <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: '#E8F5E9', color: '#2E7D32' }}>💪{decisionResult.food.protein}g</span>
            </div>
            <p className="text-sm mt-3 italic" style={{ color: 'var(--text-light)' }}>💬 {decisionResult.reason}</p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-light)' }}>📝 {decisionResult.food.tips}</p>
            <div className="flex gap-3 mt-4 pb-2">
              <button onClick={() => onNavigate('detail', decisionResult.food)}
                className="flex-1 py-2.5 rounded-2xl text-sm font-medium border active:scale-[0.97]" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>📋 详情</button>
              <button onClick={() => setShowResult(false)}
                className="flex-1 py-2.5 rounded-2xl text-sm font-medium text-white active:scale-[0.97]" style={{ background: 'var(--primary)' }}>🔄 换一个</button>
            </div>
          </div>
        </div>
      )}

      {/* 7 Tabs 横向滚动 */}
      <div className="px-5">
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => setActiveCat(t.key)}
              className="flex-shrink-0 py-2 px-4 rounded-2xl text-xs font-medium transition-all active:scale-[0.97]"
              style={{ background: activeCat === t.key ? 'var(--primary)' : 'var(--card)', color: activeCat === t.key ? '#fff' : 'var(--text)',
                boxShadow: activeCat === t.key ? 'var(--shadow)' : '0 1px 3px rgba(0,0,0,0.05)' }}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* 食物列表 */}
      <div className="flex-1 px-5 mt-3 pb-28 overflow-y-auto">
        <div className="space-y-3">
          {catFoods.map((f) => (
            <div key={f.id} onClick={() => handleView(f)}
              className="flex items-center gap-3 rounded-2xl p-4 active:scale-[0.98] transition-all cursor-pointer"
              style={{ background: 'var(--card)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <div className="text-4xl flex-shrink-0">{f.emoji}</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${categoryColors[f.category]?.bg} ${categoryColors[f.category]?.text}`}>
                    {categoryColors[f.category]?.label?.slice(0, 2)}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500">{regionLabels[f.region]?.split(' ')[1]}</span>
                </div>
                <h3 className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{f.name}</h3>
                <div className="flex items-center gap-2 mt-1 text-xs" style={{ color: 'var(--text-light)' }}>
                  <span>🔥{f.calories}kcal</span><span>💪{f.protein}g</span></div>
              </div>
              <div className="text-lg flex-shrink-0" style={{ color: 'var(--text-light)' }}>👉</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto px-5 py-3"
        style={{ background: 'rgba(255,249,240,0.95)', backdropFilter: 'blur(8px)', borderTop: '1px solid #eee' }}>
        {shakeResult && !shaking ? (
          /* 摇一摇结果展示 */
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-3 mb-2 border border-orange-100 animate-[slideUp_0.3s]">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{shakeResult.emoji}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{shakeResult.name}</span>
                  <span className="text-xs bg-orange-500 text-white px-1.5 py-0.5 rounded-full">摇出来</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5 text-xs" style={{ color: 'var(--text-light)' }}>
                  <span>🔥{shakeResult.calories}kcal</span><span>💪{shakeResult.protein}g</span>
                </div>
                <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-light)' }}>{shakeResult.tips}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              <button onClick={() => { setShakeResult(null); handleShake() }}
                className="flex-1 py-2 text-xs rounded-xl font-medium border border-orange-200 text-orange-500 active:scale-[0.97]">🔄 再摇一次</button>
              <button onClick={() => setShakeResult(null)}
                className="flex-1 py-2 text-xs rounded-xl font-medium bg-white border border-gray-200 text-gray-500 active:scale-[0.97]">✕ 关闭</button>
            </div>
          </div>
        ) : (
          /* 摇一摇按钮 + 统计 */
          <div className="flex gap-3">
            <button onClick={handleShake} disabled={shaking}
              className={`flex-1 py-3.5 rounded-2xl font-bold text-sm active:scale-[0.97] transition-all ${shaking ? 'animate-[shake_0.1s_infinite]' : ''}`}
              style={{ background: shaking ? 'var(--primary-bg)' : 'var(--primary)', color: shaking ? 'var(--primary)' : '#fff' }}>
              {shaking ? '🎲 摇呀摇…' : '🎲 随意摇一摇'}
            </button>
            <button className="flex-shrink-0 py-3.5 px-4 rounded-2xl text-sm font-medium active:scale-[0.97]"
              style={{ background: 'var(--card)', color: 'var(--text)', border: '1px solid #eee' }}>
              📊{stats.decisions + stats.shakes}次
            </button>
          </div>
        )}
        <p className="text-center text-[10px] mt-1.5" style={{ color: 'var(--text-light)' }}>
          当前时段 · {timeSlotLabels[ts]} · 结果已为您过滤
        </p>
        <p className="text-center mt-1">
          <span onClick={() => onNavigate('download')} className="text-[10px] cursor-pointer active:opacity-70 underline-offset-2"
            style={{ color: 'var(--primary)', textDecoration: 'underline' }}>📲 下载 App 到手机</span>
        </p>
      </footer>

      <DecisionModal isOpen={showModal} onClose={() => setShowModal(false)} onConfirm={handleDecisionConfirm} />
    </div>
  )
}
