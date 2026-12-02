import type { FC } from 'react';
import type { IntentOption } from '../config/googleForm';

interface FooterCtaSectionProps {
  onSelectIntent: (intent: IntentOption) => void;
}

export const FooterCtaSection: FC<FooterCtaSectionProps> = ({
  onSelectIntent,
}) => {
  return (
    <footer className="mx-auto max-w-4xl px-4 pt-10 pb-12 text-center sm:px-6 sm:pt-14 sm:pb-16">
      <h2 className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
        Fórmate para el futuro o ayuda a alguien a hacerlo.
      </h2>

      <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
        <button
          type="button"
          onClick={() => onSelectIntent('Formarme')}
          className="w-full rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-8 py-3.5 text-base font-bold text-white shadow-[0_8px_28px_-6px_rgba(108,92,231,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7055F8] hover:to-[#7B6DF6] hover:shadow-[0_12px_32px_-4px_rgba(123,109,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] sm:w-auto sm:min-w-[200px]"
        >
          Quiero formarme
        </button>

        <button
          type="button"
          onClick={() => onSelectIntent('Referir')}
          className="w-full rounded-xl bg-white px-8 py-3.5 text-base font-bold text-slate-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:min-w-[200px]"
        >
          Quiero referir
        </button>
      </div>

      <div className="mt-12 border-t border-white/10 pt-6">
        <p className="text-xs text-[#8E93A4] sm:text-sm">
          © 2026 Campuslands · Bucaramanga, Colombia · Aplican términos y
          condiciones.
        </p>
      </div>
    </footer>
  );
};
