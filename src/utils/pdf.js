export async function generateMainPDF({ inputs = {}, recommendations = {}, economic = {}, layout = {} }){
  const jsPDF = await loadJspdf()
  const doc = new jsPDF({ unit: 'pt', compress: true })
  const margin = 40
  let y = margin

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.text('AgriNova Planning Report', margin, y)
  y += 24
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  const gen = new Date().toLocaleString()
  doc.text(`Generated: ${gen}`, margin, y)
  y += 20

  // Farm context
  doc.setFont('helvetica', 'bold')
  doc.text('Farm Context', margin, y)
  y += 16
  doc.setFont('helvetica', 'normal')
  const contextLines = [
    `Location: ${inputs.state || 'N/A'} ${inputs.locationName ? `- ${inputs.locationName}` : ''}`,
    `Area: ${inputs.area || 0} acres`,
    `Climate: ${inputs.climate || 'N/A'}`,
    `Rainfall: ${inputs.rainfall || 'N/A'}`,
    `Investment Level: ${inputs.investment || 'N/A'}`
  ]
  contextLines.forEach(line => { doc.text(line, margin, y); y += 14 })
  y += 10
  if (y > 760){ doc.addPage(); y = margin }

  // Crop & Tree Selection
  doc.setFont('helvetica', 'bold')
  doc.text('Species Selection', margin, y)
  y += 16
  doc.setFont('helvetica', 'normal')
  const treeList = (recommendations.trees || []).slice(0, 12).join(', ') || 'None suggested'
  const cropList = (recommendations.crops || []).slice(0, 12).join(', ') || 'None suggested'
  const patternList = (recommendations.patterns || []).slice(0, 6).join(', ') || 'None suggested'
  doc.text(`Trees: ${treeList}`, margin, y); y += 14
  doc.text(`Crops: ${cropList}`, margin, y); y += 14
  doc.text(`Patterns: ${patternList}`, margin, y); y += 14
  y += 10
  if (y > 760){ doc.addPage(); y = margin }

  // Economic Overview
  doc.setFont('helvetica', 'bold')
  doc.text('Economic Assessment', margin, y)
  y += 16
  doc.setFont('helvetica', 'normal')
  const cost = economic?.cost ?? 0
  const projected = economic?.yield ?? 0
  const roi = economic?.roi ?? 0
  doc.text(`Est. Total Cost: ₹${Math.round(cost).toLocaleString()}`, margin, y); y += 14
  doc.text(`Projected Yield Value: ₹${Math.round(projected).toLocaleString()}`, margin, y); y += 14
  doc.text(`Return on Investment (ROI): ${roi}%`, margin, y); y += 14
  const profit = Math.round(projected - cost)
  doc.text(`Net Profit (Year 5 projection): ₹${profit.toLocaleString()}`, margin, y); y += 14
  y += 10
  if (y > 760){ doc.addPage(); y = margin }

  // Multi-year income table
  const incomeYears = (economic?.incomeYearly || []).slice(0,5)
  if (incomeYears.length){
    doc.setFont('helvetica', 'bold')
    doc.text('Income Projection (Year-wise)', margin, y)
    y += 16
    doc.setFont('helvetica', 'normal')
    incomeYears.forEach((val, idx) => {
      doc.text(`Year ${idx + 1}: ₹${Math.round(val).toLocaleString()}`, margin, y)
      y += 14
      if (y > 760){ doc.addPage(); y = margin }
    })
    y += 6
  }

  // Land care & income tips
  const tips = getLayoutTips(layout, inputs, economic)
  if (tips.landCare.length || tips.income.length){
    doc.setFont('helvetica', 'bold')
    doc.text('Guidance & Tips', margin, y)
    y += 16
    doc.setFont('helvetica', 'normal')
    if (tips.income.length){
      doc.text('Income Optimisation:', margin, y); y += 14
      tips.income.forEach(tip => {
        const lines = doc.splitTextToSize(`• ${tip}`, 520)
        lines.forEach(line => { doc.text(line, margin + 12, y); y += 14 })
        if (y > 760){ doc.addPage(); y = margin }
      })
      y += 6
    }
    if (tips.landCare.length){
      doc.text('Land Care / Soil Health:', margin, y); y += 14
      tips.landCare.forEach(tip => {
        const lines = doc.splitTextToSize(`• ${tip}`, 520)
        lines.forEach(line => { doc.text(line, margin + 12, y); y += 14 })
        if (y > 760){ doc.addPage(); y = margin }
      })
      y += 6
    }
  }

  // Pest guidance
  const pestGuidance = getPestGuidance()
  doc.setFont('helvetica', 'bold')
  doc.text('Pest Monitoring Guidance', margin, y)
  y += 16
  doc.setFont('helvetica', 'normal')
  pestGuidance.forEach(line => {
    const lines = doc.splitTextToSize(`• ${line}`, 520)
    lines.forEach(l => { doc.text(l, margin + 12, y); y += 14 })
    if (y > 760){ doc.addPage(); y = margin }
  })

  doc.save('AgriNova-Report.pdf')
}

function getLayoutTips(layout = {}, inputs = {}, economic = {}){
  const grid = layout?.grid || []
  const flat = grid.flat()
  const totalCells = flat.length || 1
  const treeCells = flat.filter(c => c?.type === 'tree').length
  const cropCells = totalCells - treeCells
  const income = []
  const landCare = []
  const roi = economic?.roi ?? 0

  const treeRatio = treeCells / totalCells
  const cropRatio = cropCells / totalCells
  if (treeRatio < 0.15){
    landCare.push('Increase boundary tree coverage (windbreak + nitrogen fixers) to protect crops and improve soil health.')
  }
  if (cropRatio > 0.7){
    income.push('Rotate at least 20% of crop cells with legumes/spices to diversify income and reduce pest pressure.')
  }
  if (roi < 30){
    income.push('ROI is modest — allocate some area to premium vegetables or spices with drip irrigation to lift margins.')
  } else if (roi > 80){
    landCare.push('High ROI — reserve a portion for cover crops or mulching to maintain long-term soil fertility.')
  }
  if (!income.length){
    income.push('Income mix looks balanced. Maintain staggered sowing to keep cashflow stable across seasons.')
  }
  if (!landCare.length){
    landCare.push('Use mulching and organic compost twice a year to sustain moisture and microbial activity.')
  }

  return { income, landCare }
}

function getPestGuidance(){
  return [
    'Inspect crops weekly using the live scanner to capture early pest signatures.',
    'Keep pest photo records to compare trends across seasons.',
    'Sanitise tools between plots to avoid transferring larvae or spores.',
    'Adopt integrated pest management: sticky traps, beneficial insects, and targeted biopesticides as needed.'
  ]
}

async function loadJspdf(){
  if (window.jspdf?.jsPDF) return window.jspdf.jsPDF
  await new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'
    s.async = true
    s.onload = resolve
    s.onerror = reject
    document.head.appendChild(s)
  })
  return window.jspdf.jsPDF
}
