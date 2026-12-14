const endpoint = 'https://alagua-weather-api.clubalagua.workers.dev/current';
const maxAge = 5 * 60 * 1000;

const fields = {
  windSpeed: ['wind', 'wind_speed', ['knots']],
  windGust: ['wind', 'wind_gust', ['knots']],
  windDirection: ['wind', 'wind_direction', ['º', '°']],
  temperature: ['outdoor', 'temperature', ['℃', '°C']],
  humidity: ['outdoor', 'humidity', ['%']],
  pressure: ['pressure', 'relative', ['hPa']],
  dailyRain: ['rainfall', 'daily', ['mm']]
};

function parseNumber(value) {
  return typeof value === 'string' && /^-?\d+(\.\d+)?$/.test(value.trim()) ? Number(value) : NaN;
}

function validValue(name, value) {
  if (!Number.isFinite(value)) return false;
  if (name === 'temperature') return true;
  if (name === 'windDirection') return value >= 0 && value <= 360;
  if (name === 'humidity') return value >= 0 && value <= 100;
  return value >= 0;
}

export async function fetchWeather(signal) {
  const response = await fetch(endpoint, { signal, credentials: 'omit' });
  if (!response.ok) throw new Error('HTTP ' + response.status);

  const data = await response.json();
  const now = Date.now();
  const readings = {};

  for (const [name, [group, field, units]] of Object.entries(fields)) {
    const reading = data?.[group]?.[field];
    if (!units.includes(reading?.unit)) continue;

    const value = parseNumber(reading.value);
    const seconds = parseNumber(reading.time);
    const measuredAt = seconds * 1000;
    const expiresAt = measuredAt + maxAge;
    if (validValue(name, value) && Number.isSafeInteger(seconds) && seconds > 0 &&
        measuredAt <= now && expiresAt >= now) {
      readings[name] = { value, measuredAt, expiresAt };
    }
  }

  return readings;
}
