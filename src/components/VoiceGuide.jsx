import { useEffect, useRef, useState } from 'react'

export default function VoiceGuide(){
  const [enabled, setEnabled] = useState(false)
  const synthRef = useRef(typeof window !== 'undefined' ? window.speechSynthesis : null)

  useEffect(()=>{
    if (!enabled || !synthRef.current) return
    const utter = new SpeechSynthesisUtterance('Welcome to SasyaYojana. Fill land details and tap Generate Plan.')
    synthRef.current.cancel()
    synthRef.current.speak(utter)
  }, [enabled])

  return (
    <button onClick={()=>setEnabled((v)=>!v)} aria-pressed={enabled} title="Voice" className={`px-3 py-1 rounded border ${enabled? 'bg-emerald-600 text-white border-emerald-600':'bg-white text-emerald-700 border-emerald-300'}`}>
      🎙
    </button>
  )
}
