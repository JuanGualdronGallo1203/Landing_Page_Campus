import { useEffect, useState, type FC } from 'react';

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
    <header className="relative mx-auto max-w-4xl px-4 pt-10 pb-10 text-center sm:px-6 sm:pt-14 sm:pb-12">
      {/* Logo superior centrado */}
      <div className="mb-8 flex justify-center sm:mb-10">
        <img
          src="/img/campus-logo.png"
          alt="Campuslands"
          className="h-9 w-auto object-contain md:h-11"
        />
      </div>

      {/* Subtítulo superior de 2 líneas */}
      <div className="mx-auto mb-6 max-w-2xl space-y-1 text-sm sm:text-base md:text-lg">
        <p className="text-[#B8BBC8]">
          Campuslands: el modelo educativo que está transformando a Colombia
        </p>
        <p className="font-semibold text-white">Fórmate o refiere. Tú eliges.</p>
      </div>

      {/* Barra de progreso animada hasta 83% */}
      <div className="mx-auto mb-8 flex max-w-md flex-col items-center justify-center gap-2.5 sm:mb-10 sm:flex-row sm:gap-3.5">
        <div
          role="progressbar"
          aria-label="Reemplazando tu empleo"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="relative h-2.5 w-full max-w-[260px] overflow-hidden rounded-full border border-white/15 bg-white/10 shadow-inner sm:w-56"
        >
          <div
            className="relative h-full rounded-full bg-gradient-to-r from-[#6344F5] via-[#6C5CE7] to-[#9B8CFF] transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          >
            <span className="animate-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          </div>
        </div>
        <span className="text-xs font-medium tracking-wide text-[#9DA3B4] tabular-nums sm:text-sm">
          Reemplazando tu empleo... {progress}%
        </span>
      </div>

      {/* Titular principal */}
      <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
        ¡La IA te va a reemplazar!
      </h1>

      {/* Bajada */}
      <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#B8BBC8] sm:text-lg md:text-xl">
        A menos que te formes para el futuro... o ayudes a otros a hacerlo.
      </p>
    </header>
  );
};
