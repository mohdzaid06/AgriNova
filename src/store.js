import { create } from 'zustand'

function loadHistory(){
  try {
    const raw = localStorage.getItem('history_items')
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter(item => item?.type === 'plan') : []
  } catch {
    return []
  }
}

const useStore = create((set, get) => ({
  inputs: {
    area: 1,
    soil: 'loam',
    rainfall: 'moderate',
    climate: 'tropical',
    investment: 'medium',
    locationName: '',
    state: '',
    latitude: null,
    longitude: null
  },
  recommendations: { trees: [], crops: [], patterns: [] },
  layout: { grid: [], legend: {} },
  economic: { cost: 0, yield: 0, incomeYearly: [], roi: 0 },
  uiLang: 'en',
  history: loadHistory(),
  setInputs: (inputs) => set({ inputs }),
  setRecommendations: (recommendations) => set({ recommendations }),
  setLayout: (layout) => set({ layout }),
  setEconomic: (economic) => set({ economic }),
  setUiLang: (uiLang) => set({ uiLang }),
  addHistory: (item) => set(() => {
    if (item?.type !== 'plan') return {}
    const list = [ { id: crypto.randomUUID?.() || String(Date.now()), ...item }, ...get().history ]
      .filter(entry => entry?.type === 'plan')
      .slice(0, 200)
    try { localStorage.setItem('history_items', JSON.stringify(list)) } catch {}
    return { history: list }
  }),
  clearHistory: () => set(() => { try { localStorage.removeItem('history_items') } catch {}; return { history: [] }})
}))

export default useStore
