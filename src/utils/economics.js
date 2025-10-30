const cropEconomics = {
  Turmeric: { costPerAcre: 65000, yieldPerAcre: 140000 },
  Banana: { costPerAcre: 90000, yieldPerAcre: 190000 },
  'Pigeon Pea': { costPerAcre: 32000, yieldPerAcre: 52000 },
  Millet: { costPerAcre: 28000, yieldPerAcre: 48000 },
  Okra: { costPerAcre: 36000, yieldPerAcre: 62000 },
  Papaya: { costPerAcre: 75000, yieldPerAcre: 160000 },
  'Sweet Potato': { costPerAcre: 35000, yieldPerAcre: 70000 },
  Sesame: { costPerAcre: 26000, yieldPerAcre: 43000 },
  Pulses: { costPerAcre: 30000, yieldPerAcre: 52000 },
  'Pearl Millet': { costPerAcre: 27000, yieldPerAcre: 45000 },
  'Cluster Bean': { costPerAcre: 26000, yieldPerAcre: 42000 },
  Groundnut: { costPerAcre: 38000, yieldPerAcre: 68000 },
  Wheat: { costPerAcre: 42000, yieldPerAcre: 72000 },
  Mustard: { costPerAcre: 31000, yieldPerAcre: 56000 },
  Chickpea: { costPerAcre: 32000, yieldPerAcre: 58000 },
  Barley: { costPerAcre: 30000, yieldPerAcre: 52000 },
  Potato: { costPerAcre: 60000, yieldPerAcre: 120000 },
  Lentil: { costPerAcre: 33000, yieldPerAcre: 60000 },
  Maize: { costPerAcre: 35000, yieldPerAcre: 64000 },
  Soybean: { costPerAcre: 36000, yieldPerAcre: 65000 },
  Sunflower: { costPerAcre: 37000, yieldPerAcre: 68000 },
  'Green Gram': { costPerAcre: 31000, yieldPerAcre: 56000 },
  Cabbage: { costPerAcre: 45000, yieldPerAcre: 90000 },
  Spinach: { costPerAcre: 28000, yieldPerAcre: 52000 },
  default: { costPerAcre: 34000, yieldPerAcre: 60000 }
}

const treeEconomics = {
  Neem: { costPerAcre: 28000, yieldPerAcre: 65000 },
  Tamarind: { costPerAcre: 32000, yieldPerAcre: 82000 },
  Mango: { costPerAcre: 40000, yieldPerAcre: 110000 },
  Guava: { costPerAcre: 38000, yieldPerAcre: 98000 },
  Jackfruit: { costPerAcre: 42000, yieldPerAcre: 115000 },
  Teak: { costPerAcre: 50000, yieldPerAcre: 140000 },
  Eucalyptus: { costPerAcre: 36000, yieldPerAcre: 90000 },
  Mahogany: { costPerAcre: 52000, yieldPerAcre: 150000 },
  Subabul: { costPerAcre: 30000, yieldPerAcre: 70000 },
  Jamun: { costPerAcre: 34000, yieldPerAcre: 80000 },
  Casuarina: { costPerAcre: 35000, yieldPerAcre: 78000 },
  Acacia: { costPerAcre: 32000, yieldPerAcre: 72000 },
  'Date Palm': { costPerAcre: 48000, yieldPerAcre: 130000 },
  Sisal: { costPerAcre: 25000, yieldPerAcre: 60000 },
  Babool: { costPerAcre: 26000, yieldPerAcre: 62000 },
  Drumstick: { costPerAcre: 30000, yieldPerAcre: 75000 },
  default: { costPerAcre: 32000, yieldPerAcre: 75000 }
}

export function calculateEconomicForLayout(layout = {}, inputs = {}) {
  const grid = layout.grid || []
  if (!grid.length) {
    return { cost: 0, yield: 0, incomeYearly: [0, 0, 0, 0, 0], roi: 0 }
  }
  const rows = grid.length
  const cols = grid[0]?.length || 0
  const totalCells = Math.max(rows * cols, 1)
  const area = Math.max(inputs.area || 1, 0.01)
  const cellArea = area / totalCells
  const investment = inputs.investment || 'medium'
  const investmentFactor = investment === 'high' ? 1.2 : investment === 'low' ? 0.9 : 1

  // Per-type maturity curves (Year0..Year4)
  // Ensure positive income starting Year 1 by front-loading crop maturity and amortizing costs over years
  const CURVE_TREE = [0.0, 0.15, 0.45, 0.75, 1.0]
  const CURVE_CROP = [0.0, 0.50, 0.75, 0.9, 1.0]
  const CURVE_QUICK = [0.0, 0.75, 0.9, 1.0, 1.0]

  // Amortize total costs across years (no Year 0 negative display)
  const COST_SPREAD = [0.0, 0.30, 0.25, 0.25, 0.20]

  const quickCrops = new Set(['Okra','Spinach','Cabbage','Green Gram','Pulses','Sweet Potato','Banana','Papaya'])

  let totalCost = 0
  let totalYield = 0

  // Aggregate per-year gross by summing each cell's contribution
  const grossYears = [0,0,0,0,0]
  grid.forEach(row => {
    row.forEach(cell => {
      const type = cell?.type === 'tree' ? 'tree' : 'crop'
      const label = cell?.label || ''
      const rates = (type === 'tree' ? treeEconomics[label] : cropEconomics[label]) || (type === 'tree' ? treeEconomics.default : cropEconomics.default)
      const cellCost = rates.costPerAcre * cellArea
      const cellYield = rates.yieldPerAcre * cellArea
      totalCost += cellCost
      totalYield += cellYield
      const curve = type === 'tree' ? CURVE_TREE : (quickCrops.has(label) ? CURVE_QUICK : CURVE_CROP)
      for (let y=0; y<5; y++) {
        grossYears[y] += cellYield * curve[y]
      }
    })
  })

  // Apply environment multipliers from selected rainfall/climate to reflect state-driven context
  const rain = (inputs.rainfall || '').toLowerCase()
  const clim = (inputs.climate || '').toLowerCase()
  const rainFactor = rain === 'high' ? 1.05 : rain === 'low' ? 0.97 : 1.0
  const climateFactor = clim.includes('tropical') ? 1.04 : clim.includes('arid') ? 0.97 : clim.includes('cool') ? 0.98 : 1.0
  const envFactor = rainFactor * climateFactor
  for (let y=0; y<5; y++){
    grossYears[y] *= envFactor
  }

  totalCost *= investmentFactor
  const operations = Math.max(area * 4500 * investmentFactor, 2000)
  totalCost += operations

  // Distribute total cost across years and compute net per year
  const incomeYearly = [0,0,0,0,0]
  const upkeepRate = 0.05
  for (let y=0; y<5; y++){
    const costPortion = totalCost * (COST_SPREAD[y] ?? 0)
    const upkeep = grossYears[y] * upkeepRate
    // Year 0 shown as 0 to avoid negative start; income begins from Year 1
    incomeYearly[y] = y === 0 ? 0 : Math.round(grossYears[y] - costPortion - upkeep)
  }

  const net = totalYield - totalCost
  const roi = totalCost > 0 ? Math.max(Math.round((net / totalCost) * 100), -100) : 0

  return {
    cost: Math.round(totalCost),
    yield: Math.round(totalYield),
    incomeYearly,
    roi: Math.max(roi, 0)
  }
}

export { cropEconomics, treeEconomics }
