import { useMemo, useState } from 'react'
import useStore from '../store.js'
import { t } from '../i18n.js'
import { stateProfiles } from '../crop.js'

export default function EconomicAssessment(){
  const { economic, inputs } = useStore()
  const [showDetails, setShowDetails] = useState(false)
  const { cost=0, yield: y=0, incomeYearly=[] , roi=0} = economic
  const stateName = inputs?.state || ''
  const rainfall = inputs?.rainfall || ''
  const climate = inputs?.climate || ''
  const profile = stateProfiles.find(p => p.state === stateName)

  const chartValues = incomeYearly.length ? incomeYearly : [0, 0, 0, 0, 0]
  const maxValue = Math.max(...chartValues, cost, y, 1)
  const minValue = Math.min(...chartValues, 0)
  const range = Math.max(maxValue - minValue, 1)
  const padding = 12
  const points = chartValues.map((val, index)=>{
    const x = (index/(chartValues.length-1 || 1)) * 100
    const yPoint = 100 - (((val - minValue) / range) * (100 - padding*2) + padding)
    return `${x},${yPoint}`
  }).join(' ')

  const areaPath = `M0,100 L${points.replace(/ /g, ' L')} L100,100 Z`

  // Derived data for detailed view
  const bars = useMemo(()=>{
    const vals = (incomeYearly.length ? incomeYearly : [0,0,0,0,0]).map(v=>Math.round(v))
    const max = Math.max(1, ...vals.map(v=>Math.abs(v)))
    return { vals, max }
  }, [incomeYearly])

  const donut = useMemo(()=>{
    const total = Math.max(cost + y, 1)
    const costPct = Math.min(0.99, cost / total)
    const yieldPct = 1 - costPct
    const C = 62.832 // circumference r=10 => 2πr
    return { costPct, yieldPct, C }
  }, [cost, y])

  const details = useMemo(()=>{
    const vals = (incomeYearly && incomeYearly.length) ? incomeYearly : [0,0,0,0,0]
    let cum = 0
    let payback = null
    for (let i=0;i<vals.length;i++){
      cum += vals[i]
      if (payback === null && cum >= 0) payback = i
    }
    const avg = Math.round(vals.slice(1).reduce((a,b)=>a+b,0) / Math.max(vals.length-1,1))
    const net = Math.round(vals.reduce((a,b)=>a+b,0))
    return { paybackYear: payback, avgYearly: avg, netTotal: net }
  }, [incomeYearly])

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-white/65 shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/60 via-white/70 to-amber-50/60"></div>
      <div className="absolute -top-14 -right-12 h-32 w-32 rounded-full bg-emerald-200/40 blur-3xl"></div>
      <div className="absolute -bottom-16 -left-14 h-32 w-32 rounded-full bg-amber-200/35 blur-3xl"></div>
      <div className="relative p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-emerald-900 flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow">📈</span>
            {t('economics')}
          </h2>
          <div className="text-xs text-emerald-900/70">{t('fiveYearOutlook')}</div>
        </div>
        <div className="grid sm:grid-cols-4 gap-3 text-sm mb-4">
          <div className="rounded-xl border border-emerald-200/50 bg-white/55 shadow-sm backdrop-blur px-3 py-3">
            <div className="text-emerald-600 text-xs uppercase tracking-wide">{t('costLabel')}</div>
            <div className="text-xl font-bold text-emerald-900">₹{cost.toLocaleString()}</div>
          </div>
          <div className="rounded-xl border border-emerald-200/60 bg-white/80 shadow-sm p-3">
            <div className="text-emerald-600 text-xs uppercase tracking-wide">{t('yieldLabel')}</div>
            <div className="text-xl font-bold text-emerald-900">₹{y.toLocaleString()}</div>
          </div>
          <div className="rounded-xl border border-emerald-200/60 bg-white/80 shadow-sm p-3">
            <div className="text-emerald-600 text-xs uppercase tracking-wide">{t('roiLabel')}</div>
            <div className="text-xl font-bold text-emerald-900">{roi}%</div>
          </div>
          <div className="rounded-xl border border-emerald-200/60 bg-white/80 shadow-sm p-3">
            <div className="text-emerald-600 text-xs uppercase tracking-wide">{t('incomeTimeline')}</div>
            <div className="font-semibold text-emerald-900 text-xs leading-relaxed">
              {chartValues.map((v,i)=> `Y${i}: ₹${Math.round(v).toLocaleString()}`).join(' • ')}
            </div>
          </div>
        </div>
        <div className="bg-white/60 border border-emerald-200/60 rounded-xl p-4 shadow-inner backdrop-blur">
          <div className="flex items-center justify-between text-xs text-emerald-900/70 mb-2">
            <span>{t('incomeTipsTitle')}</span>
            <span>{t('fiveYearOutlook')}</span>
          </div>
          <svg viewBox="0 0 100 100" className="w-full h-40">
            <defs>
              <linearGradient id="incomeGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path d={areaPath} fill="url(#incomeGradient)" opacity="0.6" />
            <polyline points={points} fill="none" stroke="#047857" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
            {chartValues.map((val,i)=>{
              const x = (i/(chartValues.length-1 || 1)) * 100
              const yPoint = 100 - (((val - minValue) / range) * (100 - padding*2) + padding)
              return (
                <circle key={i} cx={x} cy={yPoint} r="1.8" fill="#047857" stroke="#ffffff" strokeWidth="0.6" />
              )
            })}
            {[0,25,50,75,100].map((yTick)=>{
              const valueLabel = Math.round(maxValue - (range * yTick/100))
              return (
                <g key={yTick}>
                  <line x1="0" x2="100" y1={yTick} y2={yTick} stroke="#04785720" strokeWidth="0.3" />
                  <text x="2" y={yTick - 1} fontSize="4" fill="#047857" opacity="0.7">₹{valueLabel.toLocaleString()}</text>
                </g>
              )
            })}
            {chartValues.map((_, i)=>{
              const x = (i/(chartValues.length-1 || 1)) * 100
              return (
                <text key={i} x={x} y="98" textAnchor="middle" fontSize="4" fill="#047857" opacity="0.7">Y{i}</text>
              )
            })}
          </svg>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm font-semibold text-emerald-900">{t('detailedView') || 'Detailed view'}</div>
          <button onClick={()=>setShowDetails(v=>!v)} className={`text-xs rounded-full px-3 py-1 border transition ${showDetails ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50'}`}>{showDetails ? (t('hide')||'Hide') : (t('show')||'Show')}</button>
        </div>

        {showDetails && (
          <div className="mt-3 grid gap-3 lg:grid-cols-3">
            <div className="rounded-xl border border-emerald-200/50 bg-white/55 shadow-sm backdrop-blur px-3 py-3">
              <div className="text-xs text-emerald-900/70 mb-2">{t('yearlyIncomeBars') || 'Yearly income (bars)'}</div>
              <div className="flex items-end gap-2 h-40">
                {bars.vals.map((v,i)=>{
                  const h = bars.max ? Math.round((Math.abs(v)/bars.max)*100) : 0
                  const pos = v >= 0
                  return (
                    <div key={i} className="flex flex-col items-end justify-end gap-1 w-full h-full">
                      <div className="text-[10px] text-emerald-900/80">₹{Math.round(v).toLocaleString()}</div>
                      <div className="relative w-6 sm:w-8 bg-emerald-100 rounded-t h-full">
                        <div className={`${pos? 'bg-emerald-500' : 'bg-amber-500'} w-full rounded-t transition-all duration-700 ease-out`} style={{height: `${h}%`}} title={`Y${i}: ₹${Math.round(v).toLocaleString()}`}></div>
                      </div>
                      <div className="text-[10px] text-emerald-900/70">Y{i}</div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200/50 bg-white/30 shadow-sm backdrop-blur px-3 py-3">
              <div className="text-xs text-emerald-900/70 mb-2">{t('costYieldBreakdown') || 'Cost vs Yield (donut)'}</div>
              <div className="flex items-center justify-center h-40">
                <svg viewBox="0 0 60 60" className="w-32 h-32">
                  <g transform="translate(30,30)">
                    <circle r="10" fill="#ecfdf5" />
                    <circle r="10" fill="transparent" stroke="#10b981" strokeWidth="6" strokeDasharray={`${(donut.yieldPct*donut.C).toFixed(2)} ${donut.C}`} strokeDashoffset="0" transform="rotate(-90)"/>
                    <circle r="10" fill="transparent" stroke="#f59e0b" strokeWidth="6" strokeDasharray={`${(donut.costPct*donut.C).toFixed(2)} ${donut.C}`} strokeDashoffset={`-${(donut.yieldPct*donut.C).toFixed(2)}`} transform="rotate(-90)"/>
                  </g>
                </svg>
              </div>
              <div className="flex items-center justify-center gap-3 text-[11px] text-emerald-900/80">
                <span className="inline-flex items-center gap-1"><span className="inline-block w-3 h-3 rounded bg-emerald-500"></span>{t('yieldLabel')}</span>
                <span className="inline-flex items-center gap-1"><span className="inline-block w-3 h-3 rounded bg-amber-500"></span>{t('costLabel')}</span>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200/60 bg-white/80 shadow-sm p-3">
              <div className="text-xs text-emerald-900/70 mb-2">{t('roiGauge') || 'ROI gauge'}</div>
              <div className="flex items-center justify-center h-40">
                {(()=>{
                  const angle = Math.max(0, Math.min(180, (roi/100)*180))
                  return (
                    <div className="relative w-40 h-24">
                      <svg viewBox="0 0 200 120" className="w-full h-full">
                        <defs>
                          <linearGradient id="roiGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#ef4444" />
                            <stop offset="50%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#10b981" />
                          </linearGradient>
                        </defs>
                        <path d="M10,110 A90,90 0 0 1 190,110" fill="none" stroke="#ecfdf5" strokeWidth="16" />
                        <path d="M10,110 A90,90 0 0 1 190,110" fill="none" stroke="url(#roiGrad)" strokeWidth="16" strokeDasharray="282" strokeDashoffset={`${Math.max(0, 282 - (Math.min(100, Math.max(0, roi))/100)*282)}`} className="transition-[stroke-dashoffset] duration-700 ease-out" />
                        {/* Ticks */}
                        {Array.from({length:6}).map((_,i)=>{
                          const a = (i*36) // 0..180 every 36 deg
                          const rad = (Math.PI/180)*a
                          const x1 = 100 + Math.cos(Math.PI - rad)*70
                          const y1 = 110 - Math.sin(Math.PI - rad)*70
                          const x2 = 100 + Math.cos(Math.PI - rad)*80
                          const y2 = 110 - Math.sin(Math.PI - rad)*80
                          const label = i*20
                          const lx = 100 + Math.cos(Math.PI - rad)*58
                          const ly = 110 - Math.sin(Math.PI - rad)*58
                          return (
                            <g key={i}>
                              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#065f46" strokeWidth="2"/>
                              <text x={lx} y={ly} fontSize="10" fill="#065f46" textAnchor="middle" dominantBaseline="middle">{label}</text>
                            </g>
                          )
                        })}
                        <circle cx="100" cy="110" r="4" fill="#0f766e" />
                        <line x1="100" y1="110" x2="100" y2="30" stroke="#064e3b" strokeWidth="4" transform={`rotate(${angle} 100 110)`} className="transition-transform duration-700 ease-out" />
                      </svg>
                      <div className="absolute inset-x-0 bottom-0 text-center text-sm font-semibold text-emerald-900">{roi}%</div>
                      {roi >= 80 && (
                        <div className="absolute -top-3 right-2 text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow animate-pulse">{t('greatRoi') || 'Great ROI'}</div>
                      )}
                    </div>
                  )
                })()}
              </div>
            </div>
          </div>
        )}
        {showDetails && (
          <div className="mt-3 grid sm:grid-cols-3 gap-3 text-xs text-emerald-900/90">
            <div className="rounded-xl border border-emerald-200/60 bg-white/80 shadow-sm p-3">
              <div className="font-semibold">{t('netIncome') || 'Net income (5y total)'}</div>
              <div className="text-lg font-bold">₹{(details.netTotal||0).toLocaleString()}</div>
            </div>
            <div className="rounded-xl border border-emerald-200/60 bg-white/80 shadow-sm p-3">
              <div className="font-semibold">{t('paybackYear') || 'Payback year'}</div>
              <div className="text-lg font-bold">{Number.isFinite(details.paybackYear) ? `Y${details.paybackYear}` : (t('noPayback')||'Not within 5y')}</div>
            </div>
            <div className="rounded-xl border border-emerald-200/60 bg-white/80 shadow-sm p-3">
              <div className="font-semibold">{t('avgAnnualIncome') || 'Avg annual income'}</div>
              <div className="text-lg font-bold">₹{(details.avgYearly||0).toLocaleString()}</div>
            </div>
          </div>
        )}
        {profile && (
          <div className="mt-3 grid gap-3 text-xs">
            <div className="rounded-xl border border-emerald-200/60 bg-white/80 shadow-sm p-3">
              <div className="font-semibold text-emerald-900 mb-1">Income alignment</div>
              <ul className="list-disc pl-4 space-y-1 text-emerald-900/90">
                {profile.majorCrops?.length > 0 && (
                  <li>High-rotation focus: {profile.majorCrops.slice(0,3).join(', ')}</li>
                )}
                {profile.treeCrops?.length > 0 && (
                  <li>Boundary/long-term: {profile.treeCrops.slice(0,3).join(', ')}</li>
                )}
                <li>Selected rainfall: {rainfall || '—'}; climate: {climate || '—'}</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
