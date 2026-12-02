import type { FC, MouseEvent } from 'react';
import { ArrowRight, Award, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import type { IntentOption } from '../config/googleForm';
import { trackEvent } from '../utils/analytics';
import { Reveal } from './Reveal';
import { VideoSection } from './VideoSection';

interface DualCardsSectionProps {
  onSelectIntent: (intent: IntentOption) => void;
}

const handleCardSpotlight = (event: MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    '--spot-x',
    `${event.clientX - rect.left}px`
  );
  event.currentTarget.style.setProperty(
    '--spot-y',
    `${event.clientY - rect.top}px`
  );
};

export const DualCardsSection: FC<DualCardsSectionProps> = ({
  onSelectIntent,
}) => {
  return (
    <section
      id="opciones"
      aria-label="Opciones de participación"
      className="scroll-mt-24 mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10"
    >
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
        {/* Tarjeta Izquierda: Formación */}
        <Reveal delay={0} className="h-full">
          <article
            onMouseMove={handleCardSpotlight}
            className="spotlight-card group flex h-full flex-col rounded-2xl border border-white/20 bg-[#22232D]/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6C5CE7]/70 hover:bg-[#252634]/85 hover:shadow-[0_20px_55px_-16px_rgba(108,92,231,0.4)] sm:p-8"
          >
            {/* Borde superior luminoso */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#7B6DF6]/70 to-transparent"
            />

            <div className="relative z-10 text-center md:text-left">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#6C5CE7]/35 bg-[#6C5CE7]/15 px-3 py-1 text-[11px] font-bold tracking-wider text-[#B6ADFF] uppercase">
                <Terminal className="h-3.5 w-3.5" />
                <span>01 · Formación</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                ¿Quieres formarte?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8BBC8] sm:text-base">
                Prepárate para el trabajo que la IA no puede hacer por ti.
              </p>
            </div>

            <div className="relative z-10 my-6 flex flex-1 items-center">
              <VideoSection />
            </div>

            <div className="relative z-10 mt-auto space-y-4">
              <div className="flex justify-center">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/30 bg-[#6C5CE7]/10 px-4 py-1.5 text-center text-sm text-[#D6D8EA] sm:text-base">
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#9B8CFF]"
                  />
                  <span>
                    Con{' '}
                    <strong className="font-bold text-white">
                      empleabilidad garantizada
                    </strong>
                    .
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', {
                    cta_label: 'Quiero formarme',
                    cta_location: 'hero_card',
                  });
                  onSelectIntent('Formarme');
                }}
                className="cta-magnetic group/btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-6 py-3.5 text-base font-bold text-white shadow-[0_8px_28px_-6px_rgba(108,92,231,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7055F8] hover:to-[#7B6DF6] hover:shadow-[0_14px_34px_-4px_rgba(123,109,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF]"
              >
                <span>Quiero formarme</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </article>
        </Reveal>

        {/* Tarjeta Derecha: Embajadores / Referidos */}
        <Reveal delay={120} className="h-full">
          <article
            onMouseMove={handleCardSpotlight}
            className="spotlight-card group flex h-full flex-col rounded-2xl border border-white/20 bg-[#22232D]/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6C5CE7]/70 hover:bg-[#252634]/85 hover:shadow-[0_20px_55px_-16px_rgba(34,211,238,0.28)] sm:p-8"
          >
            {/* Borde superior luminoso */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            />

            <div className="relative z-10 text-center md:text-left">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
                <Award className="h-3.5 w-3.5 text-[#FFD166]" />
                <span>02 · Embajadores</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                ¿Conoces a alguien?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8BBC8] sm:text-base">
                Conecta a otros con su futuro y gana por hacerlo.
              </p>
            </div>

            <div className="relative z-10 my-6 flex flex-1 flex-col items-center justify-center gap-5">
              {/* Escenario orbital cinético para la mascota */}
              <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                <div
                  aria-hidden="true"
                  className="animate-spin-slow absolute inset-2 rounded-full border border-dashed border-cyan-300/25 transition-colors duration-300 group-hover:border-cyan-300/45"
                />
                <div
                  aria-hidden="true"
                  className="animate-spin-reverse-slow absolute inset-6 rounded-full border border-[#6C5CE7]/30 transition-colors duration-300 group-hover:border-[#9B8CFF]/50"
                />
                <div
                  aria-hidden="true"
                  className="absolute h-32 w-32 rounded-full bg-cyan-400/25 blur-2xl transition-transform duration-300 group-hover:scale-110 sm:h-36 sm:w-36"
                />
                <img
                  src="/img/casco-bot.webp"
                  alt="Mascota astronauta de Campuslands"
                  loading="eager"
                  decoding="async"
                  className="animate-float relative h-32 w-auto object-contain drop-shadow-[0_12px_26px_rgba(34,211,238,0.28)] transition-transform duration-300 group-hover:scale-105 sm:h-36"
                />
              </div>

              {/* Plinto dorado del incentivo */}
              <div className="w-full rounded-2xl border border-[#FFD166]/25 bg-gradient-to-b from-[#FFD166]/10 via-[#F5A623]/5 to-transparent px-4 py-4 text-center">
                <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3">
                  <Sparkles
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 text-[#FFD166] drop-shadow-[0_0_14px_rgba(245,166,35,0.75)] sm:h-9 sm:w-9"
                  />
                  <span className="bg-gradient-to-b from-white via-white to-[#FFE3A3] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                    $500.000
                  </span>
                </div>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-snug text-[#D0D4E4] sm:text-base">
                  Por cada referido que se matricule en Campuslands*
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-auto pt-2">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', {
                    cta_label: 'Quiero ser embajador',
                    cta_location: 'hero_card',
                  });
                  onSelectIntent('Referir');
                }}
                className="cta-magnetic group/btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-6 py-3.5 text-base font-bold text-white shadow-[0_8px_28px_-6px_rgba(108,92,231,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7055F8] hover:to-[#7B6DF6] hover:shadow-[0_14px_34px_-4px_rgba(123,109,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF]"
              >
                <span>Quiero ser embajador</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
};
