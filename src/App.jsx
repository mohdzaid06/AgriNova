import { useEffect, useState, useRef, useCallback, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import LanguageToggle from './components/LanguageToggle.jsx'
import InputForm from './components/InputForm.jsx'
import BackgroundLayer from './components/BackgroundLayer.jsx'
// import React, { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";

const Dashboard = lazy(() => import('./components/Dashboard.jsx'))
const LandLayout = lazy(() => import('./components/LandLayout.jsx'))
const InteractiveMap = lazy(() => import('./components/InteractiveMap.jsx'))
const EconomicAssessment = lazy(() => import('./components/EconomicAssessment.jsx'))
const VoiceGuide = lazy(() => import('./components/VoiceGuide.jsx'))
const ChatAssistant = lazy(() => import('./components/ChatAssistant.jsx'))
const FarmerLearningHub = lazy(() => import('./components/FarmerLearningHub.jsx'))
const SatelliteMap = lazy(() => import('./components/SatelliteMap.jsx'))
const BackgroundQuotes = lazy(() => import('./components/BackgroundQuotes.jsx'))
const Community = lazy(() => import('./components/Community.jsx'))
const PestScanner = lazy(() => import('./components/PestScanner.jsx'))
const ImageUploadDetector = lazy(() => import('./components/ImageUploadDetector.jsx'))
const MarketPriceSidebar = lazy(() => import('./components/MarketPriceSidebar.jsx'))
const WeatherPanel = lazy(() => import('./components/WeatherPanel.jsx'))

import { t, setLang } from './i18n.js'
import useStore from './store.js'

const supportedLangs = new Set(['en','hi','kn','ta','te'])

function LazyReveal({ children, minHeight = 320, rootMargin = '200px' }) {
  const containerRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (visible) return
    if (!containerRef.current) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      })
    }, { rootMargin })

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [visible, rootMargin])

  return (
    <div ref={containerRef}>
      {visible ? (
        children
      ) : (
        <div
          style={{ minHeight }}
          className="w-full rounded-2xl border border-emerald-100/70 bg-white/50 shadow-inner animate-pulse"
        />
      )}
    </div>
  )
}


export default function App() {
  const navigate = useNavigate()
  const { inputs, recommendations, layout, economic, history, setRecommendations, setLayout, setEconomic, setUiLang, addHistory } = useStore()
  const [lang, setLangState] = useState(()=>{
    if (typeof window !== 'undefined'){
      const saved = window.localStorage?.getItem('appLang')
      if (saved && supportedLangs.has(saved)) return saved
      const browser = window.navigator?.language?.slice(0,2)
      if (browser && supportedLangs.has(browser)) return browser
    }
    return 'en'
  })

  const [communityOpen, setCommunityOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [profileDetailsVisible, setProfileDetailsVisible] = useState(false)
  const [user, setUser] = useState(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [selectedHistory, setSelectedHistory] = useState(null)
  const [featureOpen, setFeatureOpen] = useState(false)
  const [marketOpen, setMarketOpen] = useState(false)
  const [weatherOpen, setWeatherOpen] = useState(false)
  const featureMenuRef = useRef(null)

  const handleUpdate = useCallback(({ recommendations, layout, economic }) => {
    setRecommendations(recommendations)
    setLayout(layout)
    setEconomic(economic)
    try{
      const trees = recommendations?.trees?.length || 0
      const crops = recommendations?.crops?.length || 0
      addHistory({ type: 'plan', label: `Plan updated (trees: ${trees}, crops: ${crops})`, ts: Date.now() })
    }catch{}
  }, [setRecommendations, setLayout, setEconomic, addHistory])

  const scrollToElement = useCallback((targetId) => {
    if (typeof document === 'undefined') return
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handlePdfDownload = useCallback(async () => {
    try {
      const mod = await import('./utils/pdf.js')
      await mod.generateMainPDF({ inputs, recommendations, economic, layout })
    } catch (err) {
      console.error('PDF generation failed', err)
    }
  }, [history, recommendations, economic])

  const handleFeatureSelect = useCallback(async (action) => {
    setFeatureOpen(false)
    if (action === 'market') {
      setMarketOpen(true)
      return
    }
    if (action === 'weather') {
      setWeatherOpen(true)
      return
    }
    if (action === 'scanner') {
      scrollToElement('live-scanner-card')
    } else if (action === 'upload') {
      scrollToElement('pest-upload-card')
    } else if (action === 'history') {
      setHistoryOpen(true)
    } else if (action === 'pdf') {
      await handlePdfDownload()
    }
  }, [scrollToElement, handlePdfDownload])

  useEffect(() => {
    function handlePointerDown(e){
      if (!featureMenuRef.current) return
      if (!featureMenuRef.current.contains(e.target)) {
        setFeatureOpen(false)
      }
    }
    function handleKeyDown(e){
      if (e.key === 'Escape') setFeatureOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    setLang(lang)
    setUiLang(lang)
    if (typeof document !== 'undefined'){
      document.documentElement.lang = lang
    }
    if (typeof window !== 'undefined'){
      window.localStorage?.setItem('appLang', lang)
    }
  }, [lang])

  useEffect(()=>{
    try{
      const raw = localStorage.getItem('auth_user')
      const u = raw ? JSON.parse(raw) : null
      setUser(u)
      if (!u?.loggedIn){
        navigate('/', { replace: true })
      }
    }catch{}
  }, [navigate])

  useEffect(()=>{
    if (!profileOpen){
      setProfileDetailsVisible(false)
    }
  }, [profileOpen])


  return (
    <div className="relative">
      <BackgroundLayer />
      <div className="absolute inset-x-0 top-0 h-32 pointer-events-none overflow-hidden">
        <div className="absolute left-0 top-6 h-16 w-40 bg-white/60 rounded-full blur animate-cloud"></div>
        <div className="absolute left-1/3 top-3 h-12 w-32 bg-white/60 rounded-full blur animate-cloud" style={{animationDelay: '5s'}}></div>
        <div className="absolute left-2/3 top-8 h-20 w-52 bg-white/60 rounded-full blur animate-cloud" style={{animationDelay: '10s'}}></div>
      </div>

      {/* History Sidebar */}
      <div className={`fixed inset-0 z-40 ${historyOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!historyOpen}>
        <div onClick={()=>setHistoryOpen(false)} className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${historyOpen ? 'opacity-100' : 'opacity-0'}`}></div>
        <aside className={`absolute right-0 top-0 h-full w-full max-w-md bg-gradient-to-br from-emerald-50 via-white to-sky-50 border-l border-emerald-200 shadow-2xl transform transition-transform duration-300 ${historyOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between p-3 border-b border-emerald-200/70 bg-white/70 backdrop-blur">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-500 text-white">🕒</span>
                <div>
                  <div className="font-semibold text-emerald-900">History</div>
                  <div className="text-xs text-emerald-900/70">Recent scans, uploads and plans</div>
                </div>
              </div>
              <button onClick={()=>setHistoryOpen(false)} className="rounded-full border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-700 px-2 py-1 text-sm transition">✕</button>
            </div>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_1.2fr] min-h-0">
              <div className="p-3 overflow-auto border-r border-emerald-100/60">
                <div className="space-y-2">
                  {history?.length ? history.map(item => (
                    <button key={item.id} onClick={()=>setSelectedHistory(item)} className={`w-full text-left rounded-xl border ${selectedHistory?.id===item.id?'border-emerald-400':'border-emerald-200'} bg-white hover:bg-emerald-50/60 p-2 transition flex items-center gap-2`}>
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt="thumb" className="h-10 w-10 object-cover rounded" />
                      ) : (
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-emerald-100 text-emerald-700">{item.type==='scan'?'📹':'📄'}</span>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-emerald-900 truncate">{item.label || item.type}</div>
                        <div className="text-[11px] text-emerald-800/70">{new Date(item.ts).toLocaleString()}</div>
                      </div>
                      {typeof item.score==='number' && (
                        <span className={`ml-auto text-[10px] rounded px-1.5 py-0.5 ${item.label==='Pest Detected'?'bg-rose-100 text-rose-700':'bg-emerald-100 text-emerald-700'}`}>{Math.round(item.score*100)}%</span>
                      )}
                    </button>
                  )) : (
                    <div className="text-sm text-emerald-900/70">No history yet.</div>
                  )}
                </div>
              </div>
              <div className="p-3 overflow-auto">
                {selectedHistory ? (
                  <div className="space-y-3">
                    <div className="text-lg font-semibold text-emerald-900">{selectedHistory.label || selectedHistory.type}</div>
                    <div className="text-xs text-emerald-800/70">{new Date(selectedHistory.ts).toLocaleString()}</div>
                    {selectedHistory.imageUrl && (
                      <img src={selectedHistory.imageUrl} alt="detail" className="max-h-64 rounded-xl border border-emerald-200" />
                    )}
                    {typeof selectedHistory.score==='number' && (
                      <div className={`inline-flex items-center gap-2 rounded-xl px-3 py-1 text-sm ${selectedHistory.label==='Pest Detected'?'bg-rose-100 text-rose-700':'bg-emerald-100 text-emerald-700'}`}>
                        <span>{selectedHistory.label}</span>
                        <span className="text-[10px]">{Math.round(selectedHistory.score*100)}%</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-sm text-emerald-900/70">Select an item to view details.</div>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>

      <header className="sticky top-0 z-20">
        <div className="relative border-b border-emerald-500/30 shadow-xl shadow-emerald-900/50 overflow-visible">
          <div className="absolute inset-0 bg-[#03110c]/95 backdrop-blur-xl" />
          <div className="absolute inset-x-[-15%] top-[-40%] h-[140%] bg-[radial-gradient(circle,#0ea5e9a8,transparent_60%)] opacity-70" />
          <div className="absolute inset-0 animate-aurora bg-[length:260%_260%] bg-[linear-gradient(120deg,rgba(59,130,246,0.24),rgba(22,163,74,0.18),rgba(236,72,153,0.18),rgba(56,189,248,0.2))] mix-blend-screen opacity-80" />
          <div className="relative max-w-6xl mx-auto px-4 py-3 sm:py-2 flex flex-col sm:flex-row items-center gap-3 sm:gap-5 justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12">
                <span className="absolute inset-0 rounded-full border border-emerald-200/40" />
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 via-lime-300 to-sky-400 opacity-60 animate-[spin_10s_linear_infinite]" />
                <span className="absolute inset-1 rounded-full bg-[#052515] blur-md opacity-85" />
                <span className="absolute inset-0 flex items-center justify-center animate-[spin_6s_linear_infinite]">
                  <span className="h-2.5 w-2.5 translate-x-6 rounded-full bg-lime-300 shadow-[0_0_12px_rgba(190,255,200,0.9)]" />
                </span>
                <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#0f3c29] via-[#0f5133] to-[#1d7a49] text-lime-200 font-semibold tracking-wider shadow-lg shadow-emerald-900/60 animate-floaty">
                  <span className="absolute inset-0 rounded-full border border-lime-200/40" />
                  <span className="absolute inset-2 rounded-full bg-gradient-to-br from-emerald-500/30 to-transparent blur" />
                  <span className="relative text-base tracking-[0.2em]">AN</span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black tracking-tight drop-shadow bg-gradient-to-r from-lime-200 via-emerald-100 to-sky-200 bg-clip-text text-transparent leading-none">AgriNova</span>
                <span className="text-[11px] uppercase tracking-[0.35em] text-emerald-100/90">Intelligent farm companion</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Suspense fallback={<div className="h-8 w-28 rounded-full bg-white/20 animate-pulse" /> }>
                <div className="relative group">
                  <div className="absolute -inset-1 rounded-full bg-white/30 opacity-0 group-hover:opacity-100 blur transition"></div>
                  <div className="relative rounded-full bg-white/15 px-3 py-1 border border-white/30 shadow-md transition transform group-hover:-translate-y-0.5 group-hover:scale-[1.03]">
                    <VoiceGuide />
                  </div>
                </div>
              </Suspense>
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-white/30 opacity-0 group-hover:opacity-100 blur transition"></div>
                <button onClick={()=>setAssistantOpen(true)}
                  className="relative rounded-full bg-white/15 px-3 py-1 border border-white/30 shadow-md transition transform group-hover:-translate-y-0.5 group-hover:scale-[1.03] flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-400 text-white shadow">🤖</span>
                  <span className="font-medium">{t('assistantName') || 'Assistant'}</span>
                </button>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-white/30 opacity-0 group-hover:opacity-100 blur transition"></div>
                <button onClick={()=>setCommunityOpen(true)}
                  className="relative rounded-full bg-white/15 px-3 py-1 border border-white/30 shadow-md transition transform group-hover:-translate-y-0.5 group-hover:scale-[1.03] flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-400 text-white shadow">👨‍🌾</span>
                  <span className="font-medium">{t('community') || 'Community'}</span>
                </button>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-white/30 opacity-0 group-hover:opacity-100 blur transition"></div>
                <button onClick={()=>navigate('/')}
                  className="relative rounded-full bg-white/15 px-3 py-1 border border-white/30 shadow-md transition transform group-hover:-translate-y-0.5 group-hover:scale-[1.03] flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-400 text-white shadow">🏠</span>
                  <span className="font-medium">Home</span>
                </button>
              </div>
              <div className="relative" ref={featureMenuRef}>
                <button onClick={()=>setFeatureOpen(v=>!v)} aria-haspopup="true" aria-expanded={featureOpen}
                  className="relative flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 border border-white/30 shadow-md transition hover:bg-white/20">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-400 text-white shadow">⚡</span>
                  <span className="font-medium hidden sm:inline">Features</span>
                  <svg className={`h-3 w-3 transition ${featureOpen ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 4.5L6 8.5L10 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className={`absolute right-0 mt-2 w-56 rounded-2xl border border-emerald-200/60 bg-white/95 text-emerald-900 shadow-2xl backdrop-blur transition-all duration-200 ${featureOpen ? 'pointer-events-auto opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-1'}`}>
                  <div className="px-4 pt-3 pb-2 text-[10px] uppercase tracking-[0.2em] text-emerald-500">Quick access</div>
                  <div className="px-2 pb-2 space-y-1">
                    <button onClick={()=>handleFeatureSelect('market')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium hover:bg-emerald-50 transition">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">🌾</span>
                      <div>
                        <div>Crop Market Prices</div>
                        <div className="text-[11px] text-emerald-600/70">Live prices & trends</div>
                      </div>
                    </button>
                    <button onClick={()=>handleFeatureSelect('weather')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium hover:bg-emerald-50 transition">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100 text-cyan-700">🌦️</span>
                      <div>
                        <div>7-Day Weather Forecast</div>
                        <div className="text-[11px] text-emerald-600/70">City-based outlook</div>
                      </div>
                    </button>
                    <button onClick={()=>handleFeatureSelect('history')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium hover:bg-emerald-50 transition">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-700">🕒</span>
                      <div>
                        <div>History</div>
                        <div className="text-[11px] text-emerald-600/70">View recent actions</div>
                      </div>
                    </button>
                    <button onClick={()=>handleFeatureSelect('pdf')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium hover:bg-emerald-50 transition">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-700">📄</span>
                      <div>
                        <div>Download PDF</div>
                        <div className="text-[11px] text-emerald-600/70">Export plans & data</div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-white/30 opacity-0 group-hover:opacity-100 blur transition"></div>
                <div className="relative rounded-full bg-white/15 px-3 py-1 border border-white/30 shadow-md transition transform group-hover:-translate-y-0.5 group-hover:scale-[1.03]">
                  <LanguageToggle value={lang} onChange={setLangState} />
                </div>
              </div>

              <div className="relative">
                <button onClick={()=>setProfileOpen(v=>!v)} className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 border border-white/30 shadow-md transition hover:bg-white/20">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-400 text-white shadow ring-2 ring-white/40">👤</span>
                  <span className="font-medium tracking-wide">{user?.name || 'Guest'}</span>
                </button>
                <div className={`absolute right-0 mt-2 min-w-[12rem] rounded-xl border border-emerald-200 bg-white/95 text-emerald-900 shadow-lg transition ${profileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                  <button onClick={()=>setProfileDetailsVisible(v=>!v)} className="flex w-full items-center justify-between px-3 py-2 text-left hover:bg-emerald-50 rounded-t-xl">
                    <span>View Profile</span>
                    <span className="text-xs text-emerald-500">{profileDetailsVisible ? 'Hide' : 'Show'}</span>
                  </button>
                  {profileDetailsVisible && (
                    <div className="px-3 py-3 border-t border-emerald-100 text-sm text-emerald-800 bg-emerald-50/40">
                      <div className="font-semibold">{user?.name || 'Guest'}</div>
                      <div className="text-xs text-emerald-700/80 mt-1">{user?.email || 'No email provided'}</div>
                    </div>
                  )}
                  <button onClick={()=>{ try{ localStorage.removeItem('auth_user') }catch{}; setUser(null); setProfileOpen(false); navigate('/', { replace: true }) }} className={`block w-full text-left px-3 py-2 hover:bg-emerald-50 rounded-b-xl ${profileDetailsVisible ? '' : 'border-t border-emerald-100'}`}>Logout</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main key={lang} className="max-w-6xl mx-auto px-4 py-4 space-y-4">
        <section>
          <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-white/80 backdrop-blur p-5 shadow-lg">
            <div className="absolute -top-8 -left-8 h-24 w-24 rounded-full bg-emerald-200/40 blur-2xl"></div>
            <div className="relative flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-emerald-900 tracking-tight drop-shadow-sm">{t('learningHubTitle')}</h2>
              </div>
              <div className="flex-1" />
            </div>
            <Suspense fallback={<div className="h-32 animate-pulse rounded-xl bg-emerald-50/60" /> }>
              <FarmerLearningHub />
            </Suspense>
          </div>
        </section>
        <section>
          <InputForm lang={lang} onUpdate={handleUpdate} />
        </section>
        <section>
          <div className="grid gap-4 lg:grid-cols-2 items-start">
            <div className="lg:col-span-2">
              <LazyReveal>
                <Suspense fallback={<div className="h-60 animate-pulse rounded-2xl bg-emerald-50/60" /> }>
                  <Dashboard lang={lang} />
                </Suspense>
              </LazyReveal>
            </div>
            <div className="lg:col-span-2">
              <LazyReveal>
                <Suspense fallback={<div className="h-60 animate-pulse rounded-2xl bg-emerald-50/60" /> }>
                  <LandLayout lang={lang} />
                </Suspense>
              </LazyReveal>
            </div>
            <div className="lg:col-span-2">
              <LazyReveal>
                <Suspense fallback={<div className="h-60 animate-pulse rounded-2xl bg-emerald-50/60" /> }>
                  <SatelliteMap lang={lang} />
                </Suspense>
              </LazyReveal>
            </div>
            <div className="lg:col-span-2">
              <LazyReveal>
                <Suspense fallback={<div className="h-60 animate-pulse rounded-2xl bg-emerald-50/60" /> }>
                  <InteractiveMap lang={lang} />
                </Suspense>
              </LazyReveal>
            </div>
            <div className="lg:col-span-2">
              <LazyReveal>
                <Suspense fallback={<div className="h-60 animate-pulse rounded-2xl bg-emerald-50/60" /> }>
                  <EconomicAssessment lang={lang} />
                </Suspense>
              </LazyReveal>
            </div>
            <div className="lg:col-span-1">
              <LazyReveal>
                <Suspense fallback={<div className="h-60 animate-pulse rounded-2xl bg-emerald-50/60" /> }>
                  <PestScanner />
                </Suspense>
              </LazyReveal>
            </div>
            <div className="lg:col-span-1">
              <LazyReveal>
                <Suspense fallback={<div className="h-60 animate-pulse rounded-2xl bg-emerald-50/60" /> }>
                  <ImageUploadDetector />
                </Suspense>
              </LazyReveal>
            </div>
          </div>
        </section>
      </main>

      {/* Crop Market Prices Sidebar */}
      <Suspense fallback={null}>
        <MarketPriceSidebar open={marketOpen} onClose={()=>setMarketOpen(false)} />
      </Suspense>

      {/* Weather Forecast Sidebar */}
      <AnimatePresence>
        {weatherOpen && (
          <div className="fixed inset-0 z-40" aria-hidden={!weatherOpen}>
            <motion.div
              className="absolute inset-0 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={()=>setWeatherOpen(false)}
            />
            <motion.aside
              className="absolute right-0 top-0 h-full w-full max-w-md"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            >
              <div className="h-full flex flex-col relative overflow-hidden">
                <div className="absolute inset-0 bg-[#041018]/95" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.2),transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.18),transparent_65%)]" />
                <div className="relative border-l border-cyan-300/20 bg-white/10 backdrop-blur-2xl shadow-[0_0_60px_-20px_rgba(56,189,248,0.6)] h-full">
                  <Suspense fallback={<div className="h-full w-full animate-pulse rounded-2xl bg-white/10" /> }>
                    <WeatherPanel onClose={()=>setWeatherOpen(false)} />
                  </Suspense>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Chat Assistant Sidebar */}
      <div className={`fixed inset-0 z-40 ${assistantOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!assistantOpen}>
        <div onClick={()=>setAssistantOpen(false)} className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${assistantOpen ? 'opacity-100' : 'opacity-0'}`}></div>
        <aside className={`absolute right-0 top-0 h-full w-full max-w-md bg-gradient-to-br from-emerald-50 via-white to-amber-50 border-l border-emerald-200 shadow-2xl transform transition-transform duration-300 ${assistantOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="h-full flex flex-col">
            <div className="p-3 border-b border-emerald-200 bg-white/70 backdrop-blur flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">🤖</span>
                <div>
                  <div className="font-semibold text-emerald-900">{t('assistantName')}</div>
                  <div className="text-xs text-emerald-900/70">{t('assistantTagline') || 'Ask questions, get tips instantly'}</div>
                </div>
              </div>
              <button onClick={()=>setAssistantOpen(false)} className="rounded-full border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-700 px-2 py-1 text-sm transition">✕</button>
            </div>
            <div className="p-3 overflow-auto flex-1 animate-slideIn">
              <Suspense fallback={<div className="h-full w-full animate-pulse rounded-2xl bg-white/60" /> }>
                <ChatAssistant mode="sidebar" open={assistantOpen} onClose={()=>setAssistantOpen(false)} />
              </Suspense>
            </div>
          </div>
        </aside>
      </div>

      {/* Community Sidebar */}
      <div className={`fixed inset-0 z-30 ${communityOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!communityOpen}>
        {/* Overlay */}
        <div onClick={()=>setCommunityOpen(false)} className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${communityOpen ? 'opacity-100' : 'opacity-0'}`}></div>
        {/* Panel */}
        <aside className={`absolute right-0 top-0 h-full w-full max-w-md bg-gradient-to-br from-emerald-50 via-white to-amber-50 border-l border-emerald-200 shadow-2xl transform transition-transform duration-300 ${communityOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="h-full flex flex-col">
            <div className="p-3 border-b border-emerald-200 bg-white/70 backdrop-blur flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">👨‍🌾</span>
                <div>
                  <div className="font-semibold text-emerald-900">{t('community') || 'Community'}</div>
                  <div className="text-xs text-emerald-900/70">{t('communityTagline') || 'Connect & share with farmers'}</div>
                </div>
              </div>
              <button onClick={()=>setCommunityOpen(false)} className="rounded-full border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-700 px-2 py-1 text-sm transition">✕</button>
            </div>
            <div className="p-3 overflow-auto flex-1 animate-slideIn">
              <Suspense fallback={<div className="h-full w-full animate-pulse rounded-2xl bg-white/60" /> }>
                <Community />
              </Suspense>
            </div>
          </div>
        </aside>
      </div>

      <footer className="relative z-10 max-w-6xl mx-auto px-4 pb-8 text-center text-sm text-emerald-900/80">
        {t('footer')}
      </footer>
      <Suspense fallback={null}>
        <BackgroundQuotes lang={lang} />
      </Suspense>
    </div>
  )
}
