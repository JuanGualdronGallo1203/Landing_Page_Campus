import { useEffect, useState, type FC } from 'react';
import { ChevronDown } from 'lucide-react';

const TARGET_PERCENTAGE = 83;

export const HeroSection: FC = () => {
  const [progress, setProgress] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return TARGET_PERCENTAGE;
    }
    return 0;
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setProgress(TARGET_PERCENTAGE);
      return;
    }

    const durationMs = 1400;
    let animationFrameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / durationMs, 1);
      // Desaceleración cúbica suave al llegar al 83%
      const eased = 1 - Math.pow(1 - linear, 3);
      setProgress(Math.round(eased * TARGET_PERCENTAGE));

      if (linear < 1) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    animationFrameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <header
      id="inicio"
      className="relative mx-auto max-w-4xl px-4 pt-8 pb-10 text-center sm:px-6 sm:pt-12 sm:pb-12"
    >
      {/* Logo protagonista superior */}
      <div className="mb-7 flex justify-center sm:mb-8">
        <img
          src="/img/campus-logo.png"
          alt="Campuslands"
          className="h-9 w-auto object-contain drop-shadow-[0_0_24px_rgba(108,92,231,0.35)] md:h-11"
        />
      </div>

      {/* Subtítulo superior de 2 líneas con cápsula orbital */}
      <div className="mx-auto mb-7 max-w-2xl space-y-2 text-sm sm:mb-8 sm:text-base md:text-lg">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#22232D]/70 px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7B6DF6] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9B8CFF]" />
          </span>
          <p className="text-xs font-medium text-[#B8BBC8] sm:text-sm">
            Campuslands: el modelo educativo que está transformando a Colombia
          </p>
        </div>
        <p className="font-semibold tracking-tight text-white">
          Fórmate o refiere. Tú eliges.
        </p>
      </div>

      {/* Titular principal cinético */}
      <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-[64px]">
        ¡La IA{' '}
        <span className="animate-gradient-x bg-gradient-to-r from-white via-[#CBC3FF] to-[#8E7CFF] bg-[length:200%_auto] bg-clip-text text-transparent">
          te va a reemplazar!
        </span>
      </h1>

      {/* Bajada */}
      <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#B8BBC8] sm:text-lg md:text-xl">
        A menos que te formes para el futuro... o ayudes a otros a hacerlo.
      </p>

      {/* Widget HUD futurista de progreso hasta 83% */}
      <div className="mx-auto mt-8 max-w-md rounded-2xl border border-white/15 bg-[#22232D]/75 px-5 py-4 shadow-[0_14px_45px_-12px_rgba(99,68,245,0.4)] backdrop-blur-xl sm:mt-9">
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
            />
            <span className="text-xs font-medium tracking-wide text-[#B8BBC8] sm:text-sm">
              Reemplazando tu empleo...
            </span>
          </div>
          <span className="text-sm font-extrabold tracking-tight text-[#A89CFF] tabular-nums sm:text-base">
            {progress}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Reemplazando tu empleo"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="relative h-2.5 w-full overflow-hidden rounded-full border border-white/15 bg-[#13141A]/90 shadow-inner"
        >
          <div
            className="relative h-full rounded-full bg-gradient-to-r from-[#6344F5] via-[#7B6DF6] to-cyan-400 transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          >
            <span className="animate-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <span
              aria-hidden="true"
              className="absolute top-1/2 right-0 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.95)]"
            />
          </div>
        </div>
      </div>

      {/* Indicador sutil hacia las opciones */}
      <div className="mt-7 flex justify-center">
        <a
          href="#opciones"
          aria-label="Explorar opciones"
          className="animate-bounce-subtle inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#B8BBC8] transition-colors hover:border-[#6C5CE7]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF]"
        >
          <ChevronDown className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
};
