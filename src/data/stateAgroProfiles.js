const stateAgroProfiles = [
  {
    state: 'Andhra Pradesh',
    dominantSoilTypes: ['Red soils', 'Black soils (in parts)', 'Alluvial in deltas'],
    climateSummary: 'Tropical, hot summers, moderate to heavy monsoon on coast',
    avgAnnualRainfall_mm: '800 - 1200',
    majorAgroClimaticNotes: 'Coastal plains (deltaic) have higher rainfall & alluvial soils; Rayalaseema is drier with red soils.'
  },
  {
    state: 'Arunachal Pradesh',
    dominantSoilTypes: ['Mountain soils', 'Alluvial in valleys'],
    climateSummary: 'Humid subtropical to tropical; very heavy monsoon rains',
    avgAnnualRainfall_mm: '2000 - 3000+',
    majorAgroClimaticNotes: 'High rainfall, steep terrain — shifting cultivation occurs; soils shallow in hills.'
  },
  {
    state: 'Assam',
    dominantSoilTypes: ['Alluvial (Brahmaputra plains)', 'Lateritic/acidic in hills'],
    climateSummary: 'Humid subtropical; heavy monsoon rainfall',
    avgAnnualRainfall_mm: '2000 - 2500',
    majorAgroClimaticNotes: 'Alluvial plains very fertile; flood management important for cropping choices.'
  },
  {
    state: 'Bihar',
    dominantSoilTypes: ['Alluvial (Gangetic plains)'],
    climateSummary: 'Subtropical; hot summers, cool winters, monsoon rains concentrated June–Sept',
    avgAnnualRainfall_mm: '900 - 1200',
    majorAgroClimaticNotes: 'Highly fertile alluvial soils — rice-wheat cropping dominant; groundwater varies.'
  },
  {
    state: 'Chhattisgarh',
    dominantSoilTypes: ['Red and lateritic soils', 'Alluvial in river valleys'],
    climateSummary: 'Tropical wet and dry; monsoon-dominated',
    avgAnnualRainfall_mm: '1100 - 1400',
    majorAgroClimaticNotes: 'Central plains good for paddy; lateritic zones suit coarse cereals and pulses.'
  },
  {
    state: 'Goa',
    dominantSoilTypes: ['Lateritic soils', 'Alluvial along coast'],
    climateSummary: 'Tropical monsoon; heavy rainfall during southwest monsoon',
    avgAnnualRainfall_mm: '2500 - 3000',
    majorAgroClimaticNotes: 'Lateritic soils and hilly terrain; coconut, cashew common; soil conservation important.'
  },
  {
    state: 'Gujarat',
    dominantSoilTypes: ['Alluvial (Kutch & north)', 'Black soils (central)', 'Regur/loamy in Saurashtra'],
    climateSummary: 'Semi-arid to arid in west; tropical wet-dry in south & coastal',
    avgAnnualRainfall_mm: '400 - 1200',
    majorAgroClimaticNotes: 'Large variation — Kutch arid, Saurashtra variable, south & coastal zones get more rain.'
  },
  {
    state: 'Haryana',
    dominantSoilTypes: ['Alluvial (Indo-Gangetic Plains)'],
    climateSummary: 'Sub-tropical continental; hot summers, cool winters, concentrated monsoon',
    avgAnnualRainfall_mm: '400 - 700',
    majorAgroClimaticNotes: 'Irrigated wheat–rice belt; soils fertile but salinity can appear in pockets.'
  },
  {
    state: 'Himachal Pradesh',
    dominantSoilTypes: ['Mountain soils (brown forest, shallow soils)', 'Alluvial in valleys'],
    climateSummary: 'Himalayan mountain climates — temperate to alpine with cold winters',
    avgAnnualRainfall_mm: '1000 - 2500',
    majorAgroClimaticNotes: 'High elevation zones suited to horticulture (apple, stone fruits); soil depth & slope matter.'
  },
  {
    state: 'Jharkhand',
    dominantSoilTypes: ['Red and lateritic soils', 'Alluvial in floodplains'],
    climateSummary: 'Tropical wet-dry; monsoon dependent',
    avgAnnualRainfall_mm: '1000 - 1400',
    majorAgroClimaticNotes: 'Lateritic red soils common; pulses, coarse cereals, and agroforestry important.'
  },
  {
    state: 'Karnataka',
    dominantSoilTypes: ['Red soils', 'Black cotton soils (Deccan plateau)', 'Lateritic in coastal & western ghats', 'Alluvial in river basins'],
    climateSummary: 'Varies: coastal humid to interior semi-arid; western ghats very wet',
    avgAnnualRainfall_mm: '500 - 2500',
    majorAgroClimaticNotes: 'Large agroclimatic diversity — paddy in coastal/wet west; cotton & sorghum in the plateau.'
  },
  {
    state: 'Kerala',
    dominantSoilTypes: ['Lateritic soils', 'Alluvial in coastal plains', 'Red loams in midlands'],
    climateSummary: 'Tropical monsoon; very heavy rainfall',
    avgAnnualRainfall_mm: '2500 - 3500',
    majorAgroClimaticNotes: 'High rainfall and lateritic soils; plantation crops (coconut, rubber, spices) predominate.'
  },
  {
    state: 'Madhya Pradesh',
    dominantSoilTypes: ['Black soils (Deccan and central)', 'Red soils', 'Alluvial in Narmada/Betwa valleys'],
    climateSummary: 'Tropical wet-dry; central India climate with hot summers and monsoon season',
    avgAnnualRainfall_mm: '800 - 1400',
    majorAgroClimaticNotes: 'Black soils good for cotton and soybean; north-east alluvial belts good for cereals.'
  },
  {
    state: 'Maharashtra',
    dominantSoilTypes: ['Black cotton soils (Deccan Plateau)', 'Lateritic in Konkan', 'Alluvial in coastal plains and river valleys'],
    climateSummary: 'Coastal humid to inland semi-arid; western ghats very wet',
    avgAnnualRainfall_mm: '600 - 3000',
    majorAgroClimaticNotes: 'Big variation — Konkan heavy rain, Vidarbha semi-arid; major cotton, sugarcane, horticulture zones.'
  },
  {
    state: 'Manipur',
    dominantSoilTypes: ['Alluvial valley soils', 'Red & lateritic in hills'],
    climateSummary: 'Humid subtropical; heavy monsoon',
    avgAnnualRainfall_mm: '1200 - 2000',
    majorAgroClimaticNotes: 'Valley rice cultivation dominant; hill zones support shifting cultivation and horticulture.'
  },
  {
    state: 'Meghalaya',
    dominantSoilTypes: ['Lateritic and acidic hill soils', 'Alluvial in some valleys'],
    climateSummary: 'Humid subtropical to tropical; one of highest rainfall states',
    avgAnnualRainfall_mm: '2000 - 3500+',
    majorAgroClimaticNotes: 'Very heavy rain — soil erosion & terrace farming issues in slopes.'
  },
  {
    state: 'Mizoram',
    dominantSoilTypes: ['Acidic hill soils', 'Lateritic in parts'],
    climateSummary: 'Humid subtropical; heavy monsoon',
    avgAnnualRainfall_mm: '1500 - 2500',
    majorAgroClimaticNotes: 'Hill agriculture and shifting cultivation in some zones; high rainfall supports forestry and horticulture.'
  },
  {
    state: 'Nagaland',
    dominantSoilTypes: ['Mountain soils, shallow hill soils', 'Alluvial in valleys'],
    climateSummary: 'Humid subtropical with heavy monsoon',
    avgAnnualRainfall_mm: '1500 - 2500',
    majorAgroClimaticNotes: 'Terraced hill agriculture and shifting cultivation; soil conservation vital.'
  },
  {
    state: 'Odisha',
    dominantSoilTypes: ['Alluvial in coastal plains (delta soils)', 'Lateritic and red soils inland'],
    climateSummary: 'Tropical wet-dry with strong monsoon influence; cyclone-prone coast',
    avgAnnualRainfall_mm: '1200 - 1700',
    majorAgroClimaticNotes: 'Coastal plains highly fertile for paddy; interior red soils suit pulses and oilseeds.'
  },
  {
    state: 'Punjab',
    dominantSoilTypes: ['Alluvial soils (highly fertile)'],
    climateSummary: 'Subtropical continental; hot summers, cold winters; moderate monsoon',
    avgAnnualRainfall_mm: '400 - 700',
    majorAgroClimaticNotes: 'Irrigated wheat–rice powerhouse; salinity/alkalinity occur in pockets.'
  },
  {
    state: 'Rajasthan',
    dominantSoilTypes: ['Desert/Arid soils (sandy)', 'Alluvial in east (Gangetic fringe)', 'Black soils in some pockets'],
    climateSummary: 'Arid to semi-arid; very low rainfall in west (Thar Desert)',
    avgAnnualRainfall_mm: '100 - 600',
    majorAgroClimaticNotes: 'Rainfed dryland farming dominant; water harvesting and drought-tolerant crops essential.'
  },
  {
    state: 'Sikkim',
    dominantSoilTypes: ['Mountain soils, alluvial valley soils'],
    climateSummary: 'Himalayan temperate to subtropical lowlands; high rainfall in parts',
    avgAnnualRainfall_mm: '1500 - 2500',
    majorAgroClimaticNotes: 'Steep terrain, terrace cultivation, horticulture (orange, cardamom, temperate fruits).'
  },
  {
    state: 'Tamil Nadu',
    dominantSoilTypes: ['Red soils', 'Black soils (in parts)', 'Alluvial in deltas'],
    climateSummary: 'Tropical wet and dry; northeast monsoon important (Oct–Dec)',
    avgAnnualRainfall_mm: '600 - 1200',
    majorAgroClimaticNotes: 'Northeast monsoon critical for crops; deltaic Tamil Nadu has fertile alluvial soils for paddy.'
  },
  {
    state: 'Telangana',
    dominantSoilTypes: ['Black cotton soils (Deccan plateau)', 'Red soils'],
    climateSummary: 'Semi-arid to tropical wet-dry; monsoon-dependent',
    avgAnnualRainfall_mm: '600 - 1000',
    majorAgroClimaticNotes: 'Black soils good for cotton & pulses; water-stressed in dry years — irrigation critical.'
  },
  {
    state: 'Tripura',
    dominantSoilTypes: ['Alluvial valley soils', 'Lateritic hill soils'],
    climateSummary: 'Humid subtropical; heavy monsoon rains',
    avgAnnualRainfall_mm: '2000 - 2500',
    majorAgroClimaticNotes: 'Paddy in valleys; hilly areas support horticulture and rubber in some zones.'
  },
  {
    state: 'Uttar Pradesh',
    dominantSoilTypes: ['Alluvial soils (Gangetic plain)'],
    climateSummary: 'Subtropical; hot summers, cool winters, monsoon rains mid-year',
    avgAnnualRainfall_mm: '800 - 1200',
    majorAgroClimaticNotes: 'Highly productive alluvial soils — rice-wheat and sugarcane belts; soil salinity in pockets.'
  },
  {
    state: 'Uttarakhand',
    dominantSoilTypes: ['Mountain soils, brown forest soils, alluvial in plains'],
    climateSummary: 'Himalayan climates — temperate to alpine; rainfall varies strongly with altitude',
    avgAnnualRainfall_mm: '1000 - 2500',
    majorAgroClimaticNotes: 'Horticulture (apple, temperate fruits) in hills; tidal valley agriculture in Terai.'
  },
  {
    state: 'West Bengal',
    dominantSoilTypes: ['Alluvial deltaic soils (Ganges–Brahmaputra delta)', 'Lateritic in western plateau'],
    climateSummary: 'Tropical to subtropical; heavy monsoon on coast and delta',
    avgAnnualRainfall_mm: '1400 - 2200',
    majorAgroClimaticNotes: 'Fertile deltaic soils for paddy and jute; coastal zones cyclone-prone — salinity intrusion risk.'
  }
]

export default stateAgroProfiles
