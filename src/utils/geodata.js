// Simple geo-data utilities: fetch weather and soil details for given lat/lon

export async function fetchWeatherSummary(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=precipitation&daily=precipitation_sum,temperature_2m_mean&current_weather=true&forecast_days=1&past_days=7`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('weather_fetch_failed');
  const data = await res.json();

  const precipList = Array.isArray(data?.daily?.precipitation_sum) ? data.daily.precipitation_sum : [];
  const tempList = Array.isArray(data?.daily?.temperature_2m_mean) ? data.daily.temperature_2m_mean : [];

  const avgPrecip = precipList.length
    ? precipList.reduce((acc, val) => acc + (typeof val === 'number' ? val : 0), 0) / precipList.length
    : data?.current_weather?.precipitation ?? 0;

  const tempMean = tempList.length
    ? tempList.reduce((acc, val) => acc + (typeof val === 'number' ? val : 0), 0) / tempList.length
    : data?.current_weather?.temperature ?? null;

  let rainfall = 'low';
  if (avgPrecip >= 20) rainfall = 'high';
  else if (avgPrecip >= 5) rainfall = 'moderate';

  let climate = 'temperate';
  if (tempMean != null) {
    if (tempMean >= 27 && rainfall !== 'low') climate = 'tropical';
    else if (tempMean >= 30 && rainfall === 'low') climate = 'arid';
    else if (tempMean <= 18 && rainfall !== 'high') climate = 'cool';
    else climate = 'temperate';
  }

  return {
    rainfall,
    climate,
    avgDailyPrecip: avgPrecip,
    precipSamples: precipList,
    tempMean
  };
}

export async function fetchSoilType(lat, lon) {
  // SoilGrids sand/silt/clay at 0-5cm depth, Q50 median
  const url = `https://rest.isric.org/soilgrids/v2.0/properties/query?lon=${lon}&lat=${lat}&property=sand&property=silt&property=clay&depth=0-5cm&value=Q50`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('soil_fetch_failed');
  const data = await res.json();

  const props = data?.properties?.layers || [];
  const getVal = (name) => {
    const layer = props.find((l) => l?.name === name);
    const stat = layer?.depths?.[0]?.values?.Q50;
    return typeof stat === 'number' ? stat : null;
    };
  const sand = getVal('sand');
  const silt = getVal('silt');
  const clay = getVal('clay');

  // Fallback if missing
  if (sand == null || silt == null || clay == null) {
    return {
      label: 'loam',
      fractions: null
    };
  }

  let label = 'loam';
  if (sand >= 70) label = 'sandy';
  else if (clay >= 35) label = 'clay';

  return {
    label,
    fractions: {
      sand,
      silt,
      clay
    }
  };
}

export async function reverseGeocode(lat, lon) {
  const empty = { displayName: '', state: '' }

  async function viaOpenMeteo(){
    const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1&language=en`
    const res = await fetch(url)
    if (!res.ok) throw new Error('geocode_failed')
    const data = await res.json()
    const place = data?.results?.[0]
    if (!place) return empty
    const parts = [place.name, place.admin1, place.country].filter(Boolean)
    const unique = []
    for (const part of parts){
      if (!unique.includes(part)) unique.push(part)
    }
    return {
      displayName: unique.slice(0, 2).join(', '),
      state: place.admin1 || ''
    }
  }

  async function viaNominatim(){
    const url = `https://geocode.maps.co/reverse?lat=${lat}&lon=${lon}`
    const res = await fetch(url)
    if (!res.ok) throw new Error('geocode_failed')
    const data = await res.json()
    const addr = data?.address || {}
    const locality = addr.village || addr.town || addr.city || addr.hamlet || addr.suburb || addr.state_district || addr.district || addr.county || addr.state
    const state = addr.state || addr.state_district || addr.region || ''
    const region = state || addr.country
    if (!locality && !region) {
      return {
        displayName: data?.display_name || '',
        state
      }
    }
    if (locality && region && locality !== region) {
      return {
        displayName: `${locality}, ${region}`,
        state
      }
    }
    return {
      displayName: locality || region || '',
      state
    }
  }

  const primary = await viaOpenMeteo().catch(() => empty)
  if (primary.displayName || primary.state) return primary
  return await viaNominatim().catch(() => empty)
}

export async function fetchGeoDetails(lat, lon) {
  const [weather, soil, locationInfo] = await Promise.all([
    fetchWeatherSummary(lat, lon).catch(() => ({ rainfall: null, climate: null })),
    fetchSoilType(lat, lon).catch(() => null),
    reverseGeocode(lat, lon).catch(() => ({ displayName: '', state: '' }))
  ])
  const soilData = soil || { label: 'loam', fractions: null }
  return {
    rainfall: weather.rainfall || 'moderate',
    climate: weather.climate || 'temperate',
    soil: soilData.label,
    meta: weather,
    soilDetail: soilData,
    locationName: locationInfo.displayName || '',
    state: locationInfo.state || '',
    latitude: lat,
    longitude: lon
  }
}
