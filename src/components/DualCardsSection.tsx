import type { FC } from 'react';
import { Sparkles } from 'lucide-react';
import type { IntentOption } from '../config/googleForm';
import { VideoSection } from './VideoSection';

interface DualCardsSectionProps {
  onSelectIntent: (intent: IntentOption) => void;
}

export const DualCardsSection: FC<DualCardsSectionProps> = ({ onSelectIntent }) => {
  return (
    <section
      aria-label="Opciones de participación"
      className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
        {/* Tarjeta Izquierda: Formación */}
        <article className="flex h-full flex-col rounded-2xl border border-white/20 bg-[#22232D]/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#6C5CE7]/60 hover:bg-[#262734]/85 hover:shadow-[0_16px_48px_-14px_rgba(108,92,231,0.3)] sm:p-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              ¿Quieres formarte?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#B8BBC8] sm:text-base">
              Prepárate para el trabajo que la IA no puede hacer por ti.
            </p>
          </div>

          <div className="my-6 flex flex-1 items-center">
            <VideoSection />
          </div>

          <div className="mt-auto space-y-4">
            <p className="text-center text-sm text-[#B8BBC8] sm:text-base">
              Con <strong className="font-bold text-white">empleabilidad garantizada</strong>.
            </p>
            <button
              type="button"
              onClick={() => onSelectIntent('Formarme')}
              className="w-full rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-6 py-3.5 text-base font-bold text-white shadow-[0_8px_28px_-6px_rgba(108,92,231,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7055F8] hover:to-[#7B6DF6] hover:shadow-[0_12px_32px_-4px_rgba(123,109,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF]"
            >
              Quiero formarme
            </button>
          </div>
        </article>

        {/* Tarjeta Derecha: Embajadores / Referidos */}
        <article className="flex h-full flex-col rounded-2xl border border-white/20 bg-[#22232D]/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#6C5CE7]/60 hover:bg-[#262734]/85 hover:shadow-[0_16px_48px_-14px_rgba(108,92,231,0.3)] sm:p-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              ¿Conoces a alguien?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#B8BBC8] sm:text-base">
              Conecta a otros con su futuro y gana por hacerlo.
            </p>
          </div>

          <div className="my-6 flex flex-1 flex-col items-center justify-center gap-6">
            {/* Mascota con resplandor cyan/azul */}
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute h-36 w-36 rounded-full bg-cyan-400/25 blur-2xl sm:h-40 sm:w-40"
              />
              <img
                src="/img/casco-bot.webp"
                alt="Mascota astronauta de Campuslands"
                loading="eager"
                decoding="async"
                className="relative h-32 w-auto object-contain drop-shadow-[0_10px_24px_rgba(34,211,238,0.22)] transition-transform duration-300 hover:scale-105 sm:h-36"
              />
            </div>

            {/* Bloque de incentivo centrado */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3">
                <Sparkles
                  aria-hidden="true"
                  className="h-8 w-8 shrink-0 text-[#FFD166] drop-shadow-[0_0_12px_rgba(245,166,35,0.65)] sm:h-9 sm:w-9"
                />
                <span className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  $500.000
                </span>
              </div>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-snug text-[#B8BBC8] sm:text-base">
                Por cada referido que se matricule en Campuslands*
              </p>
            </div>
          </div>

          <div className="mt-auto pt-2">
            <button
              type="button"
              onClick={() => onSelectIntent('Referir')}
              className="w-full rounded-xl bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-6 py-3.5 text-base font-bold text-white shadow-[0_8px_28px_-6px_rgba(108,92,231,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7055F8] hover:to-[#7B6DF6] hover:shadow-[0_12px_32px_-4px_rgba(123,109,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF]"
            >
              Quiero ser embajador
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
