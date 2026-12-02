import { useEffect, useState, type FC, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import {
  GOOGLE_FORM_CONFIG,
  submitLeadToGoogleForm,
  type CityOption,
  type IntentOption,
} from '../config/googleForm';
import { trackEvent } from '../utils/analytics';
import { PrivacyModal } from './PrivacyModal';
import { Reveal } from './Reveal';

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

      trackEvent('generate_lead', {
        intent: selectedIntent,
        city,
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

  const activeIntentIndex = selectedIntent
    ? GOOGLE_FORM_CONFIG.options.intents.indexOf(selectedIntent)
    : -1;

  return (
    <section
      id="registro"
      aria-labelledby="registro-heading"
      className="scroll-mt-24 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <Reveal>
        {/* Marco iluminado de 1px alrededor del formulario */}
        <div
          className={`mx-auto max-w-xl rounded-[22px] p-[1px] transition-all duration-300 ${
            isHighlighted
              ? 'bg-gradient-to-b from-[#9B8CFF] via-[#6C5CE7] to-cyan-400/70 shadow-[0_0_55px_rgba(108,92,231,0.48)]'
              : 'bg-gradient-to-b from-white/25 via-[#6C5CE7]/40 to-white/10 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)]'
          }`}
        >
          <div className="relative overflow-hidden rounded-[21px] bg-[#22232D]/95 p-6 backdrop-blur-xl sm:p-8 md:p-10">
            {/* Resplandor superior sutil */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-[#6C5CE7]/20 blur-3xl"
            />

            <div className="relative z-10 mb-7 text-center">
              <h2
                id="registro-heading"
                className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Déjanos tus datos
              </h2>
              <p className="mt-2 text-sm text-[#B8BBC8] sm:text-base">
                Te escribiremos por WhatsApp con los siguientes pasos.
              </p>

              {selectedIntent && !submittedRecord && (
                <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#7B6DF6]/40 bg-[#6C5CE7]/15 px-3.5 py-1 text-xs font-semibold text-[#D6D2FF]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FFD166]" />
                  <span>Opción seleccionada: {selectedIntent}</span>
                </div>
              )}
            </div>

            {submittedRecord ? (
              <div className="relative z-10 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-6 text-center sm:p-8">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.3)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  ¡Registro recibido con éxito!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D0D4E4] sm:text-base">
                  Gracias,{' '}
                  <strong className="text-white">
                    {submittedRecord.fullName}
                  </strong>
                  . Recibimos tu interés en{' '}
                  <strong className="text-white">
                    {submittedRecord.intent}
                  </strong>{' '}
                  y muy pronto te contactaremos por WhatsApp con los siguientes
                  pasos.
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
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 space-y-5"
              >
                {/* 1. ¿Qué quieres hacer? — Segmented pill deslizante */}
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
                    className="relative grid grid-cols-3 rounded-2xl border border-white/15 bg-[#14151D] p-1.5"
                  >
                    {activeIntentIndex >= 0 && (
                      <div
                        aria-hidden="true"
                        style={{
                          transform: `translateX(${activeIntentIndex * 100}%)`,
                        }}
                        className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-12px)/3)] rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] shadow-[0_6px_20px_-4px_rgba(108,92,231,0.85)] transition-transform duration-300 ease-out"
                      />
                    )}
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
                            setErrors((prev) => ({
                              ...prev,
                              intent: undefined,
                            }));
                          }}
                          className={`relative z-10 rounded-xl px-2 py-2.5 text-xs font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] sm:px-3 sm:text-sm ${
                            isActive
                              ? 'text-white'
                              : 'text-[#B8BBC8] hover:text-white'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {errors.intent && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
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
                  <div className="group relative">
                    <User
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#6C5CE7]"
                    />
                    <input
                      id="lead-fullname"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) {
                          setErrors((prev) => ({
                            ...prev,
                            fullName: undefined,
                          }));
                        }
                      }}
                      placeholder="Tu nombre y apellidos"
                      className={`w-full rounded-xl bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 shadow-sm transition-shadow placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'ring-2 ring-rose-500 focus:ring-rose-500'
                          : 'focus:ring-[#6C5CE7]'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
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
                    <div className="group relative">
                      <Phone
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#6C5CE7]"
                      />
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
                            setErrors((prev) => ({
                              ...prev,
                              whatsapp: undefined,
                            }));
                          }
                        }}
                        placeholder="300 123 4567"
                        className={`w-full rounded-xl bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 shadow-sm transition-shadow placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.whatsapp
                            ? 'ring-2 ring-rose-500 focus:ring-rose-500'
                            : 'focus:ring-[#6C5CE7]'
                        }`}
                      />
                    </div>
                    {errors.whatsapp && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-400"
                      >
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
                    <div className="group relative">
                      <Mail
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#6C5CE7]"
                      />
                      <input
                        id="lead-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        placeholder="tunombre@correo.com"
                        className={`w-full rounded-xl bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 shadow-sm transition-shadow placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'ring-2 ring-rose-500 focus:ring-rose-500'
                            : 'focus:ring-[#6C5CE7]'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-400"
                      >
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
                  <div className="group relative">
                    <MapPin
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#6C5CE7]"
                    />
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
                      className={`w-full appearance-none rounded-xl bg-white py-2.5 pr-10 pl-10 text-sm shadow-sm transition-shadow focus:outline-none focus:ring-2 ${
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
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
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
                            setErrors((prev) => ({
                              ...prev,
                              dataConsent: undefined,
                            }));
                          }
                        }}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 items-center justify-center rounded border transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-[#9B8CFF] ${
                          dataConsent
                            ? 'border-[#6C5CE7] bg-[#6C5CE7] text-white shadow-[0_0_12px_rgba(108,92,231,0.65)]'
                            : errors.dataConsent
                              ? 'border-rose-400 bg-[#171821]'
                              : 'border-white/30 bg-[#171821]'
                        }`}
                      >
                        {dataConsent && (
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        )}
                      </span>
                    </span>
                    <span>
                      Autorizo a Campuslands el tratamiento de mis datos
                      personales según la Ley 1581 de 2012 y sus{' '}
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
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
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

                {/* Botón de envío magnético */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cta-magnetic group/submit flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-6 py-3.5 text-base font-bold text-white shadow-[0_8px_28px_-6px_rgba(108,92,231,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7055F8] hover:to-[#7B6DF6] hover:shadow-[0_14px_34px_-4px_rgba(123,109,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <span>Enviar</span>
                      <Send className="h-4 w-4 transition-transform duration-200 group-hover/submit:translate-x-0.5 group-hover/submit:-translate-y-0.5" />
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-[#8E93A4]">
                  *Aplican términos y condiciones del programa de embajadores.
                </p>
              </form>
            )}
          </div>
        </div>
      </Reveal>

      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </section>
  );
};
