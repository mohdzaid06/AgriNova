import { useEffect, useMemo, useState } from 'react'
import { t } from '../i18n.js'
import crops from '../data/crops.js'
import stateAgroProfiles from '../data/stateAgroProfiles.js'

function deriveSeasons(crop){
  const text = [crop.type, crop.sowingTime, crop.harvestingTime, crop.duration]
    .map(part => (part || '').toLowerCase())
    .join(' ')
  const seasons = new Set()
  if (text.includes('kharif')) seasons.add('Kharif')
  if (text.includes('rabi')) seasons.add('Rabi')
  if (text.includes('summer') || text.includes('zaid')) seasons.add('Summer')
  if (text.includes('annual')) seasons.add('Annual')
  if (text.includes('perennial') || text.includes('tree')) seasons.add('Perennial')
  if (!seasons.size) seasons.add('General')
  return Array.from(seasons)
}

export default function FarmerLearningHub(){
  const typeOptions = useMemo(()=> {
    const set = new Set(crops.map(c => c.type))
    return ['all', ...Array.from(set)]
  }, [])

  const stateOptions = useMemo(()=> {
    const set = new Set(stateAgroProfiles.map(profile => profile.state))
    crops.forEach(crop => {
      (crop.majorStates || []).forEach(state => set.add(state))
    })
    return ['all', ...Array.from(set).sort()]
  }, [])

  const { seasonMap, seasonOptions } = useMemo(()=> {
    const map = new Map()
    const set = new Set()
    crops.forEach(c => {
      const seasons = deriveSeasons(c)
      map.set(c.cropName, seasons)
      seasons.forEach(s => set.add(s))
    })
    return { seasonMap: map, seasonOptions: ['all', ...Array.from(set)] }
  }, [])

  const [typeFilter, setTypeFilter] = useState('all')
  const [stateFilter, setStateFilter] = useState('all')
  const [seasonFilter, setSeasonFilter] = useState('all')
  const [selectedCropName, setSelectedCropName] = useState(()=> crops[0]?.cropName ?? '')

  const filteredCrops = useMemo(()=>
    crops.filter(c => {
      const matchesType = typeFilter === 'all' || c.type === typeFilter
      const matchesState = stateFilter === 'all' || (c.majorStates || []).includes(stateFilter)
      const seasons = seasonMap.get(c.cropName) || []
      const matchesSeason = seasonFilter === 'all' || seasons.includes(seasonFilter)
      return matchesType && matchesState && matchesSeason
    })
  , [typeFilter, stateFilter, seasonFilter, seasonMap])

  useEffect(()=>{
    if (filteredCrops.length === 0){
      setSelectedCropName('')
      return
    }
    if (!filteredCrops.some(c => c.cropName === selectedCropName)){
      setSelectedCropName(filteredCrops[0].cropName)
    }
  }, [filteredCrops, selectedCropName])

  const selectedCrop = useMemo(
    () => filteredCrops.find(c => c.cropName === selectedCropName) || null,
    [filteredCrops, selectedCropName]
  )

  return (
    <div className="mt-3 space-y-4 text-sm text-emerald-900">
      <section className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-sky-50 shadow-xl">
        <div className="absolute -top-24 -right-20 h-56 w-56 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -bottom-28 -left-14 h-64 w-64 rounded-full bg-sky-200/35 blur-3xl" />
        <div className="relative p-6 sm:p-8 space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-bold text-emerald-950 tracking-tight drop-shadow">{t('cropKnowledgeTitle') || 'Crop Knowledge Cards'}</h3>
              <p className="mt-1 text-sm text-emerald-700/80 max-w-xl">{t('learningHubDesc') || 'Ask questions by voice or text in your language to learn best practices.'}</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/70 px-3 py-1 text-xs font-medium text-emerald-700 shadow-sm">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-400 text-white shadow">🌱</span>
              <span>{filteredCrops.length || '0'} crops filtered</span>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200/70 bg-white/75 backdrop-blur-sm shadow-inner p-4 sm:p-5">
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {[{
                label: t('typeLabel') || t('filterType') || 'Type',
                value: typeFilter,
                onChange: setTypeFilter,
                options: typeOptions,
                icon: '🧪',
                fallback: t('typeOptionAll') || 'Type'
              },{
                label: t('stateLabel') || t('filterState') || 'State',
                value: stateFilter,
                onChange: setStateFilter,
                options: stateOptions,
                icon: '🗺️',
                fallback: t('stateOptionAll') || 'State'
              },{
                label: t('seasonLabel') || t('filterSeason') || 'Season',
                value: seasonFilter,
                onChange: setSeasonFilter,
                options: seasonOptions,
                icon: '⛅️',
                fallback: t('seasonOptionAll') || 'Season'
              },{
                label: t('cropLabel') || t('selectCrop') || 'Crop',
                value: selectedCropName,
                onChange: setSelectedCropName,
                options: filteredCrops.map(c=>c.cropName),
                icon: '🌾',
                fallback: t('cropOptionAll') || 'Crop',
                disabled: filteredCrops.length === 0
              }].map(({ label, value, onChange, options, icon, fallback, disabled }) => (
                <label key={label} className="group flex items-center gap-3 rounded-2xl border border-emerald-100/80 bg-gradient-to-br from-white/85 to-emerald-50/70 px-3 py-2.5 shadow-sm transition hover:shadow-md">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600/10 text-base">{icon}</span>
                  <select
                    className="flex-1 bg-transparent text-sm font-medium text-emerald-900 outline-none"
                    value={value}
                    onChange={(e)=>onChange(e.target.value)}
                    disabled={disabled}
                  >
                    {(options.length ? options : ['all']).map(opt => (
                      <option key={typeof opt === 'string' ? opt : opt} value={opt}>
                        {opt === 'all' ? fallback : opt}
                      </option>
                    ))}
                    {options.length === 0 && <option value="">{fallback}</option>}
                  </select>
                </label>
              ))}
            </div>
          </div>

          {selectedCrop ? (
            <article className="rounded-3xl border border-emerald-200/80 bg-white/90 shadow-lg shadow-emerald-100/70 backdrop-blur-sm p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-100 via-white to-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                    <span className="text-lg">🌿</span>
                    <span>{selectedCrop.type}</span>
                  </div>
                  <h4 className="mt-3 text-2xl font-semibold text-emerald-950">{selectedCrop.cropName}</h4>
                  <p className="text-sm text-emerald-700/80">{selectedCrop.climate}</p>
                </div>
                <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-500/15 to-white/60 px-4 py-3 text-right shadow">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-emerald-600">{t('yieldLabel') || 'Yield'}</p>
                  <p className="text-lg font-semibold text-emerald-900">{selectedCrop.estimatedYield}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {[{
                  title: t('environmentTitle') || t('env') || 'Environment',
                  rows: [
                    `${t('temp') || 'Temp'}: ${selectedCrop.temperatureRange}`,
                    `${t('rain') || 'Rain'}: ${selectedCrop.rainfall}`,
                    `${t('soil') || 'Soil'}: ${selectedCrop.soilType}`
                  ],
                  emoji: '🌤️'
                },{
                  title: t('season') || 'Season',
                  rows: [
                    `${t('sow') || 'Sow'}: ${selectedCrop.sowingTime}`,
                    `${t('harvest') || 'Harvest'}: ${selectedCrop.harvestingTime}`,
                    `${t('duration') || 'Duration'}: ${selectedCrop.duration}`
                  ],
                  emoji: '📅'
                },{
                  title: t('care') || 'Care',
                  rows: [
                    `${t('irrigation') || 'Irrigation'}: ${selectedCrop.irrigation}`,
                    `${t('fertilizer') || 'Fertilizer'}: ${selectedCrop.fertilizer}`
                  ],
                  emoji: '🛠️'
                },{
                  title: t('risks') || 'Risks',
                  rows: [`${t('pests') || 'Pests/Diseases'}: ${selectedCrop.pestsAndDiseases}`],
                  emoji: '⚠️'
                }].map(({ title, rows, emoji }) => (
                  <div key={title} className="rounded-2xl border border-emerald-100/80 bg-gradient-to-br from-white via-emerald-50/40 to-white px-5 py-4 shadow-sm">
                    <div className="mb-3 inline-flex items-center gap-2 text-emerald-800 font-semibold">
                      <span>{emoji}</span>
                      <span>{title}</span>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-emerald-800/90">
                      {rows.map(line => (
                        <li key={line} className="flex gap-2">
                          <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-emerald-500/70"></span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-500 mb-2">{t('regions') || 'Major States'}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedCrop.majorStates.map((state)=> (
                      <span key={state} className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-gradient-to-r from-emerald-500/10 to-emerald-500/20 px-2.5 py-0.5 text-[12px] text-emerald-800 font-medium shadow-sm">
                        <span aria-hidden>📍</span>
                        {state}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-500 mb-2">{t('seasons') || 'Seasons'}</p>
                  <div className="flex flex-wrap gap-2">
                    {(seasonMap.get(selectedCrop.cropName) || ['General']).map(season => (
                      <span key={season} className="inline-flex items-center gap-1 rounded-full border border-sky-200/80 bg-gradient-to-r from-sky-500/10 to-sky-500/20 px-2.5 py-0.5 text-[12px] text-sky-900 font-medium shadow-sm">
                        <span aria-hidden>🌀</span>
                        {season}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-100/80 bg-gradient-to-r from-white/90 to-emerald-50/60 px-4 py-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-500 mb-2">{t('tips') || 'Farming Tips'}</p>
                <p className="text-sm leading-relaxed text-emerald-800/90">{selectedCrop.farmingTips}</p>
              </div>
            </article>
          ) : (
            <div className="rounded-2xl border border-emerald-200/60 bg-white/80 px-4 py-6 text-center text-emerald-700 shadow-sm">
              <p className="text-sm">{t('noCropSelected') || 'No crops match the selected filters.'}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
