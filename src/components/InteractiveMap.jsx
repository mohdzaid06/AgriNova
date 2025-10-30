import { useEffect, useMemo, useState, useRef, useCallback } from 'react'
import useStore from '../store.js'
import { t } from '../i18n.js'
import { getLabelColor } from '../utils/colors.js'
import { calculateEconomicForLayout } from '../utils/economics.js'
import { stateProfiles } from '../crop.js'

export default function InteractiveMap() {
  const { layout, setLayout, recommendations, inputs, setEconomic, economic } = useStore()
  const cols = layout.grid[0]?.length || 20
  const rows = layout.grid.length || 20
  const treeOptions = recommendations.trees?.length ? recommendations.trees : ['Neem','Tamarind','Mango']
  const cropOptions = recommendations.crops?.length ? recommendations.crops : ['Millet','Pulses','Turmeric']
  const [type, setType] = useState('crop')
  const [item, setItem] = useState(cropOptions[0])
  const [dragging, setDragging] = useState(false)
  const [hoverCell, setHoverCell] = useState(null)
  const [strokeCells, setStrokeCells] = useState([])
  const visitedCellsRef = useRef(new Set())
  const economicTimeoutRef = useRef(null)

  const legend = useMemo(()=> layout.legend || { crop: '#43a047', tree: '#2e7d32' }, [layout])
  const shape = layout.shape || null

  function cropIcon(label, type){
    const L = (label||'').toLowerCase()
    if (type==='tree') return '🌳'
    if (/millet|bajra|ragi/.test(L)) return '🌾'
    if (/pulses|gram|dal|legume/.test(L)) return '🫘'
    if (/turmeric|haldi/.test(L)) return '🧡'
    if (/banana/.test(L)) return '🍌'
    if (/papaya/.test(L)) return '🥭'
    if (/okra|bhindi/.test(L)) return '🟢'
    if (/rice|paddy/.test(L)) return '🍚'
    if (/wheat/.test(L)) return '🥖'
    if (/cotton/.test(L)) return '🧵'
    return '🌿'
  }

  const grid = useMemo(()=>{
    if (rows && cols && layout.grid.length) return layout.grid
    return Array.from({ length: rows }, ()=>
      Array.from({ length: cols }, ()=> {
        const label = cropOptions[0] || 'Crop'
        return { type: 'crop', label, color: getLabelColor(label, 'crop') }
      })
    )
  }, [rows, cols, layout, cropOptions])

  const { incomeTips, careTips } = useMemo(()=>{
    const income = []
    const care = []
    const flat = grid.flat()
    const totalCells = Math.max(flat.length, 1)
    const areaAcres = inputs.area || 1
    const stateName = inputs.state || ''
    const treeCells = flat.filter(cell=>cell.type==='tree')
    const cropCells = flat.filter(cell=>cell.type!=='tree')
    const treeShare = treeCells.length / totalCells
    const cropShare = cropCells.length / totalCells
    const cropCounts = {}
    cropCells.forEach(cell=>{ if (!cell.label) return; cropCounts[cell.label] = (cropCounts[cell.label] || 0) + 1 })
    const topCrop = Object.entries(cropCounts).sort((a,b)=>b[1]-a[1])[0]
    const roi = economic?.roi ?? 0

    // State-based contextual tip
    const profile = stateProfiles.find(p => p.state === stateName)
    if (profile){
      if (profile.agroNotes){
        care.push(`${profile.state}: ${profile.agroNotes}`)
      }
      if (profile.climateNeeds){
        care.push(`Climate needs: ${profile.climateNeeds}. Align with ${inputs.rainfall || 'moderate'} rainfall and ${inputs.climate || 'temperate'} climate.`)
      }
      if (profile.suitableSeasons?.length){
        care.push(`Season window: ${profile.suitableSeasons.join(', ')} — plan sowing/harvest rotations accordingly.`)
      }
      if (profile.majorCrops?.length){
        const suggest = profile.majorCrops.slice(0,3).join(', ')
        income.push(`Focus crops for ${profile.state}: ${suggest} (+ local varieties).`)
      }
      if (profile.treeCrops?.length){
        const tlist = profile.treeCrops.slice(0,3).join(', ')
        care.push(`Shelterbelt/Boundary trees: ${tlist} to improve microclimate and add side-income.`)
      }
    }

    if (areaAcres < 2){
      income.push('Small plots: allocate 40% to quick high-value crops (Banana, Papaya, leafy greens).')
    } else if (areaAcres > 5){
      income.push('Large plots: dedicate 15–20% boundary to timber trees (Teak, Mahogany) for future lump-sum income.')
    }

    if (treeShare < 0.15){
      care.push('Increase boundary trees with nitrogen fixers (Subabul, Drumstick) for soil and microclimate.')
    }
    if (cropShare > 0.7 && topCrop && topCrop[1] / totalCells > 0.5){
      income.push(`Diversify income—${topCrop[0]} >50% coverage. Add legumes/spices to reduce risk and improve prices.`)
    }

    if (roi < 30){
      income.push('Moderate ROI: convert some cells to premium crops (Turmeric, Okra) or intensive vegetables with drip.')
    } else if (roi > 80){
      care.push('Strong ROI: allocate 10% cells to cover crops (Sweet Potato, Green Gram) to maintain soil health.')
    }
    if (!income.length){
      income.push('Income mix is balanced. Consider a 10–20% area for fast-turnover vegetables to boost cashflow.')
    }
    if (!care.length){
      care.push('Maintain rotations with legumes and add mulching to sustain soil health and moisture.')
    }

    return { incomeTips: income, careTips: care }
  }, [grid, inputs, economic])

  const scheduleEconomicUpdate = useCallback((immediate = false) => {
    if (economicTimeoutRef.current) {
      clearTimeout(economicTimeoutRef.current)
      economicTimeoutRef.current = null
    }
    const run = () => {
      const currentLayout = useStore.getState().layout
      const economics = calculateEconomicForLayout(currentLayout, useStore.getState().inputs)
      setEconomic(economics)
    }
    if (immediate) {
      run()
    } else {
      economicTimeoutRef.current = setTimeout(run, 180)
    }
  }, [setEconomic])

  function applyCell(r,c){
    const label = item || (type === 'crop' ? cropOptions[0] : treeOptions[0]) || ''
    const val = { type, label, color: getLabelColor(label, type) }
    let changed = false
    const next = grid.map((row,i)=> {
      if (i !== r) return row
      return row.map((cell,j)=> {
        if (j !== c) return cell
        if (cell.type === val.type && cell.label === val.label) return cell
        changed = true
        return val
      })
    })
    if (!changed) return
    const updatedLayout = { ...layout, grid: next, legend }
    setLayout(updatedLayout)
    scheduleEconomicUpdate()
  }

  function startDrag(r,c){
    setDragging(true)
    const key = `${r}-${c}`
    visitedCellsRef.current = new Set([key])
    applyCell(r,c)
    setStrokeCells([key])
    setHoverCell([r,c])
  }

  function enterCell(r,c){
    if (!dragging) return
    const key = `${r}-${c}`
    if (visitedCellsRef.current.has(key)){
      setHoverCell([r,c])
      return
    }
    visitedCellsRef.current.add(key)
    applyCell(r,c)
    setStrokeCells(prev=> prev.includes(key) ? prev : [...prev, key])
    setHoverCell([r,c])
  }

  function stopDrag(){
    setDragging(false)
    visitedCellsRef.current = new Set()
    setStrokeCells([])
    setHoverCell(null)
    scheduleEconomicUpdate(true)
  }

  useEffect(()=>{
    window.addEventListener('mouseup', stopDrag)
    window.addEventListener('touchend', stopDrag)
    return ()=>{
      window.removeEventListener('mouseup', stopDrag)
      window.removeEventListener('touchend', stopDrag)
    }
  }, [])

  useEffect(()=>{
    return () => {
      if (economicTimeoutRef.current) {
        clearTimeout(economicTimeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-white/85 shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-white/90 to-amber-50/80"></div>
      <div className="absolute -top-12 -right-10 h-28 w-28 rounded-full bg-emerald-200/40 blur-3xl"></div>
      <div className="absolute -bottom-16 -left-12 h-32 w-32 rounded-full bg-amber-200/35 blur-3xl"></div>
      <div className="relative p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h2 className="text-lg font-semibold text-emerald-900 flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow">🧭</span>
            {t('map')}
          </h2>
          <div className="flex items-center gap-2 text-sm">
            <select value={type} onChange={(e)=>{ const v=e.target.value; setType(v); setItem((v==='crop'? cropOptions[0]:treeOptions[0]) || ''); }} className="border rounded px-2 py-1">
              <option value="crop">{t('crops')}</option>
              <option value="tree">{t('trees')}</option>
            </select>
            <select value={item} onChange={(e)=>setItem(e.target.value)} className="border rounded px-2 py-1 min-w-28">
              {(type==='crop'? cropOptions: treeOptions).map((opt)=> (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <button onClick={()=>alert(t('plantingConfirmed'))} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded shadow">✔</button>
          </div>
        </div>
        <p className="text-emerald-900/80 text-sm mb-3">{t('mapInstructions')}</p>
        <div className="overflow-auto">
          <div className="mx-auto w-full max-w-[540px]">
            <div className="[perspective:1000px]">
              <div
                className="grid gap-[2px] rounded-xl p-3 bg-gradient-to-br from-emerald-50 to-amber-50 border border-emerald-100 shadow-lg transition-transform duration-300 hover:rotate-x-6 hover:rotate-y-[-6deg] w-full"
                style={{
                  gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                  clipPath: shape && Array.isArray(shape) && shape.length>=3 ? `polygon(${shape.map(p=>`${p[0]}% ${p[1]}%`).join(',')})` : undefined
                }}
              >
                {grid.map((row, r)=> row.map((cell, c)=> {
                  const key = `${r}-${c}`
                  const isActive = strokeCells.includes(key) || (hoverCell && hoverCell[0]===r && hoverCell[1]===c)
                  return (
                    <button key={key}
                      onMouseDown={(e)=>{ e.preventDefault(); startDrag(r,c) }}
                      onMouseEnter={()=>{ setHoverCell([r,c]); enterCell(r,c) }}
                      onMouseLeave={()=>{ if (!dragging) setHoverCell(null) }}
                      onTouchStart={(e)=>{ e.preventDefault(); startDrag(r,c) }}
                      onTouchMove={(e)=>{
                        const touch = e.touches[0]
                        if (!touch) return
                        const target = document.elementFromPoint(touch.clientX, touch.clientY)
                        if (target?.dataset?.cell){
                          const [row,col] = target.dataset.cell.split('-').map(Number)
                          enterCell(row,col)
                          setHoverCell([row,col])
                        }
                      }}
                      data-cell={`${r}-${c}`}
                      className={`relative w-full aspect-square border border-white/40 rounded-sm transition transform ${isActive ? 'ring-2 ring-amber-400 scale-110' : 'hover:scale-110'} active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-[inset_0_0_4px_rgba(0,0,0,.25)]`}
                      style={{backgroundColor: cell.color || getLabelColor(cell.label, cell.type), opacity: 0.96}}
                      title={`${cell.type}: ${cell.label}`}
                      aria-label={`${t('assignSelection')}: ${r},${c}`}>
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] select-none drop-shadow" aria-hidden>
                          {cropIcon(cell.label, cell.type)}
                        </span>
                      </button>
                )}))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="bg-white/70 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900/90 space-y-2 shadow-sm">
            <div className="font-semibold text-emerald-900">Income alignment</div>
            <ul className="list-disc pl-4 space-y-1">
              {incomeTips.map((tip, idx)=>(
                <li key={`inc-${idx}`}>{tip}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white/70 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900/90 space-y-2 shadow-sm">
            <div className="font-semibold text-emerald-900">Land care tips</div>
            <ul className="list-disc pl-4 space-y-1">
              {careTips.map((tip, idx)=>(
                <li key={`care-${idx}`}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
