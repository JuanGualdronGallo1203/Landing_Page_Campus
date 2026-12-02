import { useEffect, useRef, type FC } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { IntentOption } from '../config/googleForm';
import { trackEvent } from '../utils/analytics';
import { CampuslandsLogo } from './CampuslandsLogo';

interface TopNavProps {
  onSelectIntent: (intent: IntentOption) => void;
}

export const TopNav: FC<TopNavProps> = ({ onSelectIntent }) => {
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      {/* Barra de progreso de lectura fija en la parte superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-white/5"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full origin-left bg-gradient-to-r from-[#6344F5] via-[#7B6DF6] to-cyan-400 shadow-[0_0_10px_rgba(108,92,231,0.8)] will-change-transform"
        />
      </div>

      {/* Cápsula de navegación flotante */}
      <div className="sticky top-3 z-40 mx-auto max-w-4xl px-4 pt-3 sm:px-6">
        <nav
          aria-label="Navegación principal"
          className="flex items-center justify-between rounded-full border border-white/15 bg-[#1A1B22]/75 px-4 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5"
        >
          <a
            href="#inicio"
            aria-label="Ir al inicio de Campuslands"
            className="flex items-center rounded-full py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF]"
          >
            <CampuslandsLogo size="nav" />
          </a>

          <div className="hidden items-center gap-6 text-sm font-medium text-[#B8BBC8] md:flex">
            <a
              href="#opciones"
              className="transition-colors hover:text-white focus:outline-none focus-visible:text-white"
            >
              Opciones
            </a>
            <a
              href="#registro"
              className="transition-colors hover:text-white focus:outline-none focus-visible:text-white"
            >
              Registro
            </a>
            <a
              href="#resultados"
              className="transition-colors hover:text-white focus:outline-none focus-visible:text-white"
            >
              Resultados
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', {
                cta_label: 'Empezar ahora',
                cta_location: 'navbar',
              });
              onSelectIntent('Formarme');
            }}
            className="cta-magnetic group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#6344F5] to-[#6C5CE7] px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_4px_18px_-2px_rgba(108,92,231,0.75)] transition-all duration-200 hover:from-[#7055F8] hover:to-[#7B6DF6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] sm:px-4 sm:py-2 sm:text-sm"
          >
            <span>Empezar ahora</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
          </button>
        </nav>
      </div>
    </>
  );
};
