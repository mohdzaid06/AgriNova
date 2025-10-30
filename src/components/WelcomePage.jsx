import { useEffect, useRef, useState } from 'react'

// Lightweight animated welcome page with optional Lottie loader (via CDN)
// Runs once per session using localStorage('welcome_seen')
export default function WelcomePage({ onDone }){
  const containerRef = useRef(null)
  const [animLoaded, setAnimLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(()=>{
    let cancelled = false
    const run = async ()=>{
      try{
        // Attempt to load lottie-web from CDN only if needed
        const scriptId = 'lottie-web-cdn'
        if (!document.getElementById(scriptId)){
          await new Promise((resolve, reject)=>{
            const s = document.createElement('script')
            s.id = scriptId
            s.src = 'https://unpkg.com/lottie-web/build/player/lottie.min.js'
            s.async = true
            s.onload = resolve
            s.onerror = reject
            document.body.appendChild(s)
          })
        }
        // If available, try to load a JSON anim path (optionally set globally)
        const animUrl = window.WELCOME_ANIM_URL || '/welcome.json'
        const res = await fetch(animUrl, { cache: 'force-cache' })
        if (!res.ok) throw new Error('anim fetch fail')
        const json = await res.json()
        if (cancelled) return
        if (window.lottie && containerRef.current){
          window.lottie.loadAnimation({
            container: containerRef.current,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            animationData: json,
          })
          setAnimLoaded(true)
        }
      }catch{
        setFailed(true)
      }
    }
    run()
    return ()=>{ cancelled = true }
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-emerald-600 via-emerald-500 to-amber-400 text-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -left-10 h-40 w-40 rounded-full bg-white/20 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
      </div>
      <div className="relative w-full max-w-xl mx-auto px-6">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-48 h-48 rounded-2xl bg-white/15 border border-white/30 backdrop-blur flex items-center justify-center overflow-hidden shadow-xl">
            <div ref={containerRef} className="w-full h-full" aria-hidden={!animLoaded}></div>
            {(!animLoaded || failed) && (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <div className="text-5xl">🌱</div>
                <div className="mt-2 text-white/90">SasyaYojana</div>
                <div className="mt-2 text-xs text-white/80 animate-pulse">Loading…</div>
              </div>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold drop-shadow-sm">Welcome to SasyaYojana</h1>
          <p className="text-white/90 text-sm sm:text-base max-w-md">Plan smarter farms with AI assistance, layout planning, and satellite-driven insights.</p>
          <div className="flex items-center gap-3 mt-2">
            <button onClick={onDone} className="rounded-full bg-white text-emerald-700 px-5 py-2 font-semibold shadow hover:brightness-95 active:scale-95 transition">Get Started</button>
            <span className="text-white/90 text-xs">or wait a moment…</span>
          </div>
        </div>
      </div>
    </div>
  )
}
