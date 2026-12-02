import { useEffect, useRef, type FC } from 'react';

interface StarDot {
  top: string;
  left: string;
  size: number;
  opacity: number;
  delay: string;
  twinkle: boolean;
}

interface SparkleShape {
  top: string;
  left: string;
  size: number;
  opacity: number;
  delay: string;
}

const STAR_DOTS: StarDot[] = [
  { top: '3%', left: '8%', size: 2, opacity: 0.55, delay: '0s', twinkle: true },
  { top: '5%', left: '22%', size: 1.5, opacity: 0.35, delay: '1.2s', twinkle: false },
  { top: '7%', left: '78%', size: 2, opacity: 0.6, delay: '0.7s', twinkle: true },
  { top: '9%', left: '91%', size: 1.5, opacity: 0.4, delay: '2.1s', twinkle: false },
  { top: '12%', left: '14%', size: 2.5, opacity: 0.45, delay: '1.6s', twinkle: true },
  { top: '14%', left: '64%', size: 1.5, opacity: 0.3, delay: '0.4s', twinkle: false },
  { top: '16%', left: '86%', size: 2, opacity: 0.5, delay: '2.6s', twinkle: true },
  { top: '19%', left: '4%', size: 1.5, opacity: 0.35, delay: '0.9s', twinkle: false },
  { top: '21%', left: '37%', size: 1.5, opacity: 0.25, delay: '1.8s', twinkle: true },
  { top: '24%', left: '94%', size: 2.5, opacity: 0.5, delay: '0.3s', twinkle: true },
  { top: '27%', left: '11%', size: 1.5, opacity: 0.3, delay: '2.4s', twinkle: false },
  { top: '29%', left: '72%', size: 2, opacity: 0.35, delay: '1.1s', twinkle: true },
  { top: '32%', left: '5%', size: 2, opacity: 0.45, delay: '1.9s', twinkle: true },
  { top: '34%', left: '89%', size: 1.5, opacity: 0.3, delay: '0.6s', twinkle: false },
  { top: '37%', left: '26%', size: 1.5, opacity: 0.25, delay: '2.9s', twinkle: false },
  { top: '39%', left: '96%', size: 2, opacity: 0.45, delay: '1.4s', twinkle: true },
  { top: '42%', left: '7%', size: 1.5, opacity: 0.35, delay: '0.2s', twinkle: false },
  { top: '44%', left: '82%', size: 2, opacity: 0.4, delay: '2.2s', twinkle: true },
  { top: '47%', left: '16%', size: 2.5, opacity: 0.4, delay: '1.5s', twinkle: true },
  { top: '49%', left: '58%', size: 1.5, opacity: 0.25, delay: '0.8s', twinkle: false },
  { top: '52%', left: '92%', size: 1.5, opacity: 0.35, delay: '2.5s', twinkle: true },
  { top: '54%', left: '4%', size: 2, opacity: 0.5, delay: '1.0s', twinkle: true },
  { top: '57%', left: '75%', size: 1.5, opacity: 0.3, delay: '1.7s', twinkle: false },
  { top: '59%', left: '21%', size: 1.5, opacity: 0.28, delay: '2.8s', twinkle: false },
  { top: '62%', left: '88%', size: 2.5, opacity: 0.5, delay: '0.5s', twinkle: true },
  { top: '64%', left: '10%', size: 1.5, opacity: 0.32, delay: '2.0s', twinkle: false },
  { top: '67%', left: '66%', size: 2, opacity: 0.35, delay: '1.3s', twinkle: true },
  { top: '69%', left: '95%', size: 1.5, opacity: 0.3, delay: '2.7s', twinkle: false },
  { top: '72%', left: '6%', size: 2, opacity: 0.45, delay: '0.6s', twinkle: true },
  { top: '74%', left: '33%', size: 1.5, opacity: 0.25, delay: '1.9s', twinkle: false },
  { top: '77%', left: '84%', size: 2, opacity: 0.45, delay: '0.9s', twinkle: true },
  { top: '79%', left: '15%', size: 1.5, opacity: 0.3, delay: '2.3s', twinkle: false },
  { top: '82%', left: '71%', size: 1.5, opacity: 0.3, delay: '1.2s', twinkle: true },
  { top: '84%', left: '93%', size: 2.5, opacity: 0.5, delay: '0.4s', twinkle: true },
  { top: '87%', left: '8%', size: 1.5, opacity: 0.38, delay: '1.8s', twinkle: false },
  { top: '89%', left: '47%', size: 1.5, opacity: 0.25, delay: '2.6s', twinkle: false },
  { top: '91%', left: '81%', size: 2, opacity: 0.45, delay: '0.7s', twinkle: true },
  { top: '94%', left: '19%', size: 2, opacity: 0.4, delay: '1.5s', twinkle: true },
  { top: '96%', left: '62%', size: 1.5, opacity: 0.3, delay: '2.2s', twinkle: false },
  { top: '98%', left: '90%', size: 2, opacity: 0.45, delay: '1.1s', twinkle: true },
];

const SPARKLE_SHAPES: SparkleShape[] = [
  { top: '6%', left: '12%', size: 14, opacity: 0.5, delay: '0.2s' },
  { top: '11%', left: '85%', size: 16, opacity: 0.55, delay: '1.4s' },
  { top: '20%', left: '90%', size: 12, opacity: 0.4, delay: '2.1s' },
  { top: '28%', left: '6%', size: 12, opacity: 0.38, delay: '0.8s' },
  { top: '38%', left: '93%', size: 14, opacity: 0.45, delay: '1.7s' },
  { top: '48%', left: '5%', size: 16, opacity: 0.48, delay: '0.5s' },
  { top: '58%', left: '91%', size: 12, opacity: 0.42, delay: '2.4s' },
  { top: '66%', left: '8%', size: 14, opacity: 0.45, delay: '1.1s' },
  { top: '76%', left: '94%', size: 15, opacity: 0.5, delay: '0.3s' },
  { top: '85%', left: '7%', size: 12, opacity: 0.42, delay: '1.9s' },
  { top: '92%', left: '87%', size: 14, opacity: 0.48, delay: '0.9s' },
];

export const SpaceBackground: FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let scrollRaf = 0;
    const handleScroll = () => {
      if (scrollRaf !== 0) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        if (containerRef.current) {
          containerRef.current.style.setProperty(
            '--parallax-y',
            `${window.scrollY}px`
          );
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    let pointerRaf = 0;
    let nextX = 0;
    let nextY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (!isFinePointer || !spotlightRef.current) return;
      nextX = event.clientX;
      nextY = event.clientY;
      if (pointerRaf !== 0) return;
      pointerRaf = window.requestAnimationFrame(() => {
        pointerRaf = 0;
        if (spotlightRef.current) {
          spotlightRef.current.style.setProperty('--mx', `${nextX}px`);
          spotlightRef.current.style.setProperty('--my', `${nextY}px`);
        }
      });
    };

    if (isFinePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      if (scrollRaf !== 0) window.cancelAnimationFrame(scrollRaf);
      if (pointerRaf !== 0) window.cancelAnimationFrame(pointerRaf);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Capa 1: Fondo espacial profundo + malla cósmica sutil */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B22] via-[#151620] to-[#13141A]" />
      <div className="cosmic-grid absolute inset-x-0 top-0 h-[1100px] opacity-80" />

      {/* Capa 2: Nebulosas ambientales con respiración lenta */}
      <div className="animate-orb-drift absolute -top-36 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-[#6344F5]/16 blur-[145px]" />
      <div
        className="animate-orb-drift absolute top-[26%] left-[12%] h-[380px] w-[380px] rounded-full bg-[#6C5CE7]/12 blur-[135px]"
        style={{ animationDelay: '-4s' }}
      />
      <div
        className="animate-orb-drift absolute top-[32%] right-[12%] h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[135px]"
        style={{ animationDelay: '-8s' }}
      />
      <div className="animate-orb-drift absolute bottom-[14%] left-1/2 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-[#6344F5]/12 blur-[145px]" />

      {/* Capa 3: Halo interactivo sutil siguiendo el puntero en escritorio */}
      <div
        ref={spotlightRef}
        className="fixed inset-0 hidden md:block"
        style={{
          background:
            'radial-gradient(620px circle at var(--mx, 50%) var(--my, 35%), rgba(108, 92, 231, 0.09), rgba(34, 211, 238, 0.03) 40%, transparent 72%)',
        }}
      />

      {/* Capa 4: Estrellas, destellos y estrellas fugaces dispersas */}
      {STAR_DOTS.map((star, index) => (
        <span
          key={`star-${index}`}
          className={`absolute rounded-full bg-white ${star.twinkle ? 'animate-twinkle' : ''}`}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: star.delay,
          }}
        />
      ))}

      {SPARKLE_SHAPES.map((sparkle, index) => (
        <svg
          key={`sparkle-${index}`}
          viewBox="0 0 24 24"
          fill="none"
          className="animate-twinkle absolute text-indigo-200"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            opacity: sparkle.opacity,
            animationDelay: sparkle.delay,
          }}
        >
          <path
            d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
            fill="currentColor"
          />
        </svg>
      ))}

      {/* Estrellas fugaces diagonales sutiles */}
      <span
        className="animate-shooting-star absolute top-[12%] left-[10%] h-[1.5px] w-24 rounded-full bg-gradient-to-r from-transparent via-indigo-200/80 to-white opacity-0"
        style={{ animationDelay: '1.5s' }}
      />
      <span
        className="animate-shooting-star absolute top-[44%] left-[55%] h-[1.5px] w-28 rounded-full bg-gradient-to-r from-transparent via-cyan-200/80 to-white opacity-0"
        style={{ animationDelay: '5.5s' }}
      />

      {/* Capa 5: Objetos 3D flotantes con parallax ligado al scroll */}
      <div
        className="absolute top-[185px] -left-16 will-change-transform sm:top-[165px] sm:-left-20 md:top-[145px] md:-left-24 lg:-left-20"
        style={{
          transform: 'translate3d(0, calc(var(--parallax-y, 0px) * -0.07), 0)',
        }}
      >
        <img
          src="/img/planeta.webp"
          alt=""
          loading="eager"
          decoding="async"
          className="animate-float w-36 opacity-20 drop-shadow-[0_0_45px_rgba(108,92,231,0.28)] sm:w-52 sm:opacity-50 md:w-64 md:opacity-85 lg:w-80"
        />
      </div>

      <div
        className="absolute top-[740px] -right-16 will-change-transform sm:top-[640px] sm:-right-20 md:top-[490px] md:-right-24 lg:-right-20"
        style={{
          transform: 'translate3d(0, calc(var(--parallax-y, 0px) * 0.05), 0)',
        }}
      >
        <img
          src="/img/toro.webp"
          alt=""
          loading="eager"
          decoding="async"
          className="animate-float-delayed w-36 opacity-20 drop-shadow-[0_0_45px_rgba(108,92,231,0.28)] sm:w-52 sm:opacity-45 md:w-64 md:opacity-85 lg:w-80"
        />
      </div>
    </div>
  );
};
