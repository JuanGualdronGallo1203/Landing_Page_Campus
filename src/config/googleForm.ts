export const GOOGLE_FORM_CONFIG = {
  viewFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSf4HnWFKUfgmkoCdETtHxCNff0DKiCykefuzYEi8Adcwz7AOg/viewform',
  formResponseUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSf4HnWFKUfgmkoCdETtHxCNff0DKiCykefuzYEi8Adcwz7AOg/formResponse',
  entries: {
    intent: 'entry.1177078909',
    fullName: 'entry.1265285494',
    whatsapp: 'entry.186011764',
    email: 'entry.1217730644',
    city: 'entry.191908208',
    dataConsent: 'entry.856926066',
  },
  options: {
    intents: ['Formarme', 'Referir', 'Los dos'] as const,
    cities: [
      'Bucaramanga',
      'Floridablanca',
      'Girón',
      'Piedecuesta',
      'Bogotá',
      'Cúcuta',
      'Tibú',
      'Barranquilla',
      'Otra ciudad',
    ] as const,
    dataConsentAccepted: 'Sí, autorizo el tratamiento de mis datos personales',
  },
  validation: {
    whatsappRegex: /^[0-9+\s()-]{7,15}$/,
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  },
} as const;

export type IntentOption = (typeof GOOGLE_FORM_CONFIG.options.intents)[number];
export type CityOption = (typeof GOOGLE_FORM_CONFIG.options.cities)[number];

export interface LeadFormPayload {
  intent: IntentOption;
  fullName: string;
  whatsapp: string;
  email: string;
  city: CityOption;
  dataConsent: boolean;
}

/**
 * Envía los datos del formulario directamente al endpoint formResponse de Google Forms
 * usando mode: 'no-cors' para evitar bloqueos CORS y mantener al usuario en la landing.
 */
export async function submitLeadToGoogleForm(payload: LeadFormPayload): Promise<void> {
  if (!payload.dataConsent) {
    throw new Error('Debes autorizar el tratamiento de datos personales.');
  }

  const params = new URLSearchParams();
  params.append(GOOGLE_FORM_CONFIG.entries.intent, payload.intent);
  params.append(GOOGLE_FORM_CONFIG.entries.fullName, payload.fullName.trim());
  params.append(GOOGLE_FORM_CONFIG.entries.whatsapp, payload.whatsapp.trim());
  params.append(GOOGLE_FORM_CONFIG.entries.email, payload.email.trim());
  params.append(GOOGLE_FORM_CONFIG.entries.city, payload.city);
  params.append(
    GOOGLE_FORM_CONFIG.entries.dataConsent,
    GOOGLE_FORM_CONFIG.options.dataConsentAccepted
  );

  await fetch(GOOGLE_FORM_CONFIG.formResponseUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString(),
  });
}
