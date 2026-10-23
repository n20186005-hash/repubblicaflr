// Meteo lato server per Piazza della Repubblica, Firenze.
// Fonte dati: Open-Meteo (servizio dati meteorologici). Il testo mostrato
// all'utente descrive solo il meteo e i consigli di visita; non vengono
// esposti dettagli tecnici sul servizio dati.
import type { Lang } from '../i18n/ui';

export const LAT = 43.7714263;
export const LON = 11.254019;

// Costruisce l'URL della forecast di Open-Meteo (corrente + 7 giorni).
export function buildForecastUrl(): string {
  const params = new URLSearchParams({
    latitude: String(LAT),
    longitude: String(LON),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,uv_index_max',
    wind_speed_unit: 'kmh',
    timezone: 'Europe/Rome',
    forecast_days: '7'
  });
  return `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
}

export interface CurrentWeather {
  temperature: number;
  apparent: number;
  humidity: number;
  precipProb: number;
  code: number;
  windKmh: number;
}

export interface DayForecast {
  date: string;
  code: number;
  tMax: number;
  tMin: number;
  precipProb: number;
  windKmh: number;
  uv: number;
}

export interface WeatherData {
  current: CurrentWeather;
  days: DayForecast[];
  updatedAt: string;
}

// Mappa WMO weather code -> testo (it/en) + icona.
const WMO: Record<number, { it: string; en: string; icon: string }> = {
  0: { it: 'Sereno', en: 'Clear sky', icon: '☀️' },
  1: { it: 'Prevalentemente sereno', en: 'Mainly clear', icon: '🌤️' },
  2: { it: 'Parzialmente nuvoloso', en: 'Partly cloudy', icon: '⛅' },
  3: { it: 'Nuvoloso', en: 'Overcast', icon: '☁️' },
  45: { it: 'Nebbia', en: 'Fog', icon: '🌫️' },
  48: { it: 'Nebbia con brina', en: 'Rime fog', icon: '🌫️' },
  51: { it: 'Pioviggine leggera', en: 'Light drizzle', icon: '🌦️' },
  53: { it: 'Pioviggine', en: 'Drizzle', icon: '🌦️' },
  55: { it: 'Pioviggine densa', en: 'Dense drizzle', icon: '🌦️' },
  56: { it: 'Pioviggine gelata', en: 'Freezing drizzle', icon: '🌧️' },
  57: { it: 'Pioviggine gelata intensa', en: 'Freezing drizzle', icon: '🌧️' },
  61: { it: 'Pioggia debole', en: 'Slight rain', icon: '🌧️' },
  63: { it: 'Pioggia', en: 'Rain', icon: '🌧️' },
  65: { it: 'Pioggia forte', en: 'Heavy rain', icon: '🌧️' },
  66: { it: 'Pioggia gelata', en: 'Freezing rain', icon: '🌧️' },
  67: { it: 'Pioggia gelata intensa', en: 'Heavy freezing rain', icon: '🌧️' },
  71: { it: 'Neve debole', en: 'Slight snow', icon: '🌨️' },
  73: { it: 'Neve', en: 'Snow', icon: '🌨️' },
  75: { it: 'Neve forte', en: 'Heavy snow', icon: '🌨️' },
  77: { it: 'Grani di neve', en: 'Snow grains', icon: '🌨️' },
  80: { it: 'Rovesci deboli', en: 'Slight showers', icon: '🌦️' },
  81: { it: 'Rovesci', en: 'Showers', icon: '🌧️' },
  82: { it: 'Rovesci violenti', en: 'Violent showers', icon: '⛈️' },
  85: { it: 'Rovesci di neve deboli', en: 'Slight snow showers', icon: '🌨️' },
  86: { it: 'Rovesci di neve', en: 'Snow showers', icon: '🌨️' },
  95: { it: 'Temporale', en: 'Thunderstorm', icon: '⛈️' },
  96: { it: 'Temporale con grandine', en: 'Thunderstorm with hail', icon: '⛈️' },
  99: { it: 'Temporale violento con grandine', en: 'Severe thunderstorm with hail', icon: '⛈️' }
};

export function wmoText(code: number, lang: Lang): string {
  const entry = WMO[code] ?? WMO[3];
  return lang === 'it' ? entry.it : entry.en;
}

export function wmoIcon(code: number): string {
  return (WMO[code] ?? WMO[3]).icon;
}

// Convert km/h in scala Beaufort (0-12).
export function beaufort(kmh: number): number {
  const bands = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];
  let level = 0;
  for (let i = 0; i < bands.length; i++) {
    if (kmh >= bands[i]) level = i + 1;
  }
  return level;
}

export function uvLevel(uv: number, lang: Lang): string {
  if (uv < 3) return lang === 'it' ? 'Basso' : 'Low';
  if (uv < 6) return lang === 'it' ? 'Moderato' : 'Moderate';
  if (uv < 8) return lang === 'it' ? 'Alto' : 'High';
  if (uv < 11) return lang === 'it' ? 'Molto alto' : 'Very high';
  return lang === 'it' ? 'Estremo' : 'Extreme';
}

export interface Advice {
  risk: string[]; // Avvisi di sicurezza (in cima, solo se applicabile)
  outfit: string[]; // Come vestirsi
  plan: string[]; // Cosa fare / giro
  items: string[]; // Cosa portare
}

// Motore di suggerimenti: deriva consigli dinamici e leggibili dal meteo
// corrente. Ogni voce è associata a una condizione concreta; se la condizione
// non si verifica, la voce non viene mostrata (nessun elenco fisso).
// Le voci di rischio sono derivate dal meteo stesso (non da fonti di allerta
// ufficiali, non disponibili via API aperta) e hanno tono cautelativo.
export function buildAdvice(d: WeatherData, lang: Lang): Advice {
  const cur = d.current;
  const today = d.days[0];
  const tMax = today?.tMax ?? cur.temperature;
  const tMin = today?.tMin ?? cur.temperature;
  const uv = today?.uv ?? 0;
  const code = cur.code;

  const isDrizzle = [51, 53, 55, 56, 57].includes(code);
  const isRain = [61, 63, 65, 66, 67, 80, 81, 82].includes(code);
  const isHeavyRain = [65, 66, 67, 82].includes(code);
  const isStorm = code >= 95;
  const isSnow = [71, 73, 75, 77, 85, 86].includes(code);
  const isFog = code === 45 || code === 48;
  const wind = beaufort(cur.windKmh);
  const diff = tMax - tMin;

  const it = lang === 'it';
  const t = (itStr: string, enStr: string) => (it ? itStr : enStr);
  const advice: Advice = { risk: [], outfit: [], plan: [], items: [] };

  // ---- Rischio (⚠️, solo se applicabile) ----
  if (isStorm) {
    advice.risk.push(
      t(
        'Temporale in corso: cerca riparo sotto i loggiati e negli spazi chiusi, evita la piazza aperta e le strutture isolate.',
        'Thunderstorm: take shelter under the loggias and indoors, avoid the open square and isolated structures.'
      )
    );
  }
  if (isHeavyRain) {
    advice.risk.push(
      t(
        'Pioggia intensa: la pavimentazione storica e le scalinate diventano scivolose; riduci i tempi all’aperto e privilegia i portici e i locali coperti.',
        'Heavy rain: historic paving and steps get slippery; limit time outdoors and prefer the porticoes and covered venues.'
      )
    );
  }
  if (wind >= 7) {
    advice.risk.push(
      t(
        'Vento forte: fissa cappelli e oggetti leggeri, stai lontano da strutture temporanee e da punti sopraelevati.',
        'Strong wind: secure hats and light objects, keep away from temporary structures and elevated spots.'
      )
    );
  }
  if (isFog) {
    advice.risk.push(
      t(
        'Visibilità ridotta: fai attenzione a attraversare e a scattare foto, la vista sulla città è limitata.',
        'Low visibility: take care when crossing and photographing, the city view is limited.'
      )
    );
  }

  // ---- Pioggia / probabilità di pioggia ----
  if (cur.precipProb >= 60) {
    advice.plan.push(
      t(
        'Alta probabilità di pioggia: tieni a portata di mano un riparo e un capo impermeabile.',
        'High chance of rain: keep some rain gear and a waterproof layer within reach.'
      )
    );
    advice.items.push(t('Ombrello o impermeabile.', 'Umbrella or raincoat.'));
  }
  if (isRain || isSnow) {
    advice.outfit.push(
      t('Capi impermeabili e calzature con suola antiscivolo.', 'Waterproof layers and non-slip footwear.')
    );
    advice.plan.push(
      t(
        'I portici, i caffè storici e i musei vicini restano godibili anche con la pioggia.',
        'The porticoes, historic cafés and nearby museums stay enjoyable even in the rain.'
      )
    );
  } else if (isDrizzle) {
    advice.plan.push(
      t(
        'Pioviggine leggera: il lastricato può essere scivoloso, cammina con calma.',
        'Light drizzle: paving may be slippery, walk at an easy pace.'
      )
    );
    advice.items.push(t('Un ombrello pieghevole.', 'A folding umbrella.'));
  }

  // ---- Caldo / indice UV ----
  if (tMax >= 32) {
    advice.outfit.push(t('Abbigliamento leggero e traspirante.', 'Light, breathable clothing.'));
    advice.plan.push(
      t(
        'Evita le ore centrali all’aperto e cerca ombra tra un monumento e l’altro.',
        'Avoid the midday hours outdoors and seek shade between monuments.'
      )
    );
    advice.items.push(t('Acqua da bere e protezione solare.', 'Drinking water and sun protection.'));
  }
  if (uv >= 5) {
    advice.plan.push(
      t(
        'Luce forte: proteggiti quando stai all’aperto a lungo.',
        'Strong light: protect yourself during long outdoor stretches.'
      )
    );
    advice.items.push(t('Crema solare, cappello e occhiali da sole.', 'Sunscreen, hat and sunglasses.'));
  }

  // ---- Freddo / escursione termica ----
  if (diff > 8) {
    advice.outfit.push(
      t(
        'Marcia escursione termica: porta un capo leggero da mettere o togliere durante il giorno.',
        'Big day–night swing: bring a light layer you can add or remove through the day.'
      )
    );
  }
  if (tMin <= 10) {
    advice.outfit.push(t('Mattina e sera fresche: giacca calda e una sciarpa.', 'Cool mornings and evenings: a warm jacket and a scarf.'));
    advice.items.push(t('Una sciarpa o un capo in più per le ore fredde.', 'A scarf or extra layer for the cold hours.'));
  }

  // ---- Vento moderato ----
  if (wind >= 5 && wind < 7) {
    advice.plan.push(
      t(
        'Vento vivace: sui loggiati e in quota presta attenzione, i cappelli si volano via.',
        'Breezy: on the loggias and elevated spots take care, hats can blow away.'
      )
    );
    advice.items.push(t('Evita cappelli a tesa larga o tienili fermi.', 'Avoid wide-brim hats or keep them secured.'));
  }

  // ---- Sereno / nuvoloso ----
  if (code <= 2 && tMax < 32) {
    advice.plan.push(
      t(
        'Giornata limpida: ideale per passeggiare e fotografare l’Arcone e la Colonna dell’Abbondanza; scegli l’alba o il tramonto per la luce migliore.',
        'Clear day: ideal for a walk and to photograph the Arcone and the Column of Abundance; pick sunrise or sunset for the best light.'
      )
    );
    advice.items.push(t('Non dimenticare la protezione solare.', 'Don’t forget sun protection.'));
  } else if (code === 3) {
    advice.plan.push(
      t(
        'Cielo nuvoloso: luce diffusa per le fotografie; pianifica il tempo all’aperto in base alle condizioni effettive.',
        'Cloudy sky: diffuse light for photographs; plan outdoor time according to the actual conditions.'
      )
    );
  }

  return advice;
}

// Parsing della risposta Open-Meteo -> WeatherData.
function parse(json: any): WeatherData {
  const c = json.current;
  const d = json.daily;
  const finite = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
  if (!c || !['temperature_2m','apparent_temperature','relative_humidity_2m','weather_code','wind_speed_10m'].every(k => finite(c[k])) || typeof c.time !== 'string' || !/^\d{4}-\d{2}-\d{2}T/.test(c.time) || !d || !Array.isArray(d.time) || d.time.length !== 7 || !d.time.every((v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) || !['weather_code','temperature_2m_max','temperature_2m_min','precipitation_probability_max','wind_speed_10m_max','uv_index_max'].every(k => Array.isArray(d[k]) && d[k].length === 7 && d[k].every(finite))) throw new Error('Weather data unavailable');
  const within = (v: number, low: number, high: number) => v >= low && v <= high;
  const codes = new Set([0,1,2,3,45,48,51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,99]);
  if (!within(c.temperature_2m,-100,65) || !within(c.apparent_temperature,-120,80) || !within(c.relative_humidity_2m,0,100) || !within(c.wind_speed_10m,0,500) || !codes.has(c.weather_code) || !d.time.every((_: string,i: number) => codes.has(d.weather_code[i]) && within(d.temperature_2m_min[i],-100,65) && within(d.temperature_2m_max[i],-100,65) && d.temperature_2m_min[i] <= d.temperature_2m_max[i] && within(d.precipitation_probability_max[i],0,100) && within(d.wind_speed_10m_max[i],0,500) && within(d.uv_index_max[i],0,50))) throw new Error('Weather values unavailable');
  const days: DayForecast[] = [];
  const n = Math.min(d.time.length, 7);
  for (let i = 0; i < n; i++) {
    days.push({
      date: d.time[i],
      code: d.weather_code[i],
      tMax: d.temperature_2m_max[i],
      tMin: d.temperature_2m_min[i],
      precipProb: d.precipitation_probability_max[i] ?? 0,
      windKmh: d.wind_speed_10m_max[i] ?? 0,
      uv: d.uv_index_max[i] ?? 0
    });
  }
  return {
    current: {
      temperature: c.temperature_2m,
      apparent: c.apparent_temperature,
      humidity: c.relative_humidity_2m,
      precipProb: d.precipitation_probability_max[0],
      code: c.weather_code,
      windKmh: c.wind_speed_10m
    },
    days,
    updatedAt: c.time
  };
}

// Cache in memoria (fallback locale) + Cloudflare Cache API (runtime Worker).
const memory = new Map<string, { data: WeatherData; ts: number }>();
const TTL_MS = 10 * 60 * 1000;

export async function getWeather(): Promise<WeatherData> {
  const url = buildForecastUrl(), now = Date.now();
  const cached = memory.get(url);
  if (cached && now - cached.ts < TTL_MS) return cached.data;
  let edgeCache: Cache | undefined;
  const request = new Request(url);
  try {
    if (typeof caches !== 'undefined') {
      const cache = (caches as CacheStorage & {default: Cache}).default;
      edgeCache = cache;
      const hit = await cache.match(request);
      if (hit?.ok) { const data = parse(await hit.json()); memory.set(url, {data, ts:now}); return data; }
    }
  } catch { /* Invalid or unavailable cache is not a successful forecast. */ }
  const response = await fetch(request, {signal: AbortSignal.timeout(4500)});
  if (!response.ok) throw new Error('Weather upstream unavailable');
  const raw = await response.json(), data = parse(raw);
  memory.set(url, {data, ts:now});
  if (edgeCache) { const headers = new Headers({'Content-Type':'application/json','Cache-Control':'public, max-age=600'}); edgeCache.put(request,new Response(JSON.stringify(raw),{headers})).catch(() => {}); }
  return data;
}
