import { useEffect, useRef, useState } from 'react'
import useStore from '../store.js'
import { getTF, loadModel as loadPestModel } from '../utils/modelLoader.js'
import { getPestInsight, getHighlightStyles } from '../utils/pestInsights.js'

export default function PestScanner(){
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const modelRef = useRef(null)
  const [status, setStatus] = useState('idle')
  const [label, setLabel] = useState('')
  const [score, setScore] = useState(0)
  const [cameraOn, setCameraOn] = useState(true)

  useEffect(()=>{
    let stream
    let active = true
    if (!cameraOn){
      setStatus('paused')
      if (videoRef.current){
        videoRef.current.pause()
        videoRef.current.srcObject = null
      }
      modelRef.current = null
      return
    }
    async function init(){
      try{
        setStatus('loading model')
        await getTF()
        const mdl = await loadPestModel()
        if (!active) return
        modelRef.current = mdl
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
        if (!active) return
        if (videoRef.current){
          videoRef.current.srcObject = stream
          await videoRef.current.play()
        }
        setStatus('ready')
        loop()
      }catch(err){
        console.error('Pest scanner init error', err)
        setStatus(err?.message ? `error: ${err.message}` : 'error')
      }
    }
    init()

    let raf
    let last = 0
    function loop(ts=0){
      if (!active) return
      raf = requestAnimationFrame(loop)
      if (ts - last < 350) return
      last = ts
      predict()
    }

    async function predict(){
      try{
        const v = videoRef.current
        const c = canvasRef.current
        const m = modelRef.current
        if (!cameraOn || !v || !c || !m || v.readyState < 2) return
        const tf = await getTF()
        const W = v.videoWidth
        const H = v.videoHeight
        c.width = W
        c.height = H
        const ctx = c.getContext('2d')
        ctx.drawImage(v, 0, 0, W, H)
        const input = tf.tidy(() =>
          tf.image.resizeBilinear(tf.browser.fromPixels(c), [224,224])
            .toFloat()
            .div(255)
            .expandDims(0)
        )
        let out
        try{ out = m.execute ? m.execute(input) : m.predict(input) }catch{ out = m.predict(input) }
        const data = await out.data()
        tf.dispose([input, out])
        if (!data || data.length < 2){
          setStatus('error: invalid output')
          return
        }
        const idx = data[0] > data[1] ? 0 : 1
        const lbl = idx === 0 ? 'Pest Detected' : 'No Pest'
        const sc = Math.max(data[0], data[1])
        setLabel(lbl)
        setScore(sc)
      }catch(err){
        console.error('Pest scanner prediction error', err)
        setStatus(err?.message ? `error: ${err.message}` : 'error')
      }
    }

    return () => {
      active = false
      if (raf) cancelAnimationFrame(raf)
      if (stream) stream.getTracks().forEach(t=>t.stop())
      if (modelRef.current) modelRef.current.dispose?.()
      if (videoRef.current){
        videoRef.current.pause()
        videoRef.current.srcObject = null
      }
    }
  }, [cameraOn])


  const insight = getPestInsight(label, score)
  const highlight = getHighlightStyles(insight?.highlight)
  const statusIsError = typeof status === 'string' && status.toLowerCase().startsWith('error')
  const statusBadge = statusIsError ? 'Scan issue' : status

  return (
    <div className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-white/95 shadow-[0_45px_120px_-60px_rgba(15,118,110,0.55)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-6 h-40 w-40 animate-pulse-slow rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute right-6 -bottom-10 h-48 w-48 animate-spin-slow rounded-full bg-sky-200/40 blur-3xl" />
      </div>

      <div className="relative grid gap-6 p-6">
        <header className="flex flex-wrap items-center justify-between gap-4 text-emerald-900">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-500 text-lg text-white shadow-inner shadow-emerald-200">📡</div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-500/80">Live Detection</p>
              <h3 className="text-lg font-semibold">Pest Scanner</h3>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium ${statusIsError ? 'border-rose-200 bg-rose-50 text-rose-600' : status === 'ready' ? 'border-emerald-200 bg-emerald-50 text-emerald-600' : 'border-amber-200 bg-amber-50 text-amber-600'}`}>
              <span className="h-2 w-2 animate-ping rounded-full bg-current" aria-hidden></span>
              <span className="capitalize">{statusBadge}</span>
            </div>
            <button
              onClick={()=>setCameraOn(v=>!v)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] transition ${cameraOn ? 'border-emerald-300 bg-emerald-500 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-600' : 'border-emerald-300 bg-white text-emerald-700 hover:bg-emerald-50'}`}
            >
              {cameraOn ? 'Pause Scan' : 'Start Scan'}
            </button>
          </div>
        </header>

        <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-emerald-950/80 shadow-inner">
          <video
            ref={videoRef}
            playsInline
            muted={cameraOn}
            className={`h-64 w-full object-cover transition duration-700 ${cameraOn ? 'opacity-100' : 'opacity-60 grayscale'}`}
          />
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-0" />

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.15)_0,_rgba(45,212,191,0)_55%)]" />

          <div className="absolute left-4 top-4 flex items-center gap-3 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-white backdrop-blur">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/30 text-lg shadow">⚡</span>
            <div className="leading-tight">
              <p className="text-[11px] uppercase tracking-[0.35em]">Status</p>
              <p className="text-sm font-semibold">{statusIsError ? 'Check camera access' : status === 'ready' ? 'Scanning crops' : 'Initializing model'}</p>
            </div>
          </div>

          <div className="absolute right-4 top-4 flex gap-2">
            <button
              onClick={()=>setCameraOn(v=>!v)}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur transition hover:bg-white/30"
            >
              {cameraOn ? 'Pause Camera' : 'Resume Camera'}
            </button>
          </div>

          {insight && insight.confidence != null && status === 'ready' && (
            <div className={`absolute bottom-4 right-4 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r ${insight.label === 'Pest Detected' ? 'from-rose-500 via-red-500 to-rose-600' : 'from-emerald-500 via-green-500 to-emerald-600'} px-4 py-2.5 text-white shadow-[0_12px_30px_-12px_rgba(0,0,0,0.55)] transition`}> 
              <span className="text-sm font-semibold">{insight.label}</span>
              <span className="text-xs rounded-full bg-white/25 px-2 py-0.5 font-medium">{insight.confidence}%</span>
            </div>
          )}
        </div>

        <section className={`rounded-3xl border ${highlight.card} bg-white/80 p-5 backdrop-blur`}> 
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
              <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${highlight.badge}`}>
                {insight?.status || 'Awaiting scan'}
              </span>
              {insight?.confidence != null && (
                <span className="text-xs text-emerald-900/70">Confidence {insight.confidence}%</span>
              )}
            </div>
            <div className="text-xs uppercase tracking-[0.3em] text-emerald-500/70">Insights</div>
          </header>

          <p className="mt-3 text-sm leading-relaxed text-emerald-900/80 min-h-[2.75rem]">
            {insight?.description || 'Position the camera close to the affected leaf; keep it steady for sharper detection.'}
          </p>

          <div className="mt-4 grid gap-3">
            {(insight?.suggestions || ['Keep the camera steady and ensure proper lighting for best results.']).map((tip, idx)=>(
              <div key={idx} className="group flex items-start gap-3 rounded-2xl border border-emerald-100/70 bg-emerald-50/60 px-3 py-2 text-sm text-emerald-900/85 shadow-sm transition hover:border-emerald-200 hover:bg-white">
                <span className="mt-0.5 inline-flex h-2 w-2 rounded-full bg-emerald-500 group-hover:bg-emerald-600" />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
