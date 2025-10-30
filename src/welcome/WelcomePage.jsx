import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CloudRain, Leaf, MapPin, Mic, MessageCircle, Sparkles, Sprout, Tractor, TrendingUp, Users, Smartphone, BookOpen, CheckCircle } from 'lucide-react'

const SHOW_ONCE_PER_SESSION = false
const STORAGE_KEY = 'welcome_seen_session'

function PrimaryButton({ children, className = '', ...props }){
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-500/30 transition hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

function OutlineButton({ children, className = '', ...props }){
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-green-600 px-6 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

const LogoBadge = () => (
  <div className="relative h-10 w-10 shrink-0">
    <span className="absolute inset-0 rounded-full border border-emerald-200/40" />
    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 via-lime-300 to-sky-400 opacity-60 animate-[spin_10s_linear_infinite]" />
    <span className="absolute inset-1 rounded-full bg-[#052515] blur-md opacity-85" />
    <span className="absolute inset-0 flex items-center justify-center animate-[spin_6s_linear_infinite]">
      <span className="h-2 w-2 translate-x-5 rounded-full bg-lime-300 shadow-[0_0_10px_rgba(190,255,200,0.9)]" />
    </span>
    <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#0f3c29] via-[#0f5133] to-[#1d7a49] text-lime-200 font-semibold tracking-[0.18em] shadow-lg shadow-emerald-900/50 animate-floaty text-sm">
      <span className="absolute inset-0 rounded-full border border-lime-200/40" />
      <span className="absolute inset-1.5 rounded-full bg-gradient-to-br from-emerald-500/30 to-transparent blur" />
      <span className="relative">AN</span>
    </span>
  </div>
)

function HeaderBar({ onOpenAuth, onContinue, existingUser }){
  const languages = useMemo(()=>[
    'English','हिंदी','मराठी','தமிழ்','తెలుగు','বাংলা'
  ],[])
  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-green-100">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <LogoBadge />
          <div>
            <div className="font-semibold text-gray-900">AgriNova</div>
            <div className="text-xs text-gray-500">AI Farm Companion</div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-700">
          <div className="hidden items-center gap-2 rounded-lg border border-green-100 px-3 py-1.5 shadow-sm sm:flex">
            <Sparkles className="h-4 w-4 text-green-600" />
            <span>AI boosting farm yields</span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <CloudRain className="h-4 w-4 text-green-600" />
            <span className="text-gray-600">Live weather</span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Users className="h-4 w-4 text-green-600" />
            <span className="text-gray-600">10k+ farmers</span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Sprout className="h-4 w-4 text-green-600" />
            <span className="text-gray-600">{languages[0]}</span>
          </div>
          {existingUser ? (
            <div className="flex items-center gap-2">
              <OutlineButton className="hidden sm:inline-flex" onClick={onOpenAuth}>Switch Account</OutlineButton>
              <PrimaryButton onClick={onContinue}>Go to Dashboard</PrimaryButton>
            </div>
          ) : (
            <PrimaryButton onClick={onOpenAuth}>Login</PrimaryButton>
          )}
        </div>
      </div>
    </header>
  )
}

function Hero({ onStart, existingUser }){
  return (
    <section className="relative flex min-h-[70vh] flex-col justify-center overflow-hidden bg-gradient-to-b from-sky-100 via-green-50 to-yellow-50">
      <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <div className="absolute -top-32 right-10 h-48 w-48 rounded-full bg-amber-200 blur-3xl opacity-60" />
        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-green-200 blur-3xl opacity-60" />
      </motion.div>
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-24 sm:px-6 lg:flex-row lg:items-center lg:gap-12">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-green-800">
            <Sparkles className="h-4 w-4" />
            <span>AI-powered sustainable farming</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-4 text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            AgriNova — Plan, grow, and prosper with intelligent farm insights.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-4 text-lg leading-relaxed text-gray-700 sm:text-xl">
            Get crop suggestions, satellite-guided layouts, weather-aware scheduling, and an AI assistant in your language.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton onClick={onStart}>
              {existingUser ? 'Continue to Dashboard' : 'Start Your Journey'}
              <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
            <OutlineButton onClick={onStart}>{existingUser ? 'Open Dashboard' : 'Explore Dashboard'}</OutlineButton>
          </motion.div>
        </div>
        <div className="grid w-full max-w-xl grid-cols-2 gap-4">
          {['Crop rotation plans','Seasonal rainfall alerts','Fertilizer optimization','Community best practices'].map((item, idx)=>(
            <motion.div key={item} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }} className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-green-600 text-white shadow"><Sprout className="h-5 w-5" /></div>
              <p className="text-sm text-gray-700">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features(){
  const cards = [
    { title: 'Crop recommendations', description: 'AI selects profitable crops for your soil, climate, and market demand.', icon: <Sprout className="h-7 w-7" />, image: 'https://images.unsplash.com/photo-1713952160156-bb59cac789a9?auto=format&fit=crop&w=960&q=80', gradient: 'from-green-500 to-emerald-600' },
    { title: 'Weather intelligence', description: 'Plan sowing, irrigation, and harvest with hyperlocal forecasts.', icon: <CloudRain className="h-7 w-7" />, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=960&q=80', gradient: 'from-sky-500 to-blue-600' },
    { title: 'Land use planning', description: 'Design multi-crop layouts, buffer zones, and tree borders effortlessly.', icon: <MapPin className="h-7 w-7" />, image: 'https://images.unsplash.com/photo-1449452198679-05c7fd30f416?auto=format&fit=crop&w=960&q=80', gradient: 'from-amber-500 to-orange-600' },
    { title: 'Smart farming tools', description: 'Access modern equipment guides and farm record templates.', icon: <Tractor className="h-7 w-7" />, image: 'https://images.unsplash.com/photo-1509094361400-1083be5a9e09?auto=format&fit=crop&w=960&q=80', gradient: 'from-lime-500 to-green-600' },
  ]
  const highlights = [
    { icon: <TrendingUp className="h-5 w-5" />, title: 'Yield optimisation', description: 'Smart rotation and precision inputs improve output.' },
    { icon: <Users className="h-5 w-5" />, title: 'Farmer community', description: 'Share learnings with 10,000+ growers across India.' },
    { icon: <Smartphone className="h-5 w-5" />, title: 'Mobile first', description: 'Use AgriNova on any phone, even offline-ready.' },
    { icon: <Leaf className="h-5 w-5" />, title: 'Sustainable practices', description: 'Adopt regenerative techniques and soil health tips.' }
  ]
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-green-700">
            <Sparkles className="h-4 w-4" />
            <span>Platform features</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
            Everything you need for modern farming success
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="mx-auto mt-4 max-w-3xl text-base text-gray-600 sm:text-lg">
            Our AI platform guides you from land preparation to marketing, ensuring each acre maximises returns while staying sustainable.
          </motion.p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((card, idx)=>(
            <motion.div key={card.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.12 }} className="overflow-hidden rounded-3xl border border-green-100/60 bg-white shadow-lg">
              <div className="relative aspect-[4/3] overflow-hidden">
                <motion.img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <motion.div className={`absolute right-4 top-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-br ${card.gradient} p-3 text-white shadow-xl`} whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                  {card.icon}
                </motion.div>
              </div>
              <div className="space-y-2 px-6 py-6">
                <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                <p className="text-sm text-gray-600">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item)=>(
            <div key={item.title} className="rounded-2xl bg-white/80 p-6 text-center shadow border border-green-100/60">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">{item.icon}</div>
              <h4 className="text-base font-semibold text-gray-900">{item.title}</h4>
              <p className="mt-2 text-sm text-gray-600">{item.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function VoiceAssistant(){
  const prompts = ['What crops suit red soil in monsoon?','Plan irrigation for next 7 days','Suggest intercrops for mango orchard','How to improve soil organic carbon?']
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-sky-50 py-20">
      <div className="absolute inset-0">
        <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-emerald-200 blur-3xl opacity-30" />
        <div className="absolute right-0 bottom-10 h-48 w-48 rounded-full bg-sky-200 blur-3xl opacity-40" />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-blue-800">
            <Sparkles className="h-4 w-4" />
            <span>Voice AI assistant</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
            Ask, listen, and get instant guidance in your language
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
            The SasyaYojana assistant answers questions about crop care, weather, and markets. Tap the mic, speak, and follow recommended actions.
          </motion.p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="rounded-3xl border border-green-100/60 bg-white p-8 shadow-xl">
            <div className="flex flex-col items-center gap-6">
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-green-600 text-white shadow-2xl">
                <Mic className="h-14 w-14" />
                <motion.span className="absolute flex h-36 w-36 items-center justify-center rounded-full border-2 border-green-400/50" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }} />
              </div>
              <p className="max-w-md text-center text-sm text-gray-600">"Tell me the best cropping plan for 2 acres in Koppal with medium black soil." — The assistant responds with seed varieties, spacing, fertigation, and alerts.</p>
              <div className="grid w-full gap-3 sm:grid-cols-2">
                {prompts.map(p => (
                  <div key={p} className="flex items-start gap-3 rounded-2xl border border-green-100 bg-green-50/60 p-4 text-sm text-gray-700">
                    <MessageCircle className="mt-1 h-4 w-4 text-green-600" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="rounded-3xl bg-white p-6 shadow-lg border border-green-100/60">
            <h3 className="text-lg font-semibold text-gray-900">AI suggestions you can trust</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 text-emerald-600" /> Local language responses with technical accuracy.</li>
              <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 text-emerald-600" /> Cross-verifies with government advisories.</li>
              <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 text-emerald-600" /> Suggests next steps you can send to labour via WhatsApp.</li>
              <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 text-emerald-600" /> Integrates with drone maps and soil lab data.</li>
            </ul>
            <PrimaryButton className="mt-6 w-full" onClick={()=>{}}>Try the AI Assistant</PrimaryButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function CTA({ onStart, existingUser }){
  const stats = [
    { label: 'Active farmers', value: '10,000+' },
    { label: 'Success rate', value: '95%' },
    { label: 'Supported crops', value: '50+' },
    { label: 'AI support', value: '24/7' },
  ]
  const perks = [
    { icon: <Smartphone className="h-4 w-4" />, text: 'Mobile app for iOS & Android' },
    { icon: <CloudRain className="h-4 w-4" />, text: 'Real-time weather & irrigation tips' },
    { icon: <Users className="h-4 w-4" />, text: 'Community mentoring groups' },
    { icon: <BookOpen className="h-4 w-4" />, text: 'Free learning videos & guides' },
  ]
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 py-20">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-10 h-48 w-48 rounded-full bg-orange-200 blur-3xl opacity-30" />
        <div className="absolute right-0 bottom-10 h-48 w-48 rounded-full bg-yellow-200 blur-3xl opacity-30" />
      </div>
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-4">
          <h2 className="text-3xl font-semibold text-emerald-900 sm:text-4xl">Ready to transform your farm?</h2>
          <p className="text-base text-emerald-800 sm:text-lg">AgriNova blends agronomy science, satellite imagery, and local wisdom to craft personalised farm plans. No credit card, no hidden fees—just smarter decisions every season.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {perks.map(perk => (
              <div key={perk.text} className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm text-emerald-900 shadow-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">{perk.icon}</span>
                <span>{perk.text}</span>
              </div>
            ))}
          </div>
          <PrimaryButton className="mt-4" onClick={onStart}>{existingUser ? 'Continue to Dashboard' : 'Start with AgriNova'}<ArrowRight className="h-4 w-4" /></PrimaryButton>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-xl">
          <h3 className="text-lg font-semibold text-emerald-900">Proof from farmers</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {stats.map(stat => (
              <div key={stat.label} className="rounded-2xl bg-emerald-50/80 p-4 text-center text-emerald-900 shadow-sm">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs uppercase tracking-wide text-emerald-700/80">{stat.label}</div>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-3 text-sm text-emerald-900">
            <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 text-emerald-600" /> 30% yield uplift on average in first season.</li>
            <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 text-emerald-600" /> Personalised crop calendars synced with rainfall.</li>
            <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 text-emerald-600" /> SOS alerts for pest/disease outbreaks in your region.</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

function Footer(){
  const columns = [
    { title: 'Quick links', items: ['About us','How it works','Success stories','Pricing','Farmer blog'] },
    { title: 'Resources', items: ['Help center','Community','Video tutorials','API documentation','Mobile app'] },
    { title: 'Contact', items: ['support@sasyayojana.com','+91 93456 78900','Agricultural Innovation Hub, Bengaluru'] },
  ]
  return (
    <footer className="bg-emerald-950 text-emerald-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-[1fr_2fr] sm:px-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <LogoBadge />
            AgriNova
          </div>
          <p className="text-sm text-emerald-200">Empowering smallholder farmers with AI-powered guidance, climate resilience strategies, and financial insights tailored to their land.</p>
          <div className="flex gap-3 text-xl text-emerald-200"><span aria-hidden>🌾</span><span aria-hidden>🚜</span><span aria-hidden>🛰️</span><span aria-hidden>💧</span></div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map(col => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-emerald-50">{col.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-emerald-200">
                {col.items.map(it => (<li key={it}>{it}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-emerald-900/60 py-6 text-center text-xs text-emerald-400"> 2025 AgriNova. Made with ❤️ for farmers.</div>
    </footer>
  )
}

export default function WelcomePage(){
  const navigate = useNavigate()
  const [showAuth, setShowAuth] = useState(false)
  const [tab, setTab] = useState('login') // 'login' | 'create'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [existingUser, setExistingUser] = useState(null)

  useEffect(()=>{
    try {
      const raw = localStorage.getItem('auth_user')
      if (raw){
        const parsed = JSON.parse(raw)
        if (parsed?.loggedIn){
          setExistingUser(parsed)
          return
        }
      }
    } catch {}
    setExistingUser(null)
  }, [])

  const handleStart = () => {
    if (existingUser?.loggedIn){
      if (SHOW_ONCE_PER_SESSION){ try { sessionStorage.setItem(STORAGE_KEY, '1') } catch {} }
      navigate('/dashboard')
      return
    }
    setShowAuth(true)
  }

  const handleContinue = () => {
    if (SHOW_ONCE_PER_SESSION){ try { sessionStorage.setItem(STORAGE_KEY, '1') } catch {} }
    navigate('/dashboard')
  }

  // Prefetch dashboard chunk when browser is idle
  useEffect(()=>{
    const prefetch = () => { import('../App.jsx').catch(()=>{}) }
    if ('requestIdleCallback' in window){
      // @ts-ignore
      window.requestIdleCallback(prefetch)
    } else {
      setTimeout(prefetch, 1200)
    }
  }, [])

  return (
    <div className="bg-white text-gray-900">
      <HeaderBar onOpenAuth={()=>setShowAuth(true)} onContinue={handleContinue} existingUser={Boolean(existingUser?.loggedIn)} />
      <Hero onStart={handleStart} existingUser={Boolean(existingUser?.loggedIn)} />
      <Features />
      <VoiceAssistant />
      <CTA onStart={handleStart} existingUser={Boolean(existingUser?.loggedIn)} />
      <Footer />

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuth && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/40" onClick={()=>setShowAuth(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-emerald-200 bg-gradient-to-br from-white/90 to-emerald-50/70 backdrop-blur shadow-2xl"
            >
              <div className="p-5 border-b border-emerald-100 flex items-center justify-between">
                <div className="font-semibold text-emerald-900">Welcome to AgriNova</div>
                <button onClick={()=>setShowAuth(false)} className="rounded-full border border-emerald-200 bg-white px-2 py-1 text-sm text-emerald-700 hover:bg-emerald-50">✕</button>
              </div>
              <div className="px-5 pt-4">
                <div className="mb-4 inline-flex rounded-full bg-emerald-100 p-1">
                  <button onClick={()=>setTab('login')} className={`px-3 py-1 text-sm rounded-full transition ${tab==='login'?'bg-white text-emerald-700 shadow':'text-emerald-700/80'}`}>Login</button>
                  <button onClick={()=>setTab('create')} className={`px-3 py-1 text-sm rounded-full transition ${tab==='create'?'bg-white text-emerald-700 shadow':'text-emerald-700/80'}`}>Create Account</button>
                </div>

                {tab==='create' && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-emerald-800">Name</label>
                      <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="text-xs text-emerald-800">Email</label>
                      <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="text-xs text-emerald-800">Password</label>
                      <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400" placeholder="••••••••" />
                    </div>
                  </div>
                )}

                {tab==='login' && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-emerald-800">Email</label>
                      <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="text-xs text-emerald-800">Password</label>
                      <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400" placeholder="••••••••" />
                    </div>
                  </div>
                )}

                <div className="py-5">
                  <button onClick={()=>{
                    if (tab==='create'){
                      const u = { name: name || 'Farmer', email, loggedIn: true }
                      try { localStorage.setItem('auth_user', JSON.stringify(u)) } catch {}
                      navigate('/dashboard')
                      return
                    }
                    // login flow: accept any non-empty
                    if (email && password){
                      let u = { name: 'Farmer', email, loggedIn: true }
                      try {
                        const raw = localStorage.getItem('auth_user')
                        if (raw){ const prev = JSON.parse(raw); if (prev?.name) u.name = prev.name }
                        localStorage.setItem('auth_user', JSON.stringify(u))
                      } catch {}
                      navigate('/dashboard')
                    }
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 px-4 py-2.5 font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:from-emerald-700 hover:to-emerald-800">
                    {tab==='create' ? 'Create Account' : 'Login'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
