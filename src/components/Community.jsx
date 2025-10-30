import { useEffect, useMemo, useRef, useState } from 'react'
import { t } from '../i18n.js'

const CATEGORIES = ['crops', 'weather', 'livestock', 'soil', 'market', 'equipment']

const currentUser = {
  username: 'Farmer_Kiran',
  region: 'Maharashtra',
  avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=FK&backgroundType=gradientLinear&radius=50'
}

const initialPosts = [
  {
    id: 'p1',
    author: { username: 'Anita', region: 'Punjab', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=AP&radius=50' },
    category: 'crops',
    title: 'Best time to sow wheat?',
    content: 'Looking for advice on ideal sowing window and seed treatment in subtropical climate.',
    images: [],
    likes: 12,
    createdAt: Date.now() - 1000*60*60*24*2,
    comments: [
      { id: 'c1', author: { username: 'Ravi', region: 'UP', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=RU&radius=50' }, content: 'Late Oct to mid-Nov works great in the plains. Treat seeds with fungicide.', createdAt: Date.now() - 1000*60*60*24, likes: 4 },
    ]
  },
  {
    id: 'p2',
    author: { username: 'Meera', region: 'Karnataka', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=MK&radius=50' },
    category: 'weather',
    title: 'Heavy rain alert next week',
    content: 'How to protect banana plants from strong winds and heavy rainfall?',
    images: [],
    likes: 7,
    createdAt: Date.now() - 1000*60*60*15,
    comments: [
      { id: 'c2', author: { username: 'Vikas', region: 'Kerala', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=VK&radius=50' }, content: 'Use staking, remove old leaves, and ensure drainage.', createdAt: Date.now() - 1000*60*60*8, likes: 3 },
    ]
  },
  {
    id: 'p3',
    author: { username: 'Sita', region: 'Maharashtra', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SM&radius=50' },
    category: 'livestock',
    title: 'Green fodder mix for dairy',
    content: 'Recommendations for balanced fodder to improve milk yield in semi-arid zone.',
    images: [],
    likes: 5,
    createdAt: Date.now() - 1000*60*60*6,
    comments: []
  }
]

function formatTime(ts){
  const d = new Date(ts)
  return d.toLocaleString()
}

function useLocalState(key, defaultValue){
  const [val, setVal] = useState(()=>{
    try{ const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : defaultValue } catch{ return defaultValue }
  })
  useEffect(()=>{ try{ localStorage.setItem(key, JSON.stringify(val)) } catch{} }, [key, val])
  return [val, setVal]
}

export default function Community(){
  const [posts, setPosts] = useLocalState('community_posts', initialPosts)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [notifications, setNotifications] = useLocalState('community_notifications', [])

  const [draft, setDraft] = useState({ title: '', category: 'crops', content: '', images: [] })
  const fileInputRef = useRef(null)
  const [suggestions, setSuggestions] = useState([])
  const [listening, setListening] = useState(false)

  // Search & filter
  const filtered = useMemo(()=>{
    const q = query.trim().toLowerCase()
    return posts.filter(p => {
      const catOk = category === 'all' || p.category === category
      if (!q) return catOk
      const blob = [p.title, p.content, p.author?.username, p.author?.region].join(' ').toLowerCase()
      return catOk && blob.includes(q)
    })
  }, [posts, query, category])

  // AI-like suggestions for similar posts (simple keyword match)
  useEffect(()=>{
    const text = `${draft.title} ${draft.content}`.toLowerCase().trim()
    if (!text) { setSuggestions([]); return }
    const words = Array.from(new Set(text.split(/[^a-zA-Z0-9]+/).filter(Boolean)))
    const scored = posts.map(p=>{
      const tokens = [p.title, p.content].join(' ').toLowerCase().split(/[^a-zA-Z0-9]+/)
      const score = words.reduce((s,w)=> s + (tokens.includes(w) ? 1 : 0), 0)
      return { p, score }
    }).filter(x=>x.score>0).sort((a,b)=> b.score - a.score).slice(0,3).map(x=>x.p)
    setSuggestions(scored)
  }, [draft.title, draft.content, posts])

  function handleLikePost(id){
    setPosts(prev => prev.map(p => p.id===id ? { ...p, likes: p.likes+1 } : p))
  }

  function handleLikeComment(pid, cid){
    setPosts(prev => prev.map(p => p.id!==pid ? p : { ...p, comments: p.comments.map(c=> c.id!==cid? c : { ...c, likes: c.likes+1 }) }))
  }

  function handleAddComment(pid, text){
    if (!text.trim()) return
    const newComment = { id: `c${Date.now()}`, author: currentUser, content: text.trim(), createdAt: Date.now(), likes: 0 }
    setPosts(prev => prev.map(p => p.id!==pid ? p : { ...p, comments: [...p.comments, newComment] }))
    // Simple notification to the post author
    const post = posts.find(p=>p.id===pid)
    if (post && post.author?.username !== currentUser.username){
      const note = { id: `n${Date.now()}`, to: post.author?.username, text: `${currentUser.username} replied to your post: ${post.title}`, ts: Date.now() }
      setNotifications(prev => [note, ...prev].slice(0,50))
    }
  }

  function handleCreatePost(e){
    e.preventDefault()
    if (!draft.title.trim() || !draft.content.trim()) return
    const newPost = {
      id: `p${Date.now()}`,
      author: currentUser,
      category: draft.category,
      title: draft.title.trim(),
      content: draft.content.trim(),
      images: draft.images,
      likes: 0,
      createdAt: Date.now(),
      comments: []
    }
    setPosts(prev => [newPost, ...prev])
    setDraft({ title: '', category: draft.category, content: '', images: [] })
    if (fileInputRef.current) fileInputRef.current.value=''
  }

  function handleFiles(files){
    const arr = Array.from(files || [])
    const urls = arr.map(f => ({ name: f.name, url: URL.createObjectURL(f) }))
    setDraft(prev => ({ ...prev, images: [...prev.images, ...urls] }))
  }

  function startVoice(){
    try{
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition
      if (!SR) return
      const rec = new SR()
      rec.lang = 'en-IN'
      rec.interimResults = false
      rec.onstart = ()=> setListening(true)
      rec.onend = ()=> setListening(false)
      rec.onresult = (e)=>{
        const text = Array.from(e.results).map(r=>r[0].transcript).join(' ')
        setDraft(prev => ({ ...prev, content: (prev.content + ' ' + text).trim() }))
      }
      rec.start()
    }catch{}
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-white/85 shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-white/90 to-amber-50/80" />
      <div className="relative p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-emerald-900 flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow">👨‍🌾</span>
            {t('community') || 'Community'}
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <div className="relative">
              <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder={t('searchPosts') || 'Search posts'} className="border rounded-full px-3 py-1.5 text-emerald-900 bg-white/80" />
            </div>
            <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border rounded-full px-2 py-1.5 bg-white/80 text-emerald-900">
              <option value="all">{t('all') || 'All'}</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <form onSubmit={handleCreatePost} className="rounded-xl border border-emerald-200 bg-white/85 p-4 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-3">
            <input value={draft.title} onChange={(e)=>setDraft(prev=>({...prev, title: e.target.value}))} placeholder={t('postTitle') || 'Title'} className="flex-1 border rounded-lg px-3 py-2" />
            <select value={draft.category} onChange={(e)=>setDraft(prev=>({...prev, category: e.target.value}))} className="w-40 border rounded-lg px-3 py-2">
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="mt-3">
            <textarea value={draft.content} onChange={(e)=>setDraft(prev=>({...prev, content: e.target.value}))} placeholder={t('postMessage') || 'Share your question, tip or update...'} rows={3} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <button type="button" onClick={()=>fileInputRef.current?.click()} className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-3 py-1 text-emerald-700">
              <span>🖼️</span><span>{t('uploadImages') || 'Upload images'}</span>
            </button>
            <input ref={fileInputRef} type="file" multiple accept="image/*" className="hidden" onChange={(e)=>handleFiles(e.target.files)} />
            <button type="button" onClick={startVoice} className={`inline-flex items-center gap-2 rounded-full px-3 py-1 ${listening? 'bg-amber-500 text-white':'border border-amber-300 bg-white text-amber-700'}`}>
              <span>🎙️</span><span>{listening? (t('listening')||'Listening...') : (t('voiceInput')||'Voice input')}</span>
            </button>
            <div className="ml-auto flex items-center gap-2">
              <button type="submit" className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 shadow transition">{t('post') || 'Post'}</button>
            </div>
          </div>
          {draft.images?.length>0 && (
            <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
              {draft.images.map((img, idx)=> (
                <div key={idx} className="aspect-square rounded-lg overflow-hidden border">
                  <img src={img.url} alt={img.name} className="w-full h-full object-cover"/>
                </div>
              ))}
            </div>
          )}
          {suggestions.length>0 && (
            <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900">
              <div className="font-semibold mb-1">{t('similarPosts') || 'Similar posts'}</div>
              <ul className="space-y-1 list-disc pl-4">
                {suggestions.map(s => (
                  <li key={s.id}><span className="font-medium">[{s.category}]</span> {s.title}</li>
                ))}
              </ul>
            </div>
          )}
        </form>

        {notifications.filter(n=>n.to===currentUser.username).length>0 && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900">
            <div className="font-semibold mb-1">{t('notifications') || 'Notifications'}</div>
            <ul className="list-disc pl-4 space-y-1">
              {notifications.filter(n=>n.to===currentUser.username).slice(0,5).map(n => (
                <li key={n.id}>{n.text} <span className="opacity-70">({new Date(n.ts).toLocaleTimeString()})</span></li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-3">
          {filtered.map(post => (
            <PostCard key={post.id} post={post} onLike={()=>handleLikePost(post.id)} onLikeComment={(cid)=>handleLikeComment(post.id, cid)} onAddComment={(text)=>handleAddComment(post.id, text)} />
          ))}
          {filtered.length===0 && (
            <div className="text-center text-sm text-emerald-800/70 py-8">{t('noPostsFound') || 'No posts found. Try a different search or category.'}</div>
          )}
        </div>
      </div>
    </div>
  )
}

function PostCard({ post, onLike, onLikeComment, onAddComment }){
  const [openComments, setOpenComments] = useState(true)
  const [text, setText] = useState('')
  return (
    <div className="rounded-xl border border-emerald-200 bg-white/85 p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <img src={post.author?.avatar} alt={post.author?.username} className="w-10 h-10 rounded-full border"/>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <div className="font-semibold text-emerald-900">{post.author?.username}</div>
            <div className="text-emerald-800/70 text-xs">{post.author?.region}</div>
            <div className="ml-auto text-xs text-emerald-800/70">{formatTime(post.createdAt)}</div>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-600/10 text-emerald-800 border border-emerald-200 px-2 py-0.5 text-xs">#{post.category}</span>
          </div>
          <div className="mt-2 text-emerald-950 font-semibold">{post.title}</div>
          <div className="text-emerald-900/90 text-sm whitespace-pre-wrap">{post.content}</div>
          {post.images?.length>0 && (
            <div className="mt-2 grid grid-cols-3 sm:grid-cols-6 gap-2">
              {post.images.map((img, idx)=> (
                <div key={idx} className="aspect-square rounded-lg overflow-hidden border">
                  <img src={img.url} alt={img.name || 'upload'} className="w-full h-full object-cover"/>
                </div>
              ))}
            </div>
          )}
          <div className="mt-3 flex items-center gap-3 text-xs">
            <button onClick={onLike} className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-white px-3 py-1 text-emerald-700 hover:bg-emerald-50 transition">
              <span>👍</span><span>{t('like') || 'Like'}</span><span className="ml-1 text-emerald-900 font-semibold">{post.likes}</span>
            </button>
            <button onClick={()=>setOpenComments(v=>!v)} className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-white px-3 py-1 text-emerald-700">
              <span>💬</span><span>{openComments? (t('hideComments')||'Hide comments') : (t('showComments')||'Show comments')}</span>
            </button>
          </div>
          {openComments && (
            <div className="mt-3 space-y-2">
              {post.comments.map(c => (
                <div key={c.id} className="flex items-start gap-2">
                  <img src={c.author?.avatar} alt={c.author?.username} className="w-8 h-8 rounded-full border"/>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-emerald-900">{c.author?.username}</span>
                      <span className="text-emerald-800/70">{formatTime(c.createdAt)}</span>
                    </div>
                    <div className="text-sm text-emerald-900/90">{c.content}</div>
                    <button onClick={()=>onLikeComment(c.id)} className="mt-1 inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-white px-2 py-0.5 text-emerald-700 text-xs">
                      <span>👍</span><span>{t('like') || 'Like'}</span><span className="ml-1 text-emerald-900 font-semibold">{c.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <input value={text} onChange={(e)=>setText(e.target.value)} placeholder={t('addComment') || 'Add a comment...'} className="flex-1 border rounded-lg px-3 py-1.5" />
                <button onClick={()=>{ onAddComment(text); setText('') }} className="rounded-lg bg-emerald-600 text-white px-3 py-1.5 text-xs shadow">{t('reply') || 'Reply'}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
