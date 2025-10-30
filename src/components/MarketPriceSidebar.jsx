import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { t } from '../i18n.js'

function deriveTrend(entry){
  const trend = (entry.Trend || entry.trend || '').toLowerCase()
  if (trend === 'rising' || trend === 'falling' || trend === 'stable') return trend
  const min = Number(entry.MinPrice ?? entry.minPrice)
  const max = Number(entry.MaxPrice ?? entry.maxPrice)
  const modal = Number(entry.ModalPrice ?? entry.price ?? entry.modalPrice)
  if (!Number.isFinite(min) || !Number.isFinite(max) || !Number.isFinite(modal)) return 'stable'
  const midpoint = (min + max) / 2
  if (modal > midpoint * 1.05) return 'rising'
  if (modal < midpoint * 0.95) return 'falling'
  return 'stable'
}

function normalizeMarketEntry(entry, idx){
  if (!entry) return null
  const normalizedKeys = Object.entries(entry).reduce((acc, [key, value]) => {
    acc[key.toLowerCase()] = value
    return acc
  }, {})
  const crop = normalizedKeys.commodity || normalizedKeys.crop || normalizedKeys.name || 'Unknown crop'
  const state = normalizedKeys.state || 'Unknown state'
  const market = normalizedKeys.market || 'Unknown market'
  const price = normalizedKeys.modalprice ?? normalizedKeys.price ?? normalizedKeys.maxprice ?? normalizedKeys.minprice ?? 0
  const updated = normalizedKeys.date || normalizedKeys.updated || normalizedKeys.lastupdated || 'N/A'
  const variety = normalizedKeys.variety || 'General'
  const grade = normalizedKeys.grade || 'FAQ'
  const trend = deriveTrend({
    MinPrice: normalizedKeys.minprice,
    MaxPrice: normalizedKeys.maxprice,
    ModalPrice: normalizedKeys.modalprice,
    Trend: normalizedKeys.trend
  })
  const prices7d = Array.isArray(normalizedKeys.prices7d) ? normalizedKeys.prices7d : Array.from({length:7}, (_,i)=>{
    const base = Number(price)||0
    const delta = trend==='rising'? i*20 : trend==='falling' ? -i*20 : 0
    return Math.max(base+delta,0)
  })
  return { id: `${crop}-${market}-${idx}`, crop, state, market, price, updated, variety, grade, trend, prices7d }
}

function Sparkline({ data = [], height = 200 }){
  const width = 560
  const pad = 16
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = Math.max(max - min, 1)
  const step = (width - pad * 2) / Math.max(data.length - 1, 1)
  const points = data.map((v, i) => {
    const x = pad + i * step
    const y = pad + (height - pad * 2) * (1 - (v - min) / range)
    return `${x},${y}`
  }).join(' ')
  const pathD = data.map((v, i) => {
    const x = pad + i * step
    const y = pad + (height - pad * 2) * (1 - (v - min) / range)
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
  }).join(' ')
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[200px]">
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width={width} height={height} fill="url(#bg)" fillOpacity="0" />
      <polyline points={points} fill="none" stroke="url(#spark)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {/* area fill */}
      <path d={`${pathD} L ${pad + (data.length - 1) * step} ${height - pad} L ${pad} ${height - pad} Z`} fill="url(#area)" />
      {/* axes */}
      <line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} stroke="#d1fae5" strokeDasharray="3 3" />
      <line x1={pad} y1={pad} x2={pad} y2={height - pad} stroke="#d1fae5" strokeDasharray="3 3" />
    </svg>
  )
}

export default function MarketPriceSidebar({ open, onClose }){
  const [allData, setAllData] = useState([])
  const [search, setSearch] = useState('')
  const [stateFilter, setStateFilter] = useState('')
  const [insight, setInsight] = useState('')
  const [loadingInsight, setLoadingInsight] = useState(false)

  useEffect(()=>{
    let active = true
    import('../data/marketPrices.json')
      .then(mod => {
        if (!active) return
        const raw = mod?.default || mod
        const normalized = Array.isArray(raw)
          ? raw.map((entry, idx) => normalizeMarketEntry(entry, idx)).filter(Boolean)
          : []
        console.debug('market data normalized', normalized)
        setAllData(normalized)
      })
      .catch(()=> setAllData([]))
    return ()=>{ active = false }
  }, [])

  const states = useMemo(()=> Array.from(new Set((allData||[]).map(x=>x.state))).sort(), [allData])

  const filtered = useMemo(()=>{
    return (allData||[]).filter(x=>{
      const matchesText = !search || (x.crop||'').toLowerCase().includes(search.toLowerCase())
      const matchesState = !stateFilter || x.state === stateFilter
      return matchesText && matchesState
    })
  }, [allData, search, stateFilter])

  const latest = filtered[0]

  useEffect(()=>{
    console.debug('market filtered', filtered)
  }, [filtered])

  async function generateInsight(){
    try{
      setLoadingInsight(true)
      setInsight('')
      const apiKey = (window.OPENAI_API_KEY || localStorage.getItem('openai_api_key') || '').trim()
      if (!apiKey){ setInsight('Add your OpenAI API key in localStorage as "openai_api_key" to enable AI insights.'); return }
      const name = latest?.crop || 'the crop'
      const points = latest?.prices7d || []
      const spark = points.map((v,i)=>`D${i+1}:${v}`).join(', ')
      const body = { model: 'gpt-4o-mini', messages: [
        { role: 'system', content: 'You are an agriculture market analyst. Be concise and farmer-friendly.' },
        { role: 'user', content: `Give a brief insight (2 sentences) about 7-day price trend for ${name}. Points: ${spark}. Use simple language.` }
      ], temperature: 0.7 }
      const res = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` }, body: JSON.stringify(body) })
      const json = await res.json()
      const txt = json?.choices?.[0]?.message?.content?.trim() || 'No insight available.'
      setInsight(txt)
    }catch{ setInsight('Could not fetch AI insight. Check API key and network.') } finally { setLoadingInsight(false) }
  }

  const TrendIcon = ({ trend }) => {
    const color = trend === 'rising' ? 'text-emerald-600' : trend === 'falling' ? 'text-rose-600' : 'text-slate-500'
    const arrow = trend === 'rising' ? '↑' : trend === 'falling' ? '↓' : '→'
    return <span className={`font-semibold ${color}`}>{arrow}</span>
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40 pointer-events-auto">
          <motion.div onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 bg-black/40" />
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} className="absolute right-0 top-0 h-full w-full max-w-2xl overflow-hidden border-l border-emerald-300/50 bg-white/50 backdrop-blur-xl shadow-2xl">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/20 via-cyan-200/20 to-teal-200/20" />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/25 via-cyan-400/25 to-teal-400/25 [mask-image:radial-gradient(80%_60%_at_100%_0%,black,transparent)]" />
            </div>
            <div className="relative flex h-full flex-col">
              <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.6)]" />
              <div className="flex items-center justify-between border-b border-emerald-200/70 bg-white/70 backdrop-blur p-3">
                <div className="flex items-center gap-2 text-emerald-900">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">🌾</span>
                  <div className="font-semibold">Crop Market Prices</div>
                </div>
                <button onClick={onClose} className="rounded-full border border-emerald-200 bg-white/80 px-2 py-1 text-sm text-emerald-700 transition hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-white">×</button>
              </div>
              <div className="flex-1 overflow-auto p-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t('marketSearchPlaceholder') || 'Search crop…'} className="col-span-2 rounded-xl border border-emerald-200 bg-white/80 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                  <select value={stateFilter} onChange={e=>setStateFilter(e.target.value)} className="rounded-xl border border-emerald-200 bg-white/80 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400">
                    <option value="">{t('marketAllStates') || 'All States'}</option>
                    {states.map(s=> <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {filtered.map((row, idx)=> (
                    <motion.div key={row.id || `${row.crop}-${row.market}-${idx}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: Math.min(idx*0.03, 0.3) }} className="rounded-2xl border border-emerald-200 bg-white/80 p-3 shadow hover:shadow-emerald-200/60 transition">
                      <div className="flex items-center justify-between">
                        <div className="font-semibold text-emerald-900">{row.crop || '—'}</div>
                        <div className="text-sm text-emerald-800/70">{row.state || '—'}</div>
                      </div>
                      <div className="mt-1 text-[12px] text-emerald-800/70">{row.market || t('marketUnknownMarket') || 'Unknown market'}</div>
                      <div className="mt-1 text-[11px] text-emerald-800/60">{t('marketVariety') || 'Variety'}: {row.variety || '—'}</div>
                      <div className="text-[11px] text-emerald-800/60">{t('marketGrade') || 'Grade'}: {row.grade || '—'}</div>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="text-xl font-bold text-emerald-900">₹{Number(row.price || 0).toLocaleString('en-IN')}</div>
                        <TrendIcon trend={row.trend} />
                        <span className="text-[12px] text-emerald-800/70">{row.trend || t('marketTrendStable') || 'stable'}</span>
                      </div>
                      <div className="mt-1 text-[11px] text-emerald-800/60">{t('marketUpdated') || 'Updated'}: {row.updated || '—'}</div>
                    </motion.div>
                  ))}
                  {!filtered.length && (
                    <div className="col-span-full text-sm text-emerald-900/70">{t('marketNoResults') || 'No results found.'}</div>
                  )}
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-white/80 p-3 shadow">
                  <div className="mb-2 text-sm font-semibold text-emerald-900">{t('marketTrendTitle') || '7-day Price Trend'} {latest?.crop ? `— ${latest.crop}` : ''}</div>
                  {!latest?.prices7d?.length ? (
                    <div className="h-40 grid place-items-center text-sm text-emerald-900/70">{t('marketNoData') || 'No data'}</div>
                  ) : (
                    <Sparkline data={latest.prices7d} height={200} />
                  )}
                </div>

                <div className="rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 p-3 shadow relative">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="text-sm font-semibold text-emerald-900">{t('marketAiInsights') || 'AI Insights'}</div>
                    <button disabled={loadingInsight} onClick={generateInsight} className="rounded-full border border-emerald-300 bg-white/80 px-3 py-1 text-xs text-emerald-700 transition hover:shadow disabled:opacity-60">{loadingInsight ? (t('marketAiInsightsLoading') || 'Thinking…') : (t('marketAiInsightsCta') || 'Generate')}</button>
                  </div>
                  <div className="text-sm text-emerald-900/80 min-h-[2.5rem]">{insight || t('marketAiInsightsEmpty') || 'Get a quick AI summary of the current trend.'}</div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
