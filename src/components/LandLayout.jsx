import useStore from '../store.js'
import { t } from '../i18n.js'
import { getLabelColor } from '../utils/colors.js'

export default function LandLayout() {
  const { layout } = useStore()
  const { grid=[], legend={} } = layout
  const rows = grid.length
  const cols = rows ? grid[0].length : 0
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
  const legendItems = (()=>{
    const entries = new Map()
    grid.flat().forEach(cell => {
      if (!cell?.label) return
      const key = `${cell.type}-${cell.label}`
      if (!entries.has(key)) entries.set(key, { label: cell.label, type: cell.type, color: cell.color || getLabelColor(cell.label, cell.type) })
    })
    return Array.from(entries.values())
  })()
  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-white/85 shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-white/90 to-amber-50/80"></div>
      <div className="absolute -top-12 -right-10 h-28 w-28 rounded-full bg-emerald-200/40 blur-3xl"></div>
      <div className="absolute -bottom-14 -left-12 h-32 w-32 rounded-full bg-amber-200/35 blur-3xl"></div>
      <div className="relative p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h2 className="text-lg font-semibold text-emerald-900 flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow">🗺</span>
            {t('layout')}
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {legendItems.length ? legendItems.map(item => (
              <span key={`${item.type}-${item.label}`} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 text-emerald-800 border border-emerald-200 shadow-sm">
                <span className="inline-block w-3 h-3 rounded-sm" style={{backgroundColor: item.color}}></span> {item.label}
              </span>
            )) : (
              <span className="text-emerald-700">{t('crops')}</span>
            )}
          </div>
        </div>
        <p className="text-emerald-900/80 text-sm mb-3">{t('layoutInstructions')}</p>
        {rows>0 ? (
          <div className="overflow-x-auto">
            <div className="[perspective:900px]">
              <div
                className="inline-grid rounded-xl p-3 bg-gradient-to-br from-emerald-50 to-amber-50 border border-emerald-100 shadow-lg transition-transform duration-300 hover:rotate-x-6 hover:rotate-y-[-6deg]"
                style={{
                  gridTemplateColumns: `repeat(${cols}, 20px)`,
                  clipPath: shape && Array.isArray(shape) && shape.length>=3 ? `polygon(${shape.map(p=>`${p[0]}% ${p[1]}%`).join(',')})` : undefined
                }}
              >
                {grid.flat().map((cell, idx)=> (
                  <div key={idx}
                    className="relative w-5 h-5 border border-white/40 rounded-sm shadow-[inset_0_0_4px_rgba(0,0,0,.2)] hover:shadow-[inset_0_0_6px_rgba(0,0,0,.25)] transform hover:scale-110 transition"
                    style={{backgroundColor: cell.color || getLabelColor(cell.label, cell.type), opacity: 0.96}}
                    title={cell.label}
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-[9px] select-none drop-shadow" aria-hidden>
                      {cropIcon(cell.label, cell.type)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-emerald-900/80 text-sm">—</p>
        )}
      </div>
    </div>
  )
}
