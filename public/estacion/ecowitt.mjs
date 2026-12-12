const apiBase = 'https://api.ecowitt.net/api/v3/device/';
const dayMs = 86_400_000;
const dateFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit',
});
const recent = new Map();
let inProgress;
let lastRequest = 0;

const stationDate = timestamp => dateFormat.format(new Date(timestamp));
const apiDate = timestamp => new Date(timestamp).toISOString().slice(0, 19).replace('T', ' ');
function number(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || value.trim() === '')) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function series(channel) {
  return Object.entries(channel?.list ?? {}).flatMap(([stamp, value]) => {
    const t = Number(stamp);
    const v = number(value);
    return Number.isSafeInteger(t) && t > 0 && t <= 253402300799 && v !== null ? [{ t, v }] : [];
  }).sort((a, b) => a.t - b.t);
}

async function retrieve(key, ttl, endpoint, credentials, argumentsForEndpoint) {
  const cached = recent.get(key);
  if (cached && Date.now() - cached.at < ttl) return cached;
  const delay = 1150 - (Date.now() - lastRequest);
  if (delay > 0) await new Promise(resolve => setTimeout(resolve, delay));
  const url = new URL(endpoint, apiBase);
  url.search = new URLSearchParams({
    ...credentials, temp_unitid: '1', wind_speed_unitid: '7', rainfall_unitid: '12',
    ...argumentsForEndpoint,
  });
  lastRequest = Date.now();
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(6000), redirect: 'error' });
    if (!response.ok) throw new Error('HTTP');
    const payload = await response.json();
    if (Number(payload.code) !== 0 || !payload.data || Array.isArray(payload.data)) {
      throw new Error('Ecowitt');
    }
    const result = { at: Date.now(), data: payload.data };
    recent.set(key, result);
    return result;
  } catch {
    return { data: cached?.data, warning: 'Una consulta a Ecowitt no está disponible.' };
  }
}

async function weather(credentials) {
  const now = Date.now();
  const today = stationDate(now);
  const history = (key, ttl, start, cycle, fields) => retrieve(key, ttl, 'history', credentials, {
    start_date: apiDate(start), end_date: apiDate(now), cycle_type: cycle, call_back: fields,
  });

  const live = await retrieve('current', 55_000, 'real_time', credentials, {
    call_back: 'outdoor,wind,rainfall_piezo',
  });
  const short = await history('short', 240_000, now - dayMs + 1000, '5min', 'outdoor,rainfall_piezo');
  const week = await history('week', 600_000, now - 7 * dayMs + 1000, '30min', 'outdoor,rainfall_piezo');
  const daily = await history('daily', 900_000, now - 364 * dayMs, '1day', 'rainfall_piezo');
  const outdoor = live.data?.outdoor;
  const wind = live.data?.wind;
  const rain = live.data?.rainfall_piezo;
  const dates = Object.create(null);

  for (const point of series(daily.data?.rainfall_piezo?.daily)) {
    const date = stationDate(point.t * 1000);
    if (date < today && point.v >= 0) dates[date] = { ...point, source: 'daily' };
  }

  const detailed = [
    ...series(week.data?.rainfall_piezo?.daily),
    ...series(short.data?.rainfall_piezo?.daily),
  ];
  const currentStamp = number(rain?.daily?.time);
  const currentTotal = number(rain?.daily?.value);
  if (currentStamp !== null && currentStamp > 0 && currentStamp <= now / 1000 && currentTotal !== null) {
    if (stationDate(currentStamp * 1000) === today) detailed.push({ t: currentStamp, v: currentTotal });
  }
  for (const point of detailed) {
    if (point.v < 0) continue;
    const date = stationDate(point.t * 1000);
    const stored = dates[date];
    if (!stored || (stored.source === 'provisional' && point.t > stored.t)) {
      dates[date] = { ...point, source: 'provisional' };
    }
  }

  return {
    today,
    first: stationDate(now - 363 * dayMs),
    current: {
      temperature: number(outdoor?.temperature?.value),
      time: number(outdoor?.temperature?.time),
      humidity: number(outdoor?.humidity?.value),
      wind: number(wind?.wind_speed?.value),
      gust: number(wind?.wind_gust?.value),
      direction: number(wind?.wind_direction?.value),
      rainRate: number(rain?.rain_rate?.value),
      rain24: number(rain?.['24_hours']?.value),
    },
    rain: dates,
    temperature: {
      24: series(short.data?.outdoor?.temperature),
      168: series(week.data?.outdoor?.temperature),
    },
    warnings: [...new Set([live, short, week, daily].map(result => result.warning).filter(Boolean))],
  };
}

// Rellene estos tres valores para que el navegador consulte Ecowitt.
// Quedarán visibles en el código público de la web y de GitHub.
const credentials = {
  application_key: '5E3F4692C9259E079A75813715C02866',
  api_key: '355f74d7-8dc1-42af-bcbd-8a9ddf80e4d7',
  mac: 'C8:85:41:0C:B7:A3',
};

export function ecowittConfigured() {
  return Object.values(credentials).every(value => value.trim() && !value.startsWith('PON_AQUI_'));
}

export function getWeather() {
  inProgress ??= weather(credentials).finally(() => { inProgress = undefined; });
  return inProgress;
}