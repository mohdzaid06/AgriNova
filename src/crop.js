import cropsData from './data/crops.js'

export const stateProfiles = [
  {
    state: 'Andhra Pradesh',
    majorCrops: ['Rice', 'Maize', 'Groundnut', 'Sugarcane', 'Cotton'],
    treeCrops: ['Neem', 'Tamarind', 'Mango', 'Teak', 'Guava'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Red soils', 'Black soils', 'Alluvial (deltaic)'],
    climateNeeds: 'Tropical climate with moderate to heavy rainfall (800–1200 mm)',
    agroNotes: 'Rice dominates coastal deltas; groundnut in Rayalaseema; fruit trees thrive in mixed orchards.'
  },
  {
    state: 'Arunachal Pradesh',
    majorCrops: ['Rice', 'Millets', 'Pulses', 'Oilseeds', 'Maize'],
    treeCrops: ['Bamboo', 'Teak', 'Jackfruit', 'Pineapple', 'Orange'],
    suitableSeasons: ['Kharif'],
    dominantSoilTypes: ['Mountain soils', 'Alluvial in valleys'],
    climateNeeds: 'Humid subtropical to tropical; high rainfall (2000–3000 mm)',
    agroNotes: 'Terrace and shifting farming systems with fruit–timber integration common.'
  },
  {
    state: 'Assam',
    majorCrops: ['Rice', 'Tea', 'Jute', 'Sugarcane', 'Pulses'],
    treeCrops: ['Bamboo', 'Arecanut', 'Banana', 'Coconut', 'Jackfruit'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Alluvial (Brahmaputra plains)', 'Lateritic in hills'],
    climateNeeds: 'Humid subtropical; high rainfall (2000–2500 mm)',
    agroNotes: 'Agroforestry with tea–bamboo systems and fruit intercropping popular.'
  },
  {
    state: 'Bihar',
    majorCrops: ['Rice', 'Wheat', 'Maize', 'Pulses', 'Sugarcane'],
    treeCrops: ['Mango', 'Litchi', 'Guava', 'Banana', 'Neem'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Alluvial (Gangetic plains)'],
    climateNeeds: 'Subtropical; moderate rainfall (900–1200 mm)',
    agroNotes: 'Rice-wheat rotation dominant; fruit belts in Muzaffarpur and Bhagalpur.'
  },
  {
    state: 'Chhattisgarh',
    majorCrops: ['Rice', 'Maize', 'Pulses', 'Oilseeds'],
    treeCrops: ['Tendu', 'Sal', 'Mahua', 'Teak', 'Bamboo'],
    suitableSeasons: ['Kharif'],
    dominantSoilTypes: ['Red and lateritic soils', 'Alluvial in valleys'],
    climateNeeds: 'Tropical wet and dry; 1100–1400 mm rainfall',
    agroNotes: 'Rice bowl of India; agroforestry with sal and teak for livelihood diversification.'
  },
  {
    state: 'Goa',
    majorCrops: ['Rice', 'Coconut', 'Cashew', 'Fruits', 'Arecanut'],
    treeCrops: ['Coconut', 'Cashew', 'Mango', 'Jackfruit', 'Tamarind'],
    suitableSeasons: ['Kharif'],
    dominantSoilTypes: ['Lateritic soils', 'Alluvial along coast'],
    climateNeeds: 'Tropical monsoon; heavy rainfall (2500–3000 mm)',
    agroNotes: 'Coconut–cashew based multi-tier cropping systems common.'
  },
  {
    state: 'Gujarat',
    majorCrops: ['Cotton', 'Groundnut', 'Bajra', 'Wheat', 'Sesame'],
    treeCrops: ['Neem', 'Babool', 'Date Palm', 'Mango', 'Teak'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Black soils', 'Alluvial in north', 'Sandy in Kutch'],
    climateNeeds: 'Semi-arid to sub-humid; 400–1200 mm rainfall',
    agroNotes: 'Agroforestry with neem and babool in dry zones; date palms in Kutch region.'
  },
  {
    state: 'Haryana',
    majorCrops: ['Wheat', 'Rice', 'Bajra', 'Mustard', 'Sugarcane'],
    treeCrops: ['Poplar', 'Eucalyptus', 'Neem', 'Subabul', 'Arjun'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Alluvial (Indo-Gangetic plains)'],
    climateNeeds: 'Semi-arid to sub-humid; 400–800 mm rainfall',
    agroNotes: 'Agroforestry with poplar and eucalyptus common in irrigated zones.'
  },
  {
    state: 'Karnataka',
    majorCrops: ['Ragi', 'Jowar', 'Paddy', 'Tur', 'Groundnut'],
    treeCrops: ['Coconut', 'Arecanut', 'Teak', 'Tamarind', 'Mango'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Red loamy', 'Lateritic', 'Black cotton soils'],
    climateNeeds: 'Tropical monsoon; 600–1200 mm rainfall depending on zone',
    agroNotes: 'Dryland farming with millet; arecanut belts in Malnad region.'
  },
  {
    state: 'Kerala',
    majorCrops: ['Rice', 'Coconut', 'Rubber', 'Banana', 'Pepper'],
    treeCrops: ['Coconut', 'Arecanut', 'Teak', 'Mahogany', 'Jackfruit'],
    suitableSeasons: ['Kharif'],
    dominantSoilTypes: ['Lateritic', 'Alluvial', 'Clay loam'],
    climateNeeds: 'Tropical humid; rainfall 2500–3500 mm',
    agroNotes: 'Homestead farming systems with multiple layers of trees and crops.'
  },
  {
    state: 'Maharashtra',
    majorCrops: ['Sugarcane', 'Cotton', 'Soybean', 'Jowar', 'Paddy'],
    treeCrops: ['Mango', 'Tamarind', 'Neem', 'Teak', 'Custard Apple'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Black cotton soils', 'Lateritic'],
    climateNeeds: 'Tropical monsoon; 600–1200 mm rainfall',
    agroNotes: 'Sugarcane belt in western Maharashtra; horticulture expanding rapidly.'
  },
  {
    state: 'Punjab',
    majorCrops: ['Wheat', 'Rice', 'Maize', 'Sugarcane'],
    treeCrops: ['Poplar', 'Eucalyptus', 'Neem', 'Arjun', 'Khejri'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Alluvial (Indo-Gangetic plains)'],
    climateNeeds: 'Semi-arid to sub-humid; rainfall 500–1000 mm',
    agroNotes: 'Intensive agriculture with poplar-based agroforestry systems.'
  },
  {
    state: 'Tamil Nadu',
    majorCrops: ['Rice', 'Sugarcane', 'Millets', 'Groundnut', 'Cotton'],
    treeCrops: ['Coconut', 'Mango', 'Tamarind', 'Teak', 'Neem'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Red loamy', 'Black', 'Alluvial'],
    climateNeeds: 'Tropical; rainfall 800–1200 mm (Northeast monsoon dominant)',
    agroNotes: 'Tank-irrigated rice systems; coconut and mango-based horticulture expanding.'
  },
  {
    state: 'Uttar Pradesh',
    majorCrops: ['Rice', 'Wheat', 'Sugarcane', 'Pulses', 'Potato'],
    treeCrops: ['Mango', 'Neem', 'Guava', 'Poplar', 'Eucalyptus'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Alluvial (Gangetic plains)', 'Loamy soils'],
    climateNeeds: 'Subtropical; rainfall 800–1200 mm',
    agroNotes: 'Rice–wheat system dominant; poplar-based agroforestry common in west UP.'
  },
  {
    state: 'West Bengal',
    majorCrops: ['Rice', 'Jute', 'Tea', 'Potato', 'Sugarcane'],
    treeCrops: ['Mango', 'Jackfruit', 'Coconut', 'Bamboo', 'Tamarind'],
    suitableSeasons: ['Kharif', 'Rabi'],
    dominantSoilTypes: ['Alluvial', 'Lateritic in western parts'],
    climateNeeds: 'Tropical humid; 1200–2500 mm rainfall',
    agroNotes: 'Rice and jute are dominant; tea in Darjeeling; fruit trees in south Bengal.'
  }
]

function normalize(value){
  return (value || '').toString().trim().toLowerCase()
}

function isStateMatch(entryState, targetState){
  const entry = normalize(entryState)
  const target = normalize(targetState)
  if (!entry || !target) return false
  return entry === target || entry.includes(target) || target.includes(entry)
}

function unique(values){
  const seen = new Set()
  const result = []
  for (const value of values){
    if (!value) continue
    if (seen.has(value)) continue
    seen.add(value)
    result.push(value)
  }
  return result
}

export function getStateProfile(state){
  if (!state) return null
  const target = normalize(state)
  if (!target) return null
  return stateProfiles.find(profile => normalize(profile.state) === target) || null
}

export function getStateBasedRecommendations(state){
  const profile = getStateProfile(state)
  const matches = normalize(state)
    ? cropsData.filter(entry => (entry.majorStates || []).some(candidate => isStateMatch(candidate, state)))
    : []

  const cropSuggestions = matches
    .filter(entry => !normalize(entry.type).includes('tree'))
    .map(entry => entry.cropName)

  const treeSuggestions = matches
    .filter(entry => normalize(entry.type).includes('tree'))
    .map(entry => entry.cropName)

  return {
    crops: unique([...(profile?.majorCrops || []), ...cropSuggestions]),
    trees: unique([...(profile?.treeCrops || []), ...treeSuggestions]),
    seasons: profile?.suitableSeasons || [],
    notes: profile?.agroNotes || '',
    soils: profile?.dominantSoilTypes || [],
    climate: profile?.climateNeeds || ''
  }
}
