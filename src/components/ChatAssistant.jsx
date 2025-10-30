import { useEffect, useRef, useState } from 'react'
import { t, getLang } from '../i18n.js'

export default function ChatAssistant({ mode = 'popover', open: controlledOpen = false, onClose }){
  const isSidebar = mode === 'sidebar'
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [a, setA] = useState('')
  const [loading, setLoading] = useState(false)
  const [listening, setListening] = useState(false)
  const synthRef = useRef(typeof window !== 'undefined' ? window.speechSynthesis : null)
  const recRef = useRef(null)
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY || ''

  const visible = isSidebar ? controlledOpen : open

  function pickIndianVoice(lang){
    const synth = synthRef.current
    if (!synth) return null
    const voices = synth.getVoices() || []
    const langPref = (
      lang === 'hi' ? 'hi-IN' :
      lang === 'kn' ? 'kn-IN' :
      lang === 'ta' ? 'ta-IN' :
      lang === 'te' ? 'te-IN' :
      'en-IN'
    )
    return (
      voices.find(v=> v.lang === langPref) ||
      voices.find(v=> (v.lang||'').includes('IN')) ||
      voices.find(v=> /India|Indian/i.test(v.name)) ||
      voices.find(v=> (v.lang||'').startsWith('en-')) ||
      voices[0] || null
    )
  }

  function speak(text){
    if (!synthRef.current) return
    const utter = new SpeechSynthesisUtterance(text)
    const lang = getLang()
    if (lang === 'hi') utter.lang = 'hi-IN'
    if (lang === 'kn') utter.lang = 'kn-IN'
    if (lang === 'ta') utter.lang = 'ta-IN'
    if (lang === 'te') utter.lang = 'te-IN'
    const voice = pickIndianVoice(lang)
    if (voice) utter.voice = voice
    synthRef.current.cancel()
    synthRef.current.speak(utter)
  }

  async function ask(){
    setLoading(true)
    setA('')
    try{
      let answer = ''
      if (apiKey) {
        const res = await fetch('https://api.openai.com/v1/chat/completions',{
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: 'You are a helpful farming advisor for sustainable multi-cropping and agroforestry. Use simple words.' },
              { role: 'user', content: q }
            ]
          })
        })
        if (!res.ok) throw new Error('API error')
        const data = await res.json()
        answer = data?.choices?.[0]?.message?.content || ''
      } else {
        answer = 'Enter your OpenAI API key to get AI answers. Tip: Ask about crops, spacing, rainfall timing, or intercropping.'
      }
      setA(answer)
      speak(answer)
    } catch(err){
      setA('Unable to get answer right now. Please try again later.')
    } finally{
      setLoading(false)
    }
  }

  function startVoice(){
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { alert('Speech recognition not supported on this browser.'); return }
    if (window.isSecureContext === false) { alert('Voice needs a secure context (https).'); }
    const rec = new SR()
    const L = getLang()
    rec.lang = L==='hi' ? 'hi-IN' : L==='kn' ? 'kn-IN' : L==='ta' ? 'ta-IN' : L==='te' ? 'te-IN' : 'en-US'
    rec.interimResults = true
    try { rec.continuous = true } catch {}
    rec.onresult = (e)=>{
      const res = e.results
      if (!res || !res.length) return
      const idx = res.length - 1
      const text = res[idx][0].transcript
      setQ(text)
    }
    rec.onerror = ()=>{ setListening(false) }
    rec.onend = ()=>{ recRef.current = null; setListening(false) }
    recRef.current = rec
    setListening(true)
    rec.start()
  }

  function openWhatsApp(){
    const num = '+18334363285'
    const text = encodeURIComponent(q || 'Hello, I need help with agroforestry planning.')
    window.open(`https://wa.me/${num.replace('+','')}?text=${text}`, '_blank')
  }

  function stopAllAudio(){
    try { synthRef.current?.cancel() } catch {}
    try { recRef.current?.stop?.() } catch {}
    setListening(false)
    setQ('')
    setA('')
    setLoading(false)
  }

  function closeAssistant(){
    stopAllAudio()
    if (isSidebar){
      onClose?.()
    } else {
      setOpen(false)
    }
  }

  useEffect(()=>{
    if (isSidebar && !controlledOpen){
      stopAllAudio()
    }
  }, [isSidebar, controlledOpen])

  const statusLabel = listening
    ? (t('listening') || 'Listening…')
    : loading
      ? (t('thinking') || 'Preparing advice…')
      : (t('readyToHelp') || 'Ready to help')

  const statusTone = listening
    ? 'border-emerald-200 bg-emerald-100 text-emerald-700'
    : loading
      ? 'border-amber-200 bg-amber-100 text-amber-700'
      : 'border-sky-200 bg-sky-100 text-sky-700'

  const content = (
    <div className={`${isSidebar ? 'flex h-full' : 'absolute right-0 top-full mt-3 w-80 sm:w-[420px] z-30'}`}>
      <div className={`flex w-full flex-col gap-5 rounded-3xl border border-emerald-200/70 bg-white/95 p-5 text-emerald-900 shadow-[0_30px_60px_-40px_rgba(16,185,129,0.6)] backdrop-blur-xl ${isSidebar ? 'h-full' : ''}`}>
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-xl text-white shadow-inner shadow-emerald-200">🤖</div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
                {t('assistantName')}
              </p>
              <p className="text-lg font-semibold text-emerald-900">
                {t('assistantTagline') || 'Your farm companion'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium ${statusTone}`}>
              <span className="h-2 w-2 rounded-full bg-current" aria-hidden></span>
              {statusLabel}
            </span>
            {isSidebar && (
              <button
                onClick={closeAssistant}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 text-sm text-emerald-600 transition hover:border-emerald-300 hover:bg-emerald-50"
                aria-label={t('close') || 'Close'}
              >
                ✕
              </button>
            )}
          </div>
        </header>

        <div className={`flex-1 overflow-hidden rounded-2xl border border-emerald-100/80 bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/70 ${isSidebar ? 'min-h-[320px]' : 'max-h-60'}`}>
          <div className="flex h-full flex-col gap-3 overflow-y-auto p-4">
            {q ? (
              <div className="self-end max-w-[85%] rounded-2xl rounded-br-sm bg-emerald-500 px-3 py-2 text-[13px] leading-relaxed text-white shadow">
                {q}
              </div>
            ) : null}

            {loading ? (
              <div className="self-start max-w-[85%] rounded-2xl rounded-bl-sm border border-emerald-200 bg-white/90 px-3 py-2 text-sm text-emerald-700 shadow-sm">
                {t('thinking') || 'Thinking…'}
              </div>
            ) : a ? (
              <div className="self-start max-w-[85%] whitespace-pre-line rounded-2xl rounded-bl-sm border border-emerald-200 bg-white/90 px-3 py-2 text-sm text-emerald-800 shadow-sm">
                {a}
              </div>
            ) : (
              <div className="text-sm text-emerald-700/80">
                {t('assistantPrompt') || 'Ask about crop planning, intercropping, rainfall timing, or market trends.'}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-end gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-2xl border border-emerald-200 bg-white px-3 py-2 shadow-sm transition focus-within:border-emerald-400">
              <input
                className="flex-1 bg-transparent text-sm text-emerald-900 placeholder:text-emerald-600/60 outline-none"
                placeholder={t('assistantPlaceholder') || 'Ask your question…'}
                value={q}
                onChange={(e)=>setQ(e.target.value)}
              />
              <button
                onClick={startVoice}
                title={t('voiceInput') || 'Voice input'}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border text-base transition ${listening ? 'border-emerald-400 bg-emerald-50 text-emerald-600 shadow-inner' : 'border-emerald-200 bg-emerald-100/60 text-emerald-500 hover:border-emerald-300 hover:bg-emerald-100'}`}
              >
                🎤
              </button>
              <button
                onClick={ask}
                disabled={loading || !q}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600 disabled:opacity-60"
              >
                ➤
              </button>
            </div>
            <button
              onClick={stopAllAudio}
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-xl border border-emerald-200 px-3 text-sm font-medium text-emerald-700 transition hover:border-emerald-300 hover:bg-emerald-50"
            >
              {t('stopSpeech')}
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-emerald-600/80">
              {t('assistantHint') || 'Tip: Mention your crop, acreage, rainfall window, or preferred season for tailored advice.'}
            </div>
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366] px-3 py-2 text-xs font-semibold text-white shadow transition hover:brightness-95 active:scale-95"
            >
              <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M19.11 17.29c-.29-.14-1.7-.83-1.96-.92-.26-.1-.45-.14-.64.14-.19.29-.74.92-.91 1.12-.17.19-.34.22-.63.07-.29-.14-1.21-.45-2.3-1.44-.85-.76-1.43-1.7-1.6-1.98-.17-.29-.02-.45.12-.59.12-.12.29-.31.43-.46.14-.14.19-.24.29-.41.1-.19.05-.34-.02-.48-.07-.14-.64-1.54-.88-2.11-.23-.56-.47-.49-.64-.49-.17 0-.34-.02-.53-.02-.19 0-.48.07-.74.34-.26.29-1 1-1 2.43s1.02 2.82 1.16 3.02c.14.19 2 3.06 4.84 4.29.68.29 1.21.46 1.62.59.68.22 1.3.19 1.79.12.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.25.17-1.36-.07-.12-.26-.19-.55-.34z"/><path d="M26.84 5.16C24.14 2.45 20.68 1 17 1 9.83 1 4 6.83 4 14c0 2.45.67 4.83 1.95 6.92L4 27.5l6.72-1.77C12.71 26.57 14.83 27 17 27c7.17 0 13-5.83 13-13 0-3.68-1.45-7.14-3.16-8.84zM17 24.91c-2.04 0-4.03-.55-5.77-1.59l-.41-.24-3.99 1.05 1.06-3.89-.26-.4C6.56 18.01 6.09 16.04 6.09 14c0-6.03 4.88-10.91 10.91-10.91 2.9 0 5.63 1.13 7.68 3.18 2.05 2.05 3.18 4.78 3.18 7.68 0 6.03-4.88 10.91-10.91 10.91z"/></svg>
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  if (isSidebar){
    return visible ? (
      <div className="h-full flex flex-col">
        {content}
      </div>
    ) : null
  }

  const toggle = () => {
    if (visible){
      closeAssistant()
    } else {
      setOpen(true)
    }
  }

  return (
    <div className="relative">
      <button onClick={toggle} title={t('assistantName')} className="px-3 py-1 rounded border bg-white text-emerald-700 border-emerald-300">🤖</button>
      {visible && content}
    </div>
  )
}
