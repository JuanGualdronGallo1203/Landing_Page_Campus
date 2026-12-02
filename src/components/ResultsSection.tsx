import { useEffect, useRef, useState, type FC, type MouseEvent } from 'react';
import { Code2, MapPin, Trophy } from 'lucide-react';
import { Reveal } from './Reveal';

interface HighlightItem {
  title: string;
  description: string;
  icon: FC<{ className?: string }>;
  badgeStyle: string;
}

const TARGET_EMPLOYED = 626;
const TOTAL_GRADUATES = 706;
const EMPLOYABILITY_PERCENT = (TARGET_EMPLOYED / TOTAL_GRADUATES) * 100;

const HIGHLIGHTS: HighlightItem[] = [
  {
    title: 'Premio Emprender Paz 2025',
    description: 'Primer lugar, edición 18 (Fundación Grupo Social).',
    icon: Trophy,
    badgeStyle:
      'border-[#FFD166]/35 bg-[#FFD166]/10 text-[#FFD166] shadow-[0_0_16px_rgba(245,166,35,0.22)]',
  },
  {
    title: 'Formación intensiva',
    description:
      'Programación, IA aplicada, inglés y habilidades blandas, 100% práctico.',
    icon: Code2,
    badgeStyle:
      'border-[#7B6DF6]/35 bg-[#6C5CE7]/15 text-[#A89CFF] shadow-[0_0_16px_rgba(108,92,231,0.25)]',
  },
  {
    title: 'Presencia nacional',
    description: 'Bucaramanga, Bogotá, Cúcuta, Tibú y Barranquilla.',
    icon: MapPin,
    badgeStyle:
      'border-cyan-400/35 bg-cyan-400/10 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.2)]',
  },
];

const handleCardSpotlight = (event: MouseEvent<HTMLDivElement>) => {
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

export const ResultsSection: FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });
  const [employedCount, setEmployedCount] = useState<number>(() =>
    hasAnimated ? TARGET_EMPLOYED : 0
  );
  const [barPercent, setBarPercent] = useState<number>(() =>
    hasAnimated ? EMPLOYABILITY_PERCENT : 0
  );

  useEffect(() => {
    if (hasAnimated) {
      setEmployedCount(TARGET_EMPLOYED);
      setBarPercent(EMPLOYABILITY_PERCENT);
      return;
    }

    const node = cardRef.current;
    if (!node) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        setHasAnimated(true);

        const durationMs = 1150;
        const start = performance.now();

        const tick = (now: number) => {
          const linear = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - linear, 3);
          setEmployedCount(Math.round(eased * TARGET_EMPLOYED));
          setBarPercent(eased * EMPLOYABILITY_PERCENT);

          if (linear < 1) {
            rafId = window.requestAnimationFrame(tick);
          }
        };

        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [hasAnimated]);

  return (
    <section
      id="resultados"
      aria-labelledby="results-heading"
      className="scroll-mt-24 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
    >
      {/* Encabezado centrado fuera de la tarjeta */}
      <Reveal>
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
      </Reveal>

      {/* Tarjeta ancha Bento interactiva */}
      <Reveal delay={100}>
        <div
          ref={cardRef}
          onMouseMove={handleCardSpotlight}
          className="spotlight-card mx-auto max-w-4xl rounded-2xl border border-white/20 bg-[#22232D]/85 p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:shadow-[0_24px_65px_-20px_rgba(108,92,231,0.3)] sm:p-8 md:p-10"
        >
          {/* Línea luminosa superior */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#7B6DF6]/60 to-transparent"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
            {/* Columna izquierda: Métrica principal animada */}
            <div className="text-center md:col-span-5 md:border-r md:border-white/10 md:pr-8 md:text-left">
              <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 md:justify-start">
                <span className="bg-gradient-to-br from-white via-white to-[#B8B5FF] bg-clip-text text-6xl font-extrabold leading-none tracking-tight text-transparent tabular-nums sm:text-7xl">
                  {employedCount}
                </span>
                <span className="text-2xl font-bold text-white sm:text-3xl">
                  de 706
                </span>
              </div>

              {/* Barra visual de tasa de empleabilidad (626/706) */}
              <div
                aria-hidden="true"
                className="mx-auto mt-4 h-1.5 w-full max-w-[240px] overflow-hidden rounded-full bg-white/10 md:mx-0"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#6344F5] via-[#7B6DF6] to-cyan-400 transition-[width] duration-75"
                  style={{ width: `${barPercent}%` }}
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#B8BBC8] sm:text-base">
                jóvenes que pasaron por Campuslands en Bucaramanga consiguieron
                empleo en el sector tecnológico.
              </p>
            </div>

            {/* Columna derecha: 3 bloques con desplazamiento suave en hover */}
            <div className="divide-y divide-white/15 md:col-span-7">
              {HIGHLIGHTS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`group/item flex items-start gap-3.5 transition-transform duration-200 hover:translate-x-1 ${
                      index === 0
                        ? 'pb-4'
                        : index === HIGHLIGHTS.length - 1
                          ? 'pt-4'
                          : 'py-4'
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover/item:scale-105 ${item.badgeStyle}`}
                    >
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
      </Reveal>
    </section>
  );
};
