// Google Analytics loads only after the visitor accepts it.
import { site } from '../data/site';

const KEY = 'denisprimc_analytics_consent'; // same key as the old site, so earlier choices still count
export type Choice = 'accepted' | 'rejected' | null;

// Storage can be blocked by the browser, so every access is guarded.
export function readChoice(): Choice {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch {
    return null;
  }
}

export function saveChoice(choice: 'accepted' | 'rejected') {
  try {
    localStorage.setItem(KEY, choice);
  } catch {}
  if (choice === 'accepted') loadAnalytics();
  else clearAnalytics();
}

let loaded = false;
export function loadAnalytics() {
  if (loaded) return;
  loaded = true;
  const w = window as unknown as { dataLayer: unknown[]; [key: string]: unknown };
  w[`ga-disable-${site.analyticsId}`] = false;
  w.dataLayer = w.dataLayer || [];
  function gtag(..._args: unknown[]) {
    w.dataLayer.push(arguments); // Google's tag needs the real arguments object
  }
  gtag('js', new Date());
  gtag('config', site.analyticsId, { anonymize_ip: true });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`;
  document.head.append(script);
}

function clearAnalytics() {
  (window as unknown as Record<string, unknown>)[`ga-disable-${site.analyticsId}`] = true;
  loaded = false;
  const host = location.hostname.replace(/^www\./, '');
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!name.startsWith('_ga')) continue;
    for (const domain of ['', `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}
