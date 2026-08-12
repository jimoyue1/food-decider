/**
 * 纠结食堂 · 两步走匹配算法 + localStorage
 */
import foodDatabase from '../data/foods.js'

// 时段判断
export function getTimeSlot(h = new Date().getHours()) {
  if (h >= 6 && h < 10) return '早'
  if (h >= 10 && h < 17) return '午'
  if (h >= 17 && h < 22) return '晚'
  return '深夜'
}

export const timeSlotLabels = { 早: '☀️ 早晨好', 午: '☀️ 中午好', 晚: '🌇 晚上好', 深夜: '🌙 夜深了' }

// 类别配色映射
export const categoryColors = {
  light:    { bg: 'bg-emerald-100', text: 'text-emerald-700', label: '🥗 清爽轻食' },
  takeout:  { bg: 'bg-orange-100', text: 'text-orange-700', label: '🍔 外卖江湖' },
  homecook: { bg: 'bg-amber-100', text: 'text-amber-700', label: '🍳 家常烟火' },
  bbq:      { bg: 'bg-red-100', text: 'text-red-700', label: '🔥 深夜烧烤' },
  carbs:    { bg: 'bg-yellow-100', text: 'text-yellow-700', label: '🍜 碳水快乐屋' },
  dessert:  { bg: 'bg-pink-100', text: 'text-pink-700', label: '🧋 甜水铺子' },
  fruits:   { bg: 'bg-green-100', text: 'text-green-700', label: '🥬 果蔬时刻' },
}

// 地区标签
export const regionLabels = {
  chuan: '🌶️ 川渝', yue: '🦐 粤闽', dongbei: '🥩 东北',
  xibei: '🍜 西北', jiangzhe: '🍬 江浙沪', yungui: '🌿 云贵湘',
}

/**
 * 两步走匹配算法
 * Step 1: 按条件筛选 → 统计最高频类别
 * Step 2: 在该类别下随机抽一道
 */
export function matchFood(time, exercised, taste, region, goal) {
  let candidates = [...foodDatabase]

  // --- 1. 时段过滤 ---
  if (time === '早') {
    candidates = candidates.filter((f) => f.tags.includes('早'))
  } else if (time === '深夜') {
    const latePool = candidates.filter((f) => f.tags.includes('深夜') || f.category === 'bbq')
    if (latePool.length > 0) candidates = latePool
  }

  // --- 2. 口味过滤 ---
  if (taste !== '随意') {
    const tf = candidates.filter((f) => f.tags.includes(taste))
    if (tf.length > 0) candidates = tf
  }

  // --- 3. 地区过滤 ---
  if (region !== 'all') {
    const rf = candidates.filter((f) => f.region === region)
    if (rf.length > 0) candidates = rf
  }

  // --- 4. 目标过滤 ---
  if (goal === 'light') {
    const gf = candidates.filter((f) => f.category === 'light' || f.category === 'fruits')
    if (gf.length > 0) candidates = gf
  }
  // '放纵' 不过滤

  // --- 5. 兜底 ---
  if (candidates.length === 0) {
    if (region !== 'all') {
      candidates = foodDatabase.filter((f) => f.tags.includes(time) || f.tags.includes(taste))
    }
    if (candidates.length === 0) candidates = foodDatabase
  }

  // --- Step 1: 统计类别频率 ---
  const categoryCount = {}
  candidates.forEach((f) => {
    categoryCount[f.category] = (categoryCount[f.category] || 0) + 1
  })

  // 找最高频类别
  let bestCategory = 'carbs' // 兜底
  let maxCount = 0
  Object.entries(categoryCount).forEach(([cat, count]) => {
    if (count > maxCount) { maxCount = count; bestCategory = cat }
  })

  // 如果有并列最高 → 随机选
  const tied = Object.entries(categoryCount).filter(([, c]) => c === maxCount)
  if (tied.length > 1) bestCategory = tied[Math.floor(Math.random() * tied.length)][0]

  // --- Step 2: 从最佳类别中随机抽 ---
  const inCategory = candidates.filter((f) => f.category === bestCategory)
  const food = inCategory[Math.floor(Math.random() * inCategory.length)]

  // 兜底
  if (!food) {
    const fallback = foodDatabase.find((f) => f.category === 'carbs')
    return { food: fallback, reason: '别纠结了，来碗蛋炒饭就是最好的！' }
  }

  const reason = buildReason(time, exercised, taste, region, goal, food)
  return { food, reason }
}

function buildReason(time, exercised, taste, region, goal, food) {
  const pool = []
  if (time === '深夜') pool.push('大半夜的', '深夜放毒时间，', '夜深人静最适合，')
  else if (time === '早') pool.push('一日之计在于晨，', '早上吃好一天不垮，', '迎着朝阳来一份，')
  else pool.push('别纠结了，', '就它了，', '闭眼选就对了，')

  if (goal === 'light') pool.push('清爽又不委屈嘴，')
  else if (exercised === '已运动') pool.push('练都练了必须犒劳一下，')
  else pool.push('没运动又怎样吃开心最重要，')

  const regionStr = region !== 'all' ? regionLabels[region]?.split(' ')[1] || '' : ''
  const prefix = pick(pool)

  return `${prefix}${regionStr ? '地道' + regionStr + '风味，' : ''}来一份${food.name}！`
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)] }

/** 随机摇一摇 */
export function randomPick() {
  const timeSlot = getTimeSlot()
  const h = new Date().getHours()
  let pool = [...foodDatabase]
  if (h >= 22 || h < 6) pool = pool.filter((f) => f.category === 'bbq' || f.tags.includes('深夜'))
  else if (h >= 6 && h < 10) pool = pool.filter((f) => f.tags.includes('早') && f.category !== 'bbq')
  if (pool.length === 0) pool = foodDatabase
  return pool[Math.floor(Math.random() * pool.length)]
}

// ========== localStorage ==========
export function loadJSON(k, fb = null) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb } catch { return fb } }
export function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
export function getFavorites() { return loadJSON('fd-fav', []) }
export function addFavorite(food) { const f = getFavorites(); if (!f.find(x => x.id === food.id)) { f.unshift(food); saveJSON('fd-fav', f) } return f }
export function removeFavorite(id) { const f = getFavorites().filter(x => x.id !== id); saveJSON('fd-fav', f); return f }
export function isFavorited(id) { return getFavorites().some(x => x.id === id) }
export function getHistory() { return loadJSON('fd-history', []) }
export function addHistory(e) { const h = getHistory(); h.unshift({ ...e, ts: Date.now() }); saveJSON('fd-history', h.slice(0, 10)); return h }
export function getTodayStats() { const t = new Date().toDateString(); const r = loadJSON('fd-stats'); if (!r || r.date !== t) return { date: t, views: 0, decisions: 0, shakes: 0, totalCal: 0, count: 0 }; return r }
export function updateTodayStats(u) { const s = getTodayStats(); const m = { ...s, ...u }; saveJSON('fd-stats', m); return m }
