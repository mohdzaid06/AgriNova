const DEFINITIONS = {
  'Pest Detected': {
    status: 'Risk detected',
    severity: 'high',
    description: 'Patterns in the sample resemble pest or disease damage. Immediate attention is recommended.',
    suggestions: [
      'Inspect the affected plants closely to confirm pest presence.',
      'Isolate or remove heavily infested sections to prevent spread.',
      'Apply an appropriate organic or guided pesticide treatment.',
      'Record the incident and monitor neighbouring crops over the next 48 hours.'
    ]
  },
  'No Pest': {
    status: 'All clear',
    severity: 'low',
    description: 'The crop sample looks healthy with no visible pest or disease patterns.',
    suggestions: [
      'Continue with the planned irrigation and nutrient schedule.',
      'Maintain weekly scouting to catch early stress signs.',
      'Keep a log of healthy samples for future comparisons.'
    ]
  },
  'Error': {
    status: 'Could not analyse',
    severity: 'medium',
    description: 'The detector could not process this sample. Try again with better lighting or a steadier frame.',
    suggestions: [
      'Ensure the sample fills the frame with good lighting.',
      'Hold the camera steady or use a tripod if possible.',
      'Retry capturing from multiple angles.',
      'Check your network connection and reload the page if errors persist.'
    ]
  },
  'Unknown': {
    status: 'Unknown',
    severity: 'medium',
    description: 'The detector returned an unexpected response. Re-run the scan or retrain the model if this persists.',
    suggestions: [
      'Capture a clearer image with less motion blur.',
      'Retry detection after a short interval.',
      'Validate that the model files are up to date.'
    ]
  }
}

const HIGHLIGHT_STYLES = {
  danger: {
    badge: 'bg-rose-100 text-rose-700 border border-rose-200',
    card: 'border-rose-200 bg-gradient-to-br from-rose-50 via-white to-rose-100/50'
  },
  success: {
    badge: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    card: 'border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-100/40'
  },
  info: {
    badge: 'bg-sky-100 text-sky-700 border border-sky-200',
    card: 'border-sky-200 bg-gradient-to-br from-sky-50 via-white to-sky-100/40'
  }
}

export function getPestInsight(label, score){
  if (!label) return null
  const base = DEFINITIONS[label] || DEFINITIONS['Unknown']
  const confidence = typeof score === 'number' && !Number.isNaN(score) ? Math.round(score * 100) : null
  return {
    label,
    ...base,
    confidence,
    highlight: label === 'Pest Detected' ? 'danger' : label === 'No Pest' ? 'success' : 'info'
  }
}

export function getHighlightStyles(key){
  return HIGHLIGHT_STYLES[key] || HIGHLIGHT_STYLES.info
}