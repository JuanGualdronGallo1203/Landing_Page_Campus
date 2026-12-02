import type { FC } from 'react';
import { Code2, MapPin, Trophy } from 'lucide-react';

interface HighlightItem {
  title: string;
  description: string;
  icon: FC<{ className?: string }>;
}

const HIGHLIGHTS: HighlightItem[] = [
  {
    title: 'Premio Emprender Paz 2025',
    description: 'Primer lugar, edición 18 (Fundación Grupo Social).',
    icon: Trophy,
  },
  {
    title: 'Formación intensiva',
    description:
      'Programación, IA aplicada, inglés y habilidades blandas, 100% práctico.',
    icon: Code2,
  },
  {
    title: 'Presencia nacional',
    description: 'Bucaramanga, Bogotá, Cúcuta, Tibú y Barranquilla.',
    icon: MapPin,
  },
];

export const ResultsSection: FC = () => {
  return (
    <section
      aria-labelledby="results-heading"
      className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
    >
      {/* Encabezado centrado fuera de la tarjeta */}
      <div className="mb-8 text-center sm:mb-10">
        <h2
          id="results-heading"
          className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
        >
          Resultados que hablan
        </h2>
        <p className="mt-2.5 text-base text-[#B8BBC8] sm:text-lg">
          Por qué vale la pena formarte o recomendarnos
        </p>
      </div>

      {/* Tarjeta ancha de métricas */}
      <div className="mx-auto max-w-4xl rounded-2xl border border-white/20 bg-[#22232D]/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-white/30 sm:p-8 md:p-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          {/* Columna izquierda: Métrica principal */}
          <div className="text-center md:col-span-5 md:border-r md:border-white/10 md:pr-8 md:text-left">
            <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 md:justify-start">
              <span className="bg-gradient-to-br from-white via-white to-[#B8B5FF] bg-clip-text text-6xl font-extrabold leading-none tracking-tight text-transparent sm:text-7xl">
                626
              </span>
              <span className="text-2xl font-bold text-white sm:text-3xl">
                de 706
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#B8BBC8] sm:text-base">
              jóvenes que pasaron por Campuslands en Bucaramanga consiguieron
              empleo en el sector tecnológico.
            </p>
          </div>

          {/* Columna derecha: 3 bloques separados por líneas delgadas */}
          <div className="divide-y divide-white/15 md:col-span-7">
            {HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-3.5 ${
                    index === 0 ? 'pb-4' : index === HIGHLIGHTS.length - 1 ? 'pt-4' : 'py-4'
                  }`}
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#9B8CFF]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#B8BBC8]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Nota de fuente */}
      <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-[#8E93A4] sm:text-sm">
        Fuente: Vanguardia, 15 de noviembre de 2025, con datos del comité del
        Premio Emprender Paz.
      </p>
    </section>
  );
};
