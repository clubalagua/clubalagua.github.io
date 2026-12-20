import { fetchWeather } from './weather-api.js';

const panel = document.querySelector('#meteo');
const offline = panel.querySelector('.station-offline');
const live = panel.querySelector('.station-live');
const liveTime = live.querySelector('time');
const fields = panel.querySelectorAll('[data-reading]');
const needle = panel.querySelector('[data-wind-needle]');
const directions = panel.querySelectorAll('.wind-dial text');
const language = document.getElementById('site-language');
const refreshInterval = 120 * 1000;
const requestTimeout = 10 * 1000;

let connecting = true;
let readings = {};
let request;
let refreshTimer;
let expiryTimer;
let lastAttempt;

function render() {
  clearTimeout(expiryTimer);
  const now = Date.now();
  const locale = language.value || document.documentElement.lang;
  const format = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1
  });
  let nextExpiry = Infinity;
  let latestMeasurement = 0;

  function currentValue(name) {
    const reading = readings[name];
    if (!reading || reading.expiresAt < now) return null;
    nextExpiry = Math.min(nextExpiry, reading.expiresAt);
    latestMeasurement = Math.max(latestMeasurement, reading.measuredAt);
    return reading.value;
  }

  for (const field of fields) {
    const value = currentValue(field.dataset.reading);
    field.textContent = value === null ? '-' : format.format(value);
  }

  const direction = currentValue('windDirection');
  const hasDirection = direction !== null;
  needle.toggleAttribute('hidden', !hasDirection);
  if (hasDirection) needle.setAttribute('transform', `rotate(${direction} 120 120)`);

  const cardinal = hasDirection ? Math.round(direction / 45) % directions.length : -1;
  directions.forEach((label, index) => {
    label.classList.toggle('wind-cardinal-current', index === cardinal);
  });

  offline.querySelector('[data-connecting]').hidden = !connecting;
  offline.querySelector('[data-offline]').hidden = connecting;
  offline.hidden = Number.isFinite(nextExpiry);
  live.hidden = !offline.hidden;
  if (!live.hidden) {
    const measuredAt = new Date(latestMeasurement);
    liveTime.dateTime = measuredAt.toISOString();
    liveTime.textContent = new Intl.DateTimeFormat(locale, {
      dateStyle: 'short',
      hourCycle: 'h23',
      timeStyle: 'short',
      timeZone: 'Europe/Madrid'
    }).format(measuredAt);
  }

  offline.style.display = offline.hidden ? 'none' : '';
  if (offline.hidden) expiryTimer = setTimeout(render, nextExpiry - now + 1);
}

async function refresh() {
  if (request) return;
  const controller = new AbortController();
  request = controller;
  lastAttempt = performance.now();
  const timeout = setTimeout(() => controller.abort(), requestTimeout);

  try {
    const result = await fetchWeather(controller.signal);
    if (request === controller) readings = result;
  } catch {
    if (request === controller) readings = {};
  } finally {
    clearTimeout(timeout);
    if (request === controller) {
      connecting = false;
      request = null;
      render();
    }
  }
}

function start() {
  refresh();
  refreshTimer = setInterval(refresh, refreshInterval);
}

window.addEventListener('pagehide', () => {
  clearInterval(refreshTimer);
  request?.abort();
  request = null;
  connecting = true;
  readings = {};
  render();
});

window.addEventListener('pageshow', event => {
  if (event.persisted) start();
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  render();
  if (!request && performance.now() - lastAttempt >= refreshInterval) {
    clearInterval(refreshTimer);
    start();
  }
});

language.addEventListener('change', render);

start();
