export type AnalyticsParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const VISIT_COUNT_KEY = 'campuslands_visit_count';
const SESSION_COUNTED_KEY = 'campuslands_session_counted';

const FORBIDDEN_PII_KEYS = new Set([
  'name',
  'fullname',
  'full_name',
  'nombre',
  'email',
  'correo',
  'whatsapp',
  'phone',
  'telefono',
]);

let isInitialized = false;

function getMeasurementId(): string {
  return (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();
}

function sanitizeParams(params?: AnalyticsParams): AnalyticsParams | undefined {
  if (!params) return undefined;

  const clean: AnalyticsParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (!FORBIDDEN_PII_KEYS.has(key.toLowerCase())) {
      clean[key] = value;
    }
  }
  return clean;
}

export function trackEvent(
  eventName: string,
  params?: AnalyticsParams
): void {
  const cleanParams = sanitizeParams(params);
  const gaId = getMeasurementId();

  if (
    gaId &&
    typeof window !== 'undefined' &&
    typeof window.gtag === 'function'
  ) {
    if (cleanParams) {
      window.gtag('event', eventName, cleanParams);
    } else {
      window.gtag('event', eventName);
    }
    return;
  }

  if (import.meta.env.DEV) {
    console.debug('[GA4 Dev Event]', eventName, cleanParams ?? {});
  }
}

function trackVisitAndRecurrence(): void {
  let visitCount = 1;

  try {
    const alreadyCounted = sessionStorage.getItem(SESSION_COUNTED_KEY);
    const rawStored = localStorage.getItem(VISIT_COUNT_KEY);
    const parsedStored = rawStored ? Number.parseInt(rawStored, 10) : 0;
    const safeStored =
      Number.isFinite(parsedStored) && parsedStored > 0 ? parsedStored : 0;

    if (!alreadyCounted) {
      visitCount = safeStored + 1;
      localStorage.setItem(VISIT_COUNT_KEY, String(visitCount));
      sessionStorage.setItem(SESSION_COUNTED_KEY, 'true');
    } else {
      visitCount = Math.max(safeStored, 1);
    }
  } catch {
    visitCount = 1;
  }

  const isReturningUser = visitCount > 1;
  const gaId = getMeasurementId();

  if (
    gaId &&
    typeof window !== 'undefined' &&
    typeof window.gtag === 'function'
  ) {
    window.gtag('set', 'user_properties', {
      visit_count: visitCount,
      is_returning_user: isReturningUser,
    });
  }

  trackEvent('landing_visit', {
    visit_count: visitCount,
    is_returning_user: isReturningUser,
  });
}

export function initGA(): void {
  if (isInitialized || typeof window === 'undefined') {
    return;
  }
  isInitialized = true;

  const gaId = getMeasurementId();
  if (!gaId) {
    if (import.meta.env.DEV) {
      console.info(
        '[GA4] VITE_GA_MEASUREMENT_ID no configurada; eventos en modo silencioso (dev).'
      );
    }
    trackVisitAndRecurrence();
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag.js requiere el objeto IArguments en dataLayer
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }

  const existingScript = document.querySelector(
    `script[data-ga-id="${gaId}"], script[src*="googletagmanager.com/gtag/js"]`
  );
  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    script.dataset.gaId = gaId;
    document.head.appendChild(script);
  }

  window.gtag('js', new Date());
  window.gtag('config', gaId);

  trackVisitAndRecurrence();
}
