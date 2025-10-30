import useStore from '../store.js'
import { t } from '../i18n.js'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const { recommendations } = useStore()
  const { trees=[], crops=[], patterns=[] } = recommendations
  return (
    <div className="relative overflow-hidden rounded-3xl border border-emerald-300/40 bg-white/30 backdrop-blur-xl shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/10 via-cyan-200/10 to-teal-200/10"></div>
      <div className="relative p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-500 text-white shadow">✨</span>
            <h2 className="text-lg font-semibold text-emerald-900 tracking-tight">AI Recommendations</h2>
          </div>
        </div>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}
            className="relative rounded-2xl border border-emerald-200/60 bg-white/60 shadow-xl p-4">
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-emerald-400/20 via-cyan-400/20 to-teal-400/20 blur-sm pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2 text-emerald-900">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white shadow">🌳</span>
                <div className="font-semibold">{t('trees')}</div>
              </div>
              <ul className="text-sm text-emerald-900/90 space-y-1">
                {trees.map((x,i)=>(<li key={i} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> {x}</li>))}
              </ul>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: 0.05 }}
            className="relative rounded-2xl border border-emerald-200/60 bg-white/60 shadow-xl p-4">
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-emerald-400/20 via-cyan-400/20 to-teal-400/20 blur-sm pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2 text-emerald-900">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white shadow">🌾</span>
                <div className="font-semibold">{t('crops')}</div>
              </div>
              <ul className="text-sm text-emerald-900/90 space-y-1">
                {crops.map((x,i)=>(<li key={i} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> {x}</li>))}
              </ul>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-2xl border border-emerald-200/60 bg-white/60 shadow-xl p-4">
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-emerald-400/20 via-cyan-400/20 to-teal-400/20 blur-sm pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2 text-emerald-900">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white shadow">🌱</span>
                <div className="font-semibold">{t('patterns')}</div>
              </div>
              <p className="text-xs text-emerald-900/70 mb-2">{t('patternsExplanation')}</p>
              <ul className="text-sm text-emerald-900/90 space-y-1">
                {patterns.map((x,i)=>(<li key={i} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> {x}</li>))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
