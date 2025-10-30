import { useEffect, useRef, useState } from 'react'
import useStore from '../store.js'
import { getTF, loadModel as loadPestModel } from '../utils/modelLoader.js'
import { getPestInsight, getHighlightStyles } from '../utils/pestInsights.js'

export default function ImageUploadDetector(){
  const addHistory = useStore(state=>state.addHistory)
  const [imageUrl, setImageUrl] = useState('')
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  async function analyzeFile(file){
    if (!file) return
    const url = URL.createObjectURL(file)
    setImageUrl(url)
    setResult(null)
    setBusy(true)
    try{
      const img = new Image()
      img.src = url
      await img.decode()
      const tf = await getTF()
      const m = await loadPestModel()
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const input = tf.tidy(()=>
        tf.image.resizeBilinear(tf.browser.fromPixels(canvas), [224,224])
          .toFloat().div(255).expandDims(0)
      )
      let out
      try{ out = m.execute ? m.execute(input) : m.predict(input) }catch{ out = m.predict(input) }
      const data = await out.data()
      tf.dispose([input, out])
      if (!data || data.length < 2) throw new Error('invalid model output')
      const idx = data[0] > data[1] ? 0 : 1
      const lbl = idx === 0 ? 'Pest Detected' : 'No Pest'
      const sc = Math.max(data[0], data[1])
      setResult({ label: lbl, score: sc })
    }catch(err){
      console.error('Image upload detection error', err)
      setResult({ label: 'Error', score: 0 })
    }finally{
      setBusy(false)
    }
  }

  async function handleFile(e){
    const file = e.target.files?.[0]
    await analyzeFile(file)
    if (!file) return
    const url = URL.createObjectURL(file)
    setImageUrl(url)
    setResult(null)
    setBusy(true)
    try{
      const img = new Image()
      img.src = url
      await img.decode()
      const tf = await getTF()
      const m = await loadPestModel()
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const input = tf.tidy(()=>
        tf.image.resizeBilinear(tf.browser.fromPixels(canvas), [224,224])
          .toFloat().div(255).expandDims(0)
      )
      let out
      try{ out = m.execute ? m.execute(input) : m.predict(input) }catch{ out = m.predict(input) }
      const data = await out.data()
      tf.dispose([input, out])
      if (!data || data.length < 2) throw new Error('invalid model output')
      const idx = data[0] > data[1] ? 0 : 1
      const lbl = idx === 0 ? 'Pest Detected' : 'No Pest'
      const sc = Math.max(data[0], data[1])
      setResult({ label: lbl, score: sc })
      addHistory({ type: 'upload', label: lbl, score: sc, imageUrl: url, ts: Date.now() })
    }catch(err){
      console.error('Image upload detection error', err)
      setResult({ label: 'Error', score: 0 })
    }finally{
      setBusy(false)
    }
  }

  const insight = result ? getPestInsight(result.label, result.score) : null
  const color = insight?.label === 'Pest Detected' ? 'from-red-500 to-rose-500' : 'from-emerald-500 to-green-500'
  const highlight = getHighlightStyles(insight?.highlight)

  function onDrop(e){
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    analyzeFile(file)
  }
  function onDragOver(e){ e.preventDefault(); if (!isDragging) setIsDragging(true) }
  function onDragLeave(e){ e.preventDefault(); setIsDragging(false) }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-white/95 shadow-[0_45px_120px_-60px_rgba(15,118,110,0.55)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-10 h-48 w-48 animate-pulse-slow rounded-full bg-emerald-200/45 blur-3xl" />
        <div className="absolute right-4 -bottom-12 h-56 w-56 animate-spin-slow rounded-full bg-sky-200/45 blur-3xl" />
      </div>

      <div className="relative space-y-5 p-6">
        <header className="flex flex-wrap items-center justify-between gap-4 text-emerald-900">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-500 text-lg text-white shadow-inner shadow-emerald-200">🖼️</div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-500/80">Upload Detection</p>
              <h3 className="text-lg font-semibold">Pest Photo Analyzer</h3>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-50 cursor-pointer">
            <span>Upload Image</span>
            <input type="file" accept="image/*" onChange={handleFile} className="sr-only" />
          </label>
        </header>

        <div
          className={`relative flex min-h-48 flex-col items-center justify-center overflow-hidden rounded-3xl border bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/60 transition ${isDragging ? 'border-emerald-400 shadow-[0_0_0_4px_rgba(22,163,74,0.2)] ring-4 ring-emerald-200/60' : 'border-emerald-100 shadow-inner'}`}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(22,163,74,0.08)_0,_rgba(22,163,74,0)_70%)]" />

          {imageUrl ? (
            <img src={imageUrl} alt="preview" className="relative z-[1] max-h-72 w-full object-contain" />
          ) : (
            <div className="relative z-[1] flex flex-col items-center gap-2 text-center text-sm text-emerald-700/70">
              <span className="rounded-2xl border border-emerald-200/60 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em]">Drop file</span>
              <p>Drag & drop a leaf or pest photo</p>
              <p className="text-xs text-emerald-600/70">Supports JPG, PNG. Clear, well-lit photos give the best results.</p>
            </div>
          )}

          {busy && (
            <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center gap-3 bg-white/70 backdrop-blur">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-sm text-emerald-700 shadow-sm">
                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-emerald-500" />
                <span>Analyzing image…</span>
              </div>
              <span className="text-xs text-emerald-600/80">Running pest model to classify the upload</span>
            </div>
          )}
        </div>

        {insight && (
          <div className="space-y-4 rounded-3xl border border-emerald-100 bg-white/85 p-5 backdrop-blur">
            <div className={`inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r ${color} px-4 py-2.5 text-white shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)]`}>
              <span className="text-sm font-semibold">{insight.label}</span>
              {insight.confidence != null && (
                <span className="text-xs rounded-full bg-white/25 px-2 py-0.5 font-medium">{insight.confidence}%</span>
              )}
            </div>
            <div className={`rounded-2xl border ${highlight.card} bg-emerald-50/50 p-4 shadow-sm`}> 
              <header className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-emerald-900">{insight.status}</span>
                <span className="text-xs uppercase tracking-[0.3em] text-emerald-500/70">Insights</span>
              </header>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900/85">{insight.description}</p>
              <div className="mt-3 grid gap-2">
                {(insight.suggestions||[]).map((tip,i)=> (
                  <div key={i} className="group flex items-start gap-3 rounded-2xl border border-emerald-100/60 bg-white px-3 py-2 text-sm text-emerald-900/85 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50/70">
                    <span className="mt-0.5 inline-flex h-2 w-2 rounded-full bg-emerald-500 group-hover:bg-emerald-600" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
