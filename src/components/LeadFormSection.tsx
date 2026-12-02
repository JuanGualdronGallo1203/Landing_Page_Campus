import { useEffect, useState, type FC, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
} from 'lucide-react';
import {
  GOOGLE_FORM_CONFIG,
  submitLeadToGoogleForm,
  type CityOption,
  type IntentOption,
} from '../config/googleForm';
import { PrivacyModal } from './PrivacyModal';

interface LeadFormSectionProps {
  selectedIntent: IntentOption | '';
  onIntentChange: (intent: IntentOption) => void;
  highlightSignal: number;
}

interface FormErrors {
  intent?: string;
  fullName?: string;
  whatsapp?: string;
  email?: string;
  city?: string;
  dataConsent?: string;
}

export const LeadFormSection: FC<LeadFormSectionProps> = ({
  selectedIntent,
  onIntentChange,
  highlightSignal,
}) => {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState<CityOption | ''>('');
  const [dataConsent, setDataConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    intent: IntentOption;
  } | null>(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);

  useEffect(() => {
    if (highlightSignal === 0) return;
    // Si el usuario ya había enviado el formulario, permitimos volver a mostrar el formulario preseleccionado
    setSubmittedRecord(null);
    setSubmitError(null);
    setErrors((prev) => ({ ...prev, intent: undefined }));
    setIsHighlighted(true);

    const timer = window.setTimeout(() => setIsHighlighted(false), 1100);
    return () => window.clearTimeout(timer);
  }, [highlightSignal]);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!selectedIntent) {
      nextErrors.intent = 'Selecciona una de las tres opciones para continuar.';
    }

    const trimmedName = fullName.trim();
    if (!trimmedName) {
      nextErrors.fullName = 'Ingresa tu nombre completo.';
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = 'Tu nombre debe tener al menos 2 caracteres.';
    }

    const trimmedWhatsapp = whatsapp.trim();
    const digitsCount = trimmedWhatsapp.replace(/\D/g, '').length;
    if (!trimmedWhatsapp) {
      nextErrors.whatsapp = 'Ingresa tu número de WhatsApp.';
    } else if (
      !GOOGLE_FORM_CONFIG.validation.whatsappRegex.test(trimmedWhatsapp) ||
      digitsCount < 7
    ) {
      nextErrors.whatsapp =
        'Ingresa un número de WhatsApp válido (ej. 300 123 4567).';
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Ingresa tu correo electrónico.';
    } else if (!GOOGLE_FORM_CONFIG.validation.emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }

    if (!city) {
      nextErrors.city = 'Selecciona tu ciudad.';
    }

    if (!dataConsent) {
      nextErrors.dataConsent =
        'Debes autorizar el tratamiento de datos personales para enviar el formulario.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!selectedIntent || !city) return;

    setErrors({});
    setIsSubmitting(true);

    try {
      await submitLeadToGoogleForm({
        intent: selectedIntent,
        fullName,
        whatsapp,
        email,
        city,
        dataConsent,
      });

      setSubmittedRecord({
        fullName: fullName.trim(),
        intent: selectedIntent,
      });
      setFullName('');
      setWhatsapp('');
      setEmail('');
      setCity('');
      setDataConsent(false);
    } catch {
      setSubmitError(
        'No pudimos enviar tus datos en este momento. Verifica tu conexión e inténtalo nuevamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAfterSuccess = () => {
    setSubmittedRecord(null);
    setSubmitError(null);
    setErrors({});
  };

  return (
    <section
      id="registro"
      aria-labelledby="registro-heading"
      className="scroll-mt-8 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <div
        className={`mx-auto max-w-xl rounded-2xl border bg-[#22232D]/80 p-6 backdrop-blur-md transition-all duration-300 sm:p-8 md:p-10 ${
          isHighlighted
            ? 'border-[#7B6DF6] ring-2 ring-[#6C5CE7]/60 shadow-[0_0_45px_rgba(108,92,231,0.38)]'
            : 'border-white/20 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]'
        }`}
      >
        <div className="mb-7 text-center">
          <h2
            id="registro-heading"
            className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            Déjanos tus datos
          </h2>
          <p className="mt-2 text-sm text-[#B8BBC8] sm:text-base">
            Te escribiremos por WhatsApp con los siguientes pasos.
          </p>
        </div>

        {submittedRecord ? (
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center sm:p-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-white">
              ¡Registro recibido con éxito!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D0D4E4] sm:text-base">
              Gracias, <strong className="text-white">{submittedRecord.fullName}</strong>.
              Recibimos tu interés en{' '}
              <strong className="text-white">{submittedRecord.intent}</strong> y muy
              pronto te contactaremos por WhatsApp con los siguientes pasos.
            </p>
            <button
              type="button"
              onClick={handleResetAfterSuccess}
              className="mt-6 inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C5CE7]"
            >
              Enviar otro registro
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* 1. ¿Qué quieres hacer? */}
            <div>
              <span
                id="intent-label"
                className="mb-2 block text-sm font-semibold text-white"
              >
                ¿Qué quieres hacer? <span className="text-[#9B8CFF]">*</span>
              </span>
              <div
                role="radiogroup"
                aria-labelledby="intent-label"
                className="grid grid-cols-3 gap-2.5"
              >
                {GOOGLE_FORM_CONFIG.options.intents.map((option) => {
                  const isActive = selectedIntent === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => {
                        onIntentChange(option);
                        setErrors((prev) => ({ ...prev, intent: undefined }));
                      }}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] ${
                        isActive
                          ? 'border-[#7B6DF6] bg-[#6C5CE7] text-white shadow-[0_6px_20px_-4px_rgba(108,92,231,0.75)]'
                          : 'border-white/15 bg-[#171821]/90 text-[#B8BBC8] hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {errors.intent && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
                  {errors.intent}
                </p>
              )}
            </div>

            {/* 2. Nombre completo */}
            <div>
              <label
                htmlFor="lead-fullname"
                className="mb-1.5 block text-sm font-semibold text-white"
              >
                Nombre completo <span className="text-[#9B8CFF]">*</span>
              </label>
              <input
                id="lead-fullname"
                name="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) {
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }
                }}
                placeholder="Tu nombre y apellidos"
                className={`w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.fullName
                    ? 'ring-2 ring-rose-500 focus:ring-rose-500'
                    : 'focus:ring-[#6C5CE7]'
                }`}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* 3. Fila de 2 columnas: WhatsApp + Correo */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lead-whatsapp"
                  className="mb-1.5 block text-sm font-semibold text-white"
                >
                  WhatsApp <span className="text-[#9B8CFF]">*</span>
                </label>
                <input
                  id="lead-whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={whatsapp}
                  onChange={(e) => {
                    setWhatsapp(e.target.value);
                    if (errors.whatsapp) {
                      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                    }
                  }}
                  placeholder="300 123 4567"
                  className={`w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    errors.whatsapp
                      ? 'ring-2 ring-rose-500 focus:ring-rose-500'
                      : 'focus:ring-[#6C5CE7]'
                  }`}
                />
                {errors.whatsapp && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
                    {errors.whatsapp}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="lead-email"
                  className="mb-1.5 block text-sm font-semibold text-white"
                >
                  Correo <span className="text-[#9B8CFF]">*</span>
                </label>
                <input
                  id="lead-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="tunombre@correo.com"
                  className={`w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'ring-2 ring-rose-500 focus:ring-rose-500'
                      : 'focus:ring-[#6C5CE7]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* 4. Ciudad */}
            <div>
              <label
                htmlFor="lead-city"
                className="mb-1.5 block text-sm font-semibold text-white"
              >
                Ciudad <span className="text-[#9B8CFF]">*</span>
              </label>
              <div className="relative">
                <select
                  id="lead-city"
                  name="city"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value as CityOption);
                    if (errors.city) {
                      setErrors((prev) => ({ ...prev, city: undefined }));
                    }
                  }}
                  className={`w-full appearance-none rounded-lg bg-white px-3.5 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 ${
                    city === '' ? 'text-slate-400' : 'text-slate-900'
                  } ${
                    errors.city
                      ? 'ring-2 ring-rose-500 focus:ring-rose-500'
                      : 'focus:ring-[#6C5CE7]'
                  }`}
                >
                  <option value="" disabled>
                    Selecciona
                  </option>
                  {GOOGLE_FORM_CONFIG.options.cities.map((cityOption) => (
                    <option
                      key={cityOption}
                      value={cityOption}
                      className="text-slate-900"
                    >
                      {cityOption}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500"
                />
              </div>
              {errors.city && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
                  {errors.city}
                </p>
              )}
            </div>

            {/* 5. Autorización de tratamiento de datos */}
            <div>
              <label
                htmlFor="lead-consent"
                className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#B8BBC8] sm:text-sm"
              >
                <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <input
                    id="lead-consent"
                    name="dataConsent"
                    type="checkbox"
                    checked={dataConsent}
                    onChange={(e) => {
                      setDataConsent(e.target.checked);
                      if (errors.dataConsent) {
                        setErrors((prev) => ({ ...prev, dataConsent: undefined }));
                      }
                    }}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 items-center justify-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#9B8CFF] ${
                      dataConsent
                        ? 'border-[#6C5CE7] bg-[#6C5CE7] text-white'
                        : errors.dataConsent
                          ? 'border-rose-400 bg-[#171821]'
                          : 'border-white/30 bg-[#171821]'
                    }`}
                  >
                    {dataConsent && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                </span>
                <span>
                  Autorizo a Campuslands el tratamiento de mis datos personales según
                  la Ley 1581 de 2012 y sus{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsPrivacyOpen(true);
                    }}
                    className="font-medium text-white underline decoration-white/60 underline-offset-2 transition-colors hover:text-[#9B8CFF] hover:decoration-[#9B8CFF]"
                  >
                    Políticas de privacidad de datos
                  </button>
                  . <span className="text-[#9B8CFF]">*</span>
                </span>
              </label>
              {errors.dataConsent && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
                  {errors.dataConsent}
                </p>
              )}
            </div>

            {submitError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200 sm:text-sm"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Botón de envío */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-6 py-3.5 text-base font-bold text-white shadow-[0_8px_28px_-6px_rgba(108,92,231,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7055F8] hover:to-[#7B6DF6] hover:shadow-[0_12px_32px_-4px_rgba(123,109,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Enviando...</span>
                </>
              ) : (
                <span>Enviar</span>
              )}
            </button>

            <p className="text-center text-xs text-[#8E93A4]">
              *Aplican términos y condiciones del programa de embajadores.
            </p>
          </form>
        )}
      </div>

      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </section>
  );
};
