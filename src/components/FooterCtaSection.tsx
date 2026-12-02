import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';
import type { IntentOption } from '../config/googleForm';
import { trackEvent } from '../utils/analytics';
import { Reveal } from './Reveal';

interface FooterCtaSectionProps {
  onSelectIntent: (intent: IntentOption) => void;
}

export const FooterCtaSection: FC<FooterCtaSectionProps> = ({
  onSelectIntent,
}) => {
  return (
    <footer className="mx-auto max-w-5xl px-4 pt-8 pb-12 text-center sm:px-6 sm:pt-12 sm:pb-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#22232D]/90 via-[#1E1C36]/85 to-[#161722]/90 p-8 shadow-[0_24px_70px_-20px_rgba(99,68,245,0.35)] backdrop-blur-xl sm:p-12 md:p-14">
          {/* Auroras ambientales en las esquinas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 h-60 w-60 rounded-full bg-[#6344F5]/25 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-24 h-60 w-60 rounded-full bg-cyan-400/15 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />

          <div className="relative z-10">
            <h2 className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
              Fórmate para el futuro o ayuda a alguien a hacerlo.
            </h2>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', {
                    cta_label: 'Quiero formarme',
                    cta_location: 'footer',
                  });
                  onSelectIntent('Formarme');
                }}
                className="cta-magnetic group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-8 py-3.5 text-base font-bold text-white shadow-[0_8px_28px_-6px_rgba(108,92,231,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7055F8] hover:to-[#7B6DF6] hover:shadow-[0_14px_34px_-4px_rgba(123,109,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] sm:w-auto sm:min-w-[210px]"
              >
                <span>Quiero formarme</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', {
                    cta_label: 'Quiero referir',
                    cta_location: 'footer',
                  });
                  onSelectIntent('Referir');
                }}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-bold text-slate-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:min-w-[210px]"
              >
                <span>Quiero referir</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 border-t border-white/10 pt-6">
        <p className="text-xs text-[#8E93A4] sm:text-sm">
          © 2026 Campuslands · Bucaramanga, Colombia · Aplican términos y
          condiciones.
        </p>
      </div>
    </footer>
  );
};
