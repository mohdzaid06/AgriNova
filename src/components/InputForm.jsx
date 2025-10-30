import { useEffect, useMemo, useState } from 'react'
import { t } from '../i18n.js'
import { recommend } from '../ai/engine.js'
import useStore from '../store.js'
import crops from '../data/crops.js'
import stateAgroProfiles from '../data/stateAgroProfiles.js'
import { getStateBasedRecommendations } from '../crop.js'

function parseRainfallRange(value){
  if (!value) return { min: null, max: null }
  const matches = value.toString().match(/\d+(?:\.\d+)?/g)
  if (!matches || matches.length === 0) return { min: null, max: null }
  const numbers = matches.map(Number).filter((n)=>!Number.isNaN(n))
  if (!numbers.length) return { min: null, max: null }
  return {
    min: Math.min(...numbers),
    max: Math.max(...numbers)
  }
}

function classifyRainfall(range){
  const { min, max } = range
  if (min == null && max == null) return 'moderate'
  const value = (min != null && max != null)
    ? (min + max) / 2
    : (min ?? max ?? 1000)
  if (value < 800) return 'low'
  if (value <= 1500) return 'moderate'
  return 'high'
}

function deriveSoilCategory(soils){
  const text = (soils || []).join(' ').toLowerCase()
  if (!text) return 'loam'
  if (text.includes('black') || text.includes('clay')) return 'clay'
  if (text.includes('alluvial') || text.includes('loam')) return 'loam'
  if (text.includes('sandy') || text.includes('desert')) return 'sandy'
  if (text.includes('lateritic') || text.includes('red')) return 'sandy'
  return 'loam'
}

function deriveClimateCategory(summary){
  const text = (summary || '').toLowerCase()
  if (text.includes('semi-arid') || text.includes('semi arid') || text.includes('arid') || text.includes('desert')) return 'arid'
  if (text.includes('alpine') || text.includes('cold') || text.includes('himalayan')) return 'cool'
  if (text.includes('temperate')) return 'temperate'
  if (
    text.includes('tropical') ||
    text.includes('subtropical') ||
    text.includes('humid') ||
    text.includes('monsoon')
  ) return 'tropical'
  if (text.includes('dry')) return 'arid'
  return 'temperate'
}

export default function InputForm({ onUpdate }) {
  const { inputs, setInputs, setRecommendations } = useStore()
  const [local, setLocal] = useState(inputs)
  const [stateName, setStateName] = useState(inputs.state || '')

  const defaultSoilOptions = [
    { value: 'loam', label: t('soilLoam') },
    { value: 'clay', label: t('soilClay') },
    { value: 'sandy', label: t('soilSandy') }
  ]

  const defaultRainfallOptions = [
    { value: 'low', label: t('rainfallLow') },
    { value: 'moderate', label: t('rainfallModerate') },
    { value: 'high', label: t('rainfallHigh') }
  ]

  const defaultClimateOptions = [
    { value: 'tropical', label: t('climateTropical') },
    { value: 'arid', label: t('climateArid') },
    { value: 'temperate', label: t('climateTemperate') },
    { value: 'cool', label: t('climateCool') || 'Cool' }
  ]

  const stateProfilesByName = useMemo(() => {
    const map = new Map()
    stateAgroProfiles.forEach((profile) => {
      map.set(profile.state, profile)
    })
    return map
  }, [])

  const stateOptions = useMemo(() => {
    const statesFromProfiles = stateAgroProfiles.map((profile) => profile.state)
    const statesFromCrops = crops.flatMap((c) => c.majorStates || [])
    return Array.from(new Set([...statesFromProfiles, ...statesFromCrops])).sort()
  }, [])

  const dynamicOptions = useMemo(() => {
    const profile = stateProfilesByName.get(stateName)
    if (!profile) {
      return {
        soilOptions: defaultSoilOptions,
        rainfallOptions: defaultRainfallOptions,
        climateOptions: defaultClimateOptions
      }
    }
    const soilOptions = Array.from(new Set(profile.dominantSoilTypes || [])).map((label) => ({
      value: deriveSoilCategory([label]),
      label
    }))
    const rainfallLabel = profile.avgAnnualRainfall_mm ? `${profile.avgAnnualRainfall_mm}` : (t('rainfall') || 'Rainfall')
    const rainfallOptions = [{
      value: classifyRainfall(parseRainfallRange(profile.avgAnnualRainfall_mm)),
      label: rainfallLabel
    }]
    const climateLabel = profile.climateSummary || (t('climate') || 'Climate')
    const climateOptions = [{
      value: deriveClimateCategory(profile.climateSummary),
      label: climateLabel
    }]
    return {
      soilOptions: soilOptions.length ? soilOptions : defaultSoilOptions,
      rainfallOptions,
      climateOptions
    }
  }, [stateName, stateProfilesByName, t])

  useEffect(()=>{
    setLocal(inputs)
    setStateName(inputs.state || '')
  }, [inputs])

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-5 shadow-lg">
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-emerald-200/40 blur-2xl"></div>
      <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-amber-200/40 blur-2xl"></div>
      <div className="relative flex items-center justify-between mb-4">
        <h2 className="text-xl font-extrabold text-emerald-900 tracking-tight drop-shadow-sm">{t('planBuilderTitle')}</h2>
        <div className="flex items-center gap-2 text-emerald-800 bg-white/70 border border-emerald-200 rounded-full px-3 py-1 text-xs font-semibold shadow-sm">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M12 2c-.6 0-1.2.26-1.6.74-1.4 1.57-3.65 4.2-4.64 6.4C4.1 11.75 4 13.42 4 15c0 4.3 3.35 7 8 7s8-2.7 8-7c0-1.58-.1-3.25-1.76-5.86-.99-2.2-3.24-4.83-4.64-6.4C13.2 2.26 12.6 2 12 2zm0 3.13c1.01 1.16 2.96 3.6 3.76 5.32.78 1.7.82 2.94.82 4.55 0 2.6-1.74 4.05-4.58 4.05s-4.58-1.45-4.58-4.05c0-1.61.04-2.85.82-4.55.8-1.72 2.75-4.16 3.76-5.32z" />
            </svg>
          </span>
          <span>{t('planBuilderTagline')}</span>
        </div>
      </div>
      <div className="relative mb-3 flex flex-wrap items-center gap-2 text-xs"></div>

      {false && (<div />)}

      <div className="grid grid-cols-2 gap-3 text-sm">
        <label className="col-span-2">
          <span className="block text-emerald-900 mb-1">State</span>
          <select
            aria-label="State"
            value={stateName}
            onChange={(e)=>{
              const value = e.target.value
              setStateName(value)
              const profile = stateProfilesByName.get(value)
              const soil = deriveSoilCategory(profile?.dominantSoilTypes)
              const rainfall = classifyRainfall(parseRainfallRange(profile?.avgAnnualRainfall_mm))
              const climate = deriveClimateCategory(profile?.climateSummary)
              const next = { ...local, state: value, soil, rainfall, climate }
              setLocal(next)
              setInputs(next)
              const rec = getStateBasedRecommendations(value)
              setRecommendations({ trees: rec.trees, crops: rec.crops, patterns: [] })
            }}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">{t('selectState') || 'Select State'}</option>
            {stateOptions.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="col-span-2">
          <span className="block text-emerald-900 mb-1">{t('landArea')}</span>
          <input aria-label={t('landArea')} type="number" min="0.25" step="0.25" value={local.area} onChange={(e)=>setLocal({...local, area: Number(e.target.value)})} className="w-full border rounded-lg px-3 py-2"/>
        </label>
        <label>
          <span className="block text-emerald-900 mb-1">Dominant Soil Types</span>
          <select aria-label="Dominant Soil Types" value={local.soil} onChange={(e)=>setLocal({...local, soil: e.target.value})} className="w-full border rounded-lg px-3 py-2">
            {dynamicOptions.soilOptions.map(option => (
              <option key={`${option.value}-${option.label}`} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="block text-emerald-900 mb-1">Avg Annual Rainfall (mm)</span>
          <select aria-label="Avg Annual Rainfall (mm)" value={local.rainfall} onChange={(e)=>setLocal({...local, rainfall: e.target.value})} className="w-full border rounded-lg px-3 py-2">
            {dynamicOptions.rainfallOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="block text-emerald-900 mb-1">Climate Summary</span>
          <select aria-label="Climate Summary" value={local.climate} onChange={(e)=>setLocal({...local, climate: e.target.value})} className="w-full border rounded-lg px-3 py-2">
            {dynamicOptions.climateOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <label className="col-span-2">
          <span className="block text-emerald-900 mb-1">{t('investment')}</span>
          <div className="flex gap-3">
            {['low','medium','high'].map((inv)=> {
              const labelKey = inv === 'low' ? 'investmentLow' : inv === 'medium' ? 'investmentMedium' : 'investmentHigh'
              return (
                <label key={inv} className="inline-flex items-center gap-2">
                  <input type="radio" name="investment" value={inv} checked={local.investment===inv} onChange={()=>setLocal({...local, investment: inv})}/>
                  <span className="capitalize">{t(labelKey)}</span>
                </label>
              )
            })}
          </div>
        </label>
      </div>
      <button onClick={()=>{
        const snapshot = { ...local }
        setInputs(snapshot)
        const out = recommend(snapshot)
        onUpdate({ ...out, inputs: snapshot })
      }} className="relative z-10 mt-5 w-full rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 py-3 text-sm font-semibold tracking-wide text-white shadow-lg transition hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-emerald-400">
        {t('generate')}
      </button>
    </div>
  )
}
