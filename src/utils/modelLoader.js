const TF_SRC = 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.14.0/dist/tf.min.js'

let tfPromise
let modelPromise

function ensureScript(src){
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`)
    if (existing){
      if (existing.dataset.loaded === 'true'){ resolve() }
      else {
        existing.addEventListener('load', resolve, { once: true })
        existing.addEventListener('error', reject, { once: true })
      }
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.onload = () => { script.dataset.loaded = 'true'; resolve() }
    script.onerror = reject
    document.head.appendChild(script)
  })
}

export async function getTF(){
  if (window.tf) return window.tf
  if (!tfPromise){
    tfPromise = ensureScript(TF_SRC).then(()=>window.tf)
  }
  return tfPromise
}

export async function loadModel(){
  if (modelPromise) return modelPromise
  modelPromise = (async () => {
    const candidates = [
      `${import.meta.env.BASE_URL}model/model.json`,
      '/model/model.json',
      'model/model.json'
    ]
    let lastErr
    for (const url of candidates){
      try {
        try { return await tf.loadGraphModel(url) }
        catch { return await tf.loadLayersModel(url) }
      } catch (err) {
        lastErr = err
      }
    }
    throw lastErr || new Error('Unable to load pest detection model. Ensure model files live under public/model/.')
  })()
  return modelPromise
}

export function resetModelCache(){
  modelPromise = undefined
}
