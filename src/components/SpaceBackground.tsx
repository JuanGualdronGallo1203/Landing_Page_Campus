import type { FC } from 'react';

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
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Fondo espacial profundo */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B22] via-[#161720] to-[#13141A]" />

      {/* Resplandores radiales ambientales */}
      <div className="absolute -top-32 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#6344F5]/14 blur-[140px]" />
      <div className="absolute top-[28%] left-[18%] h-[360px] w-[360px] rounded-full bg-[#6C5CE7]/10 blur-[130px]" />
      <div className="absolute top-[34%] right-[16%] h-[360px] w-[360px] rounded-full bg-cyan-500/8 blur-[130px]" />
      <div className="absolute bottom-[16%] left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[#6344F5]/10 blur-[140px]" />

      {/* Estrellas y partículas dispersas */}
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

      {/* Destellos geométricos minimalistas de 4 puntas */}
      {SPARKLE_SHAPES.map((sparkle, index) => (
        <svg
          key={`sparkle-${index}`}
          viewBox="0 0 24 24"
          fill="none"
          className="absolute animate-twinkle text-indigo-200"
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

      {/* Planeta 3D iridiscente flotante (borde izquierdo) */}
      <img
        src="/img/planeta.webp"
        alt=""
        loading="eager"
        decoding="async"
        className="animate-float absolute top-[185px] -left-16 w-36 opacity-20 drop-shadow-[0_0_40px_rgba(108,92,231,0.22)] sm:top-[165px] sm:-left-20 sm:w-52 sm:opacity-50 md:top-[145px] md:-left-24 md:w-64 md:opacity-85 lg:-left-20 lg:w-80"
      />

      {/* Toroide 3D iridiscente flotante (borde derecho) */}
      <img
        src="/img/toro.webp"
        alt=""
        loading="eager"
        decoding="async"
        className="animate-float-delayed absolute top-[760px] -right-16 w-36 opacity-20 drop-shadow-[0_0_40px_rgba(108,92,231,0.22)] sm:top-[660px] sm:-right-20 sm:w-52 sm:opacity-45 md:top-[510px] md:-right-24 md:w-64 md:opacity-85 lg:-right-20 lg:w-80"
      />
    </div>
  );
};
