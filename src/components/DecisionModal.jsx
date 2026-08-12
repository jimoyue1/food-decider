import { useState } from 'react'

const questions = [
  { key: 'time', title: 'Q1 · 现在几点？', options: [
    { label: '🌅 早上', value: '早' }, { label: '☀️ 中午', value: '午' },
    { label: '🌇 晚上', value: '晚' }, { label: '🌙 深夜', value: '深夜' },
  ]},
  { key: 'sport', title: 'Q2 · 今天运动了吗？', options: [
    { label: '💪 运动了', value: '已运动' }, { label: '🛋️ 没运动', value: '未运动' },
  ]},
  { key: 'taste', title: 'Q3 · 此刻最想吃啥口味？', options: [
    { label: '🥗 清淡', value: '清淡' }, { label: '🌶️ 重口', value: '重口' },
    { label: '🍰 甜', value: '甜' }, { label: '🤷 随意', value: '随意' },
  ]},
  { key: 'region', title: 'Q4 · 想吃哪里的风味？', options: [
    { label: '🌶️ 川渝麻辣', value: 'chuan' }, { label: '🦐 粤闽鲜香', value: 'yue' },
    { label: '🥩 东北硬菜', value: 'dongbei' }, { label: '🍜 西北面食', value: 'xibei' },
    { label: '🍬 江浙甜口', value: 'jiangzhe' }, { label: '🌿 云贵酸辣', value: 'yungui' },
    { label: '🤷 天南海北', value: 'all' },
  ]},
  { key: 'goal', title: 'Q5 · 今天想怎么吃？', options: [
    { label: '🔥 放纵一把（不限制）', value: 'indulge' },
    { label: '🥗 清爽一些', value: 'light' },
  ]},
]

const answerLabels = {
  '早': '🌅 早上', '午': '☀️ 中午', '晚': '🌇 晚上', '深夜': '🌙 深夜',
  '已运动': '💪 运动了', '未运动': '🛋️ 没运动',
  '清淡': '🥗 清淡', '重口': '🌶️ 重口', '甜': '🍰 甜', '随意': '🤷 随意',
  'chuan': '🌶️ 川渝', 'yue': '🦐 粤闽', 'dongbei': '🥩 东北',
  'xibei': '🍜 西北', 'jiangzhe': '🍬 江浙沪', 'yungui': '🌿 云贵湘', 'all': '🤷 天南海北',
  'indulge': '🔥 放纵一把', 'light': '🥗 清爽一些',
}

export default function DecisionModal({ isOpen, onClose, onConfirm }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})

  const handleClose = () => { setStep(0); setAnswers({}); onClose() }

  const handleSelect = (value) => {
    const key = questions[step].key
    const na = { ...answers, [key]: value }
    setAnswers(na)
    if (step < questions.length - 1) setStep(step + 1)
  }

  const handleConfirm = () => {
    onConfirm(answers)
    setStep(0); setAnswers({})
    onClose()
  }

  if (!isOpen) return null
  const allDone = Object.keys(answers).length === questions.length

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 animate-[fadeIn_0.2s]" onClick={handleClose} />
      <div className="relative w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden animate-[slideUp_0.3s]"
        style={{ background: 'var(--card)' }}>
        {/* 头部 */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold" style={{ color: 'var(--text)' }}>🤔 帮帮你决策</h3>
            <button onClick={handleClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400">✕</button>
          </div>
          <div className="flex gap-1 mt-3">
            {questions.map((_, i) => (
              <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
                style={{ background: i < step || (i === step && allDone) ? 'var(--primary)' : i === step ? '#FFB380' : '#E5E5E5' }} />
            ))}
          </div>
        </div>

        <div className="px-6 py-5" style={{ minHeight: 320 }}>
          {!allDone ? (
            <>
              <p className="text-sm mb-4" style={{ color: 'var(--text-light)' }}>第 {step + 1}/{questions.length} 题</p>
              <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--text)' }}>{questions[step].title}</h4>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {questions[step].options.map((opt) => (
                  <button key={opt.value}
                    onClick={() => handleSelect(opt.value)}
                    className="w-full py-3.5 px-4 text-left text-sm rounded-xl border-2 border-gray-100 hover:border-orange-400 hover:bg-orange-50 active:bg-orange-100 transition-all"
                    style={{ color: 'var(--text)' }}>{opt.label}</button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center">
              <p className="text-4xl mb-3">📋</p>
              <h4 className="text-lg font-bold mb-4" style={{ color: 'var(--text)' }}>确认选择</h4>
              <div className="space-y-1.5 mb-5">
                {questions.map((q) => (
                  <div key={q.key} className="flex justify-between items-center py-2.5 px-3 rounded-xl" style={{ background: 'var(--bg)' }}>
                    <span className="text-xs" style={{ color: 'var(--text-light)' }}>{q.title}</span>
                    <span className="text-xs font-semibold" style={{ color: 'var(--text)' }}>{answerLabels[answers[q.key]] || answers[q.key]}</span>
                  </div>
                ))}
              </div>
              <button onClick={handleConfirm}
                className="w-full py-4 rounded-3xl text-white font-bold text-lg active:scale-[0.97]"
                style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6B35)' }}>✅ 确认，帮我选！</button>
              <button onClick={() => { setStep(0); setAnswers({}) }} className="mt-3 text-xs underline" style={{ color: 'var(--text-light)' }}>重新选择</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
