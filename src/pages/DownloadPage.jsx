import { useState, useEffect } from 'react'

export default function DownloadPage({ onBack }) {
  const [isIOS, setIsIOS] = useState(false)

  useEffect(() => {
    const ua = navigator.userAgent || ''
    setIsIOS(/iPhone|iPad|iPod/i.test(ua))
  }, [])

  const handleDownload = () => {
    // 触发 APK 下载
    window.location.href = '/app-release.apk'
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* 顶部导航 */}
      <header className="px-5 pt-10 pb-4 flex items-center gap-3" style={{ background: 'var(--bg)' }}>
        <button
          onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-sm text-lg active:scale-90 transition-all"
          style={{ border: '1px solid #eee' }}
        >
          ←
        </button>
        <h1 className="text-lg font-bold" style={{ color: 'var(--text)' }}>下载 App</h1>
      </header>

      {/* 主内容 */}
      <div className="flex-1 flex flex-col items-center px-6 pt-6 pb-8 text-center">
        {/* Logo */}
        <div className="text-6xl mb-3">🍔</div>
        <h2 className="text-2xl font-extrabold mb-1" style={{ color: 'var(--primary)' }}>纠结食堂</h2>
        <p className="text-sm mb-6" style={{ color: 'var(--text-light)' }}>食物决策器 · 专治选择困难</p>

        {/* 手机样机展示 */}
        <div className="mb-8">
          <div className="relative mx-auto rounded-[2rem] border-4 border-gray-800 bg-white overflow-hidden shadow-2xl" style={{ width: '180px', height: '360px' }}>
            {/* 顶部刘海 */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-gray-800 rounded-b-xl z-10" />
            {/* 屏幕内容 */}
            <div className="h-full flex flex-col items-center justify-center px-3 pt-8 pb-4">
              <span className="text-4xl">🍔</span>
              <p className="text-xs font-bold mt-2" style={{ color: '#FF8C42' }}>纠结食堂</p>
              <div className="mt-2 w-full rounded-lg py-2 px-3 text-center text-xs text-white font-medium" style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6B35)' }}>
                ✨ 帮帮我！
              </div>
              <div className="flex gap-1.5 mt-2">
                {['🥗','🍔','🍳'].map(e => (
                  <span key={e} className="text-xs px-2 py-1 rounded-lg bg-gray-100">{e}</span>
                ))}
              </div>
              <div className="mt-2 w-full space-y-1.5">
                {[1,2,3].map(i => (
                  <div key={i} className="flex items-center gap-2 rounded-lg bg-gray-50 p-1.5">
                    <span className="text-lg">🍜</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 下载按钮 */}
        {isIOS ? (
          <div className="w-full max-w-sm rounded-2xl p-5 text-center" style={{ background: 'var(--card)', border: '2px solid #FFE0B2' }}>
            <span className="text-4xl block mb-2">🍎</span>
            <p className="font-bold text-lg mb-1" style={{ color: 'var(--text)' }}>iOS 版本开发中</p>
            <p className="text-sm" style={{ color: 'var(--text-light)' }}>
              请先使用网页版 🍔<br />
              Safari 菜单 → 添加到主屏幕<br />
              同样获得 App 体验！
            </p>
          </div>
        ) : (
          <button
            onClick={handleDownload}
            className="w-full max-w-sm py-4 rounded-3xl text-white font-bold text-lg active:scale-[0.97] transition-all shadow-xl animate-[pulse_2s_ease-in-out_infinite]"
            style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6B35)', boxShadow: '0 8px 30px rgba(255,140,66,0.3)' }}
          >
            📲 下载 Android 版
          </button>
        )}

        {/* 版本信息 */}
        <p className="text-xs mt-3" style={{ color: 'var(--text-light)' }}>
          v1.0.0 · 文件大小 ~8MB · 支持 Android 7.0+
        </p>

        {/* 功能介绍 */}
        <div className="flex gap-6 mt-8">
          {[
            { icon: '✨', text: '智能决策' },
            { icon: '🍜', text: '300+美食' },
            { icon: '🎲', text: '摇一摇' },
          ].map((f) => (
            <div key={f.text} className="text-center">
              <div className="text-2xl mb-1">{f.icon}</div>
              <p className="text-xs" style={{ color: 'var(--text-light)' }}>{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 底部 */}
      <p className="text-center text-[10px] pb-6" style={{ color: 'var(--text-light)' }}>
        纠结食堂 · 专治选择困难 · 扫码下载或点击上方按钮
      </p>
    </div>
  )
}
