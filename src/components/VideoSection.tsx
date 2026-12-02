import { useEffect, useRef, useState, type FC, type SyntheticEvent } from 'react';
import { Play } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export interface VideoConfig {
  /**
   * Pega aquí la ruta local de tu video .mp4 (ej: '/video/campuslands.mp4')
   * o una URL de YouTube / Vimeo (ej: 'https://www.youtube.com/watch?v=ID').
   * Déjalo vacío ('') para mostrar el placeholder visual 16:9.
   */
  videoSrc: string;
  /** Título accesible para el iframe o reproductor */
  title: string;
  /** Imagen de portada opcional para archivos .mp4 locales */
  posterSrc?: string;
}

export const VIDEO_CONFIG: VideoConfig = {
  videoSrc: '/img/video/0604_100mb.mp4',
  title: 'Conoce cómo funciona Campuslands',
  posterSrc: '',
};

const VIDEO_TRACKING_TITLE = 'campuslands_promo';
const VIDEO_PROGRESS_MILESTONES = [25, 50, 75] as const;

type ResolvedVideo =
  | { kind: 'placeholder' }
  | { kind: 'iframe'; provider: 'youtube' | 'vimeo'; url: string }
  | { kind: 'html5'; url: string };

export function resolveVideoSource(rawSrc: string): ResolvedVideo {
  const src = rawSrc.trim();
  if (!src) {
    return { kind: 'placeholder' };
  }

  // Soporte para enlaces de YouTube (watch, youtu.be, shorts, embed)
  const ytMatch = src.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return {
      kind: 'iframe',
      provider: 'youtube',
      url: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1&enablejsapi=1`,
    };
  }

  // Soporte para enlaces de Vimeo
  const vimeoMatch = src.match(
    /(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/
  );
  if (vimeoMatch?.[1]) {
    return {
      kind: 'iframe',
      provider: 'vimeo',
      url: `https://player.vimeo.com/video/${vimeoMatch[1]}?api=1`,
    };
  }

  // Archivo local (.mp4, .webm) o URL directa de video
  return { kind: 'html5', url: src };
}

export const VideoSection: FC = () => {
  const [showSoonBadge, setShowSoonBadge] = useState(false);
  const resolved = resolveVideoSource(VIDEO_CONFIG.videoSrc);

  // Refs de seguimiento para <video> HTML5 e <iframe>
  const hasStartedRef = useRef(false);
  const hasCompletedRef = useRef(false);
  const firedProgressRef = useRef<Set<25 | 50 | 75>>(new Set());
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const iframeClickedRef = useRef(false);

  useEffect(() => {
    if (!showSoonBadge) return;
    const timer = window.setTimeout(() => setShowSoonBadge(false), 2500);
    return () => window.clearTimeout(timer);
  }, [showSoonBadge]);

  useEffect(() => {
    if (resolved.kind !== 'iframe') return;

    const handleWindowBlur = () => {
      if (
        !iframeClickedRef.current &&
        document.activeElement === iframeRef.current
      ) {
        iframeClickedRef.current = true;
        trackEvent('video_play_click', {
          video_title: VIDEO_TRACKING_TITLE,
          video_type: 'iframe',
        });
      }
    };

    const handlePlayerMessage = (event: MessageEvent) => {
      let data: unknown = event.data;
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }

      if (!data || typeof data !== 'object') return;
      const payload = data as Record<string, unknown>;

      // Eventos de YouTube IFrame API
      if (
        resolved.provider === 'youtube' &&
        (payload.event === 'onStateChange' || payload.event === 'infoDelivery')
      ) {
        const state =
          typeof payload.info === 'number'
            ? payload.info
            : typeof payload.info === 'object' && payload.info !== null
              ? (payload.info as Record<string, unknown>).playerState
              : undefined;

        if (state === 1 && !hasStartedRef.current) {
          hasStartedRef.current = true;
          trackEvent('video_start', { video_title: VIDEO_TRACKING_TITLE });
        } else if (state === 0 && !hasCompletedRef.current) {
          hasCompletedRef.current = true;
          trackEvent('video_complete', { video_title: VIDEO_TRACKING_TITLE });
        }
      }

      // Eventos de Vimeo Player API
      if (resolved.provider === 'vimeo' && typeof payload.event === 'string') {
        if (payload.event === 'play' && !hasStartedRef.current) {
          hasStartedRef.current = true;
          trackEvent('video_start', { video_title: VIDEO_TRACKING_TITLE });
        } else if (payload.event === 'finish' && !hasCompletedRef.current) {
          hasCompletedRef.current = true;
          trackEvent('video_complete', { video_title: VIDEO_TRACKING_TITLE });
        }
      }
    };

    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('message', handlePlayerMessage);
    return () => {
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('message', handlePlayerMessage);
    };
  }, [resolved]);

  const handleIframeLoad = () => {
    if (resolved.kind !== 'iframe') return;
    const targetWindow = iframeRef.current?.contentWindow;
    if (!targetWindow) return;

    if (resolved.provider === 'youtube') {
      targetWindow.postMessage(
        JSON.stringify({ event: 'listening' }),
        '*'
      );
    } else if (resolved.provider === 'vimeo') {
      targetWindow.postMessage(
        JSON.stringify({ method: 'addEventListener', value: 'play' }),
        '*'
      );
      targetWindow.postMessage(
        JSON.stringify({ method: 'addEventListener', value: 'finish' }),
        '*'
      );
    }
  };

  const handleHtml5Play = () => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    trackEvent('video_start', { video_title: VIDEO_TRACKING_TITLE });
  };

  const handleHtml5TimeUpdate = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;

    const percent = (video.currentTime / video.duration) * 100;
    for (const milestone of VIDEO_PROGRESS_MILESTONES) {
      if (percent >= milestone && !firedProgressRef.current.has(milestone)) {
        firedProgressRef.current.add(milestone);
        trackEvent('video_progress', { video_percent: milestone });
      }
    }
  };

  const handleHtml5Ended = () => {
    trackEvent('video_complete', { video_title: VIDEO_TRACKING_TITLE });
  };

  const handlePlaceholderPlayClick = () => {
    setShowSoonBadge(true);
    trackEvent('video_play_click', {
      video_title: VIDEO_TRACKING_TITLE,
      video_type: 'placeholder',
    });
  };

  if (resolved.kind === 'iframe') {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-[#13141A] shadow-lg">
        <iframe
          ref={iframeRef}
          src={resolved.url}
          title={VIDEO_CONFIG.title}
          onLoad={handleIframeLoad}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (resolved.kind === 'html5') {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-[#13141A] shadow-lg">
        <video
          src={resolved.url}
          poster={VIDEO_CONFIG.posterSrc || undefined}
          controls
          playsInline
          preload="metadata"
          onPlay={handleHtml5Play}
          onTimeUpdate={handleHtml5TimeUpdate}
          onEnded={handleHtml5Ended}
          className="h-full w-full object-cover"
        >
          Tu navegador no soporta la reproducción de video HTML5.
        </video>
      </div>
    );
  }

  return (
    <div className="group relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#1B203F] via-[#261E52] to-[#141624] p-4 shadow-inner">
      {/* Textura sutil de retícula y resplandor radial */}
      <div className="cosmic-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(108,92,231,0.38),rgba(34,211,238,0.08)_48%,transparent_72%)] transition-opacity duration-300 group-hover:opacity-100" />

      {/* Barra superior estilo reproductor/estudio */}
      <div
        aria-hidden="true"
        className="absolute inset-x-3 top-3 z-10 flex items-center justify-between"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="rounded-full border border-white/15 bg-[#13141A]/60 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#B8BBC8] backdrop-blur-sm">
          16:9 HD
        </span>
      </div>

      {/* Centro interactivo con doble anillo orbital */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-spin-slow absolute h-20 w-20 rounded-full border border-dashed border-[#9B8CFF]/45 sm:h-24 sm:w-24"
          />
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute h-16 w-16 rounded-full bg-[#6C5CE7]/45"
          />
          <button
            type="button"
            onClick={handlePlaceholderPlayClick}
            aria-label="Reproducir video informativo"
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#6344F5] to-[#7B6DF6] text-white shadow-[0_0_32px_rgba(108,92,231,0.75)] transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:h-16 sm:w-16"
          >
            <Play className="ml-0.5 h-6 w-6 fill-white text-white sm:h-7 sm:w-7" />
          </button>
        </div>

        <span className="text-xs font-medium tracking-wide text-[#D4D7E8] sm:text-sm">
          Video horizontal 16:9
        </span>

        {showSoonBadge && (
          <span className="rounded-full border border-white/20 bg-[#13141A]/90 px-3 py-1 text-xs font-medium text-indigo-200 shadow-lg backdrop-blur-sm">
            Próximamente disponible
          </span>
        )}
      </div>
    </div>
  );
};
