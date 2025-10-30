// import { useEffect, useMemo, useRef, useState } from 'react'
// import useStore from '../store.js'
// import { t } from '../i18n.js'

// function colorForNDVI(v){
//   if (v >= 0.6) return '#16a34a' // green
//   if (v >= 0.35) return '#eab308' // yellow
//   return '#dc2626' // red
// }

// function actionForNDVI(v){
//   if (v >= 0.6) return t('ndviHealthy') || 'Healthy vegetation. Maintain irrigation schedule and monitor for pests.'
//   if (v >= 0.35) return t('ndviModerate') || 'Moderate health. Check soil moisture and nutrient levels; spot-irrigate.'
//   return t('ndviStressed') || 'Stressed vegetation. Inspect for water stress/disease; prioritize irrigation and care.'
// }

// function useLocalState(key, initial){
//   const [val, setVal] = useState(()=>{
//     try{ const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : initial } catch { return initial }
//   })
//   useEffect(()=>{ try{ localStorage.setItem(key, JSON.stringify(val)) } catch{} }, [key, val])
//   return [val, setVal]
// }

// export default function NDVIMap(){
//   const { layout, inputs } = useStore()
//   const rows = layout.grid?.length || 20
//   const cols = layout.grid?.[0]?.length || 20

//   const [showNDVI, setShowNDVI] = useLocalState('ndvi_toggle', true)
//   const [center, setCenter] = useLocalState('ndvi_center', { lat: 18.5204, lng: 73.8567 }) // Pune default
//   const [hoverInfo, setHoverInfo] = useState(null)

//   // Dummy NDVI creator based on location seed and cell index
//   const ndviGrid = useMemo(()=>{
//     const seed = Math.abs(Math.sin((center.lat*37.77 + center.lng*91.13)))
//     const grid = []
//     for (let r=0; r<rows; r++){
//       const row = []
//       for (let c=0; c<cols; c++){
//         const base = 0.45 + 0.25*Math.sin((r+1)*(c+3)+seed*10)
//         // Nudge by layout crop/tree type for demo
//         const cell = layout.grid?.[r]?.[c]
//         const bias = cell?.type === 'tree' ? 0.1 : 0
//         const noisy = base + bias + 0.05*Math.sin((r*0.7)+(c*1.1)+seed*5)
//         row.push(Math.max(0, Math.min(0.95, Number(noisy.toFixed(2)))))
//       }
//       grid.push(row)
//     }
//     return grid
//   }, [rows, cols, center, layout.grid])

//   const canvasRef = useRef(null)

//   useEffect(()=>{
//     const canvas = canvasRef.current
//     if (!canvas) return
//     const ctx = canvas.getContext('2d')
//     const W = canvas.clientWidth
//     const H = canvas.clientHeight
//     const dpr = window.devicePixelRatio || 1
//     canvas.width = Math.floor(W * dpr)
//     canvas.height = Math.floor(H * dpr)
//     ctx.scale(dpr, dpr)

//     ctx.clearRect(0,0,W,H)

//     const cw = W / cols
//     const ch = H / rows

//     // draw base layout underlay (optional subtle grid)
//     ctx.strokeStyle = '#04785720'
//     ctx.lineWidth = 1
//     for (let r=0; r<rows; r++){
//       for (let c=0; c<cols; c++){
//         const x = c*cw
//         const y = r*ch
//         ctx.strokeRect(x, y, cw, ch)
//       }
//     }

//     if (showNDVI){
//       ctx.save()
//       ctx.globalAlpha = 0.85
//       for (let r=0; r<rows; r++){
//         for (let c=0; c<cols; c++){
//           const v = ndviGrid[r][c]
//           ctx.fillStyle = colorForNDVI(v)
//           ctx.fillRect(c*cw, r*ch, cw, ch)
//         }
//       }
//       ctx.restore()
//     }
//   }, [rows, cols, ndviGrid, showNDVI])

//   function handleCanvasMove(e){
//     const rect = e.currentTarget.getBoundingClientRect()
//     const x = e.clientX - rect.left
//     const y = e.clientY - rect.top
//     const cw = rect.width / cols
//     const ch = rect.height / rows
//     const c = Math.floor(x / cw)
//     const r = Math.floor(y / ch)
//     if (r>=0 && r<rows && c>=0 && c<cols){
//       const v = ndviGrid[r][c]
//       setHoverInfo({ r, c, v, x, y })
//     } else {
//       setHoverInfo(null)
//     }
//   }

//   function handleCanvasLeave(){ setHoverInfo(null) }

//   function handleSelectLocation(){
//     const val = prompt(t('enterLatLong') || 'Enter lat,lng (e.g., 18.5204,73.8567):', `${center.lat},${center.lng}`)
//     if (!val) return
//     const parts = val.split(',').map(s=>parseFloat(s.trim()))
//     if (parts.length===2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])){
//       setCenter({ lat: parts[0], lng: parts[1] })
//     }
//   }

//   return (
//     <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-white/85 shadow-xl">
//       <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-white/90 to-amber-50/80" />
//       <div className="relative p-4">
//         <div className="flex items-center justify-between mb-3">
//           <div className="flex items-center gap-2">
//             <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow">🛰️</span>
//             <div>
//               <div className="text-xs text-emerald-900/70">{t('ndviSubtitle') || 'Green=Healthy • Yellow=Moderate • Red=Stressed'}</div>
//             </div>
//           </div>
//           <div className="flex items-center gap-2 text-xs">
//             <button onClick={handleSelectLocation} className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-3 py-1 text-emerald-700 hover:bg-emerald-50 transition">
//               <span>📍</span><span>{t('selectLocation') || 'Select location'}</span>
//             </button>
//             <label className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-3 py-1 text-emerald-700">
//               <input type="checkbox" checked={showNDVI} onChange={(e)=>setShowNDVI(e.target.checked)} />
//               <span>{t('toggleNdviLayer') || 'NDVI layer'}</span>
//             </label>
//           </div>
//         </div>
//         <div className="relative rounded-xl overflow-hidden border border-emerald-200 bg-white/70">
//           <div className="absolute inset-0 pointer-events-none opacity-100" style={{backgroundImage:'radial-gradient(circle at 20% 20%,#22c55e12 0 100px,transparent 100px), radial-gradient(circle at 80% 30%,#f59e0b12 0 120px,transparent 120px)'}}></div>
//           <div className="relative w-full h-64 sm:h-80">
//             <canvas ref={canvasRef} onMouseMove={handleCanvasMove} onMouseLeave={handleCanvasLeave} className={`w-full h-full ${showNDVI ? 'opacity-100' : 'opacity-50'} transition-opacity duration-300`} />
//             {hoverInfo && (
//               <div className="absolute pointer-events-none z-10 px-2 py-1 rounded border bg-white/95 text-emerald-900 text-xs shadow" style={{left: Math.min(Math.max(hoverInfo.x+8, 8), (window.innerWidth||320)-160), top: hoverInfo.y+8}}>
//                 <div className="font-semibold">R{hoverInfo.r} • C{hoverInfo.c}</div>
//                 <div>NDVI: <span className="font-semibold">{hoverInfo.v.toFixed(2)}</span></div>
//                 <div className="mt-1 text-[11px] text-emerald-800/80">{actionForNDVI(hoverInfo.v)}</div>
//               </div>
//             )}
//           </div>
//           <div className="flex items-center justify-between p-2 text-xs text-emerald-900/80">
//             <div>
//               <span className="inline-flex items-center gap-1 mr-2"><span className="inline-block w-3 h-3 rounded bg-[#16a34a]"></span> {t('healthy') || 'Healthy'}</span>
//               <span className="inline-flex items-center gap-1 mr-2"><span className="inline-block w-3 h-3 rounded bg-[#eab308]"></span> {t('moderate') || 'Moderate'}</span>
//               <span className="inline-flex items-center gap-1"><span className="inline-block w-3 h-3 rounded bg-[#dc2626]"></span> {t('stressed') || 'Stressed'}</span>
//             </div>
//             <div className="text-emerald-900/70">{t('center') || 'Center'}: {center.lat.toFixed(4)}, {center.lng.toFixed(4)}</div>
//           </div>
//         </div>
//         <div className="mt-3 text-xs text-emerald-900/80">
//           <div className="font-semibold mb-1">{t('integration') || 'Integration'}</div>
//           <ul className="list-disc pl-4 space-y-1">
//             <li>Uses your current planner grid from <code>useStore().layout.grid</code> to size the NDVI matrix.</li>
//             <li>Toggle NDVI layer via the switch; values are dummy and seeded by location and cell index.</li>
//             <li>Hover over any cell to see NDVI and a recommended action.</li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   )
// }
