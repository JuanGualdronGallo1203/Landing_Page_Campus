import { useEffect, useRef } from 'react';
import { trackEvent } from '../utils/analytics';

const MILESTONES = [15, 30, 60, 120] as const;

export function useTimeOnPage(): void {
  const activeSecondsRef = useRef(0);
  const firedMilestonesRef = useRef<Set<number>>(new Set());
  const lastBeaconSecondsRef = useRef(0);

  useEffect(() => {
    const flushActiveTimeBeacon = () => {
      const totalSeconds = activeSecondsRef.current;
      if (totalSeconds <= 0 || totalSeconds === lastBeaconSecondsRef.current) {
        return;
      }

      lastBeaconSecondsRef.current = totalSeconds;
      trackEvent('page_active_time', {
        active_seconds: totalSeconds,
        transport_type: 'beacon',
      });
    };

    const intervalId = window.setInterval(() => {
      if (document.visibilityState !== 'visible') {
        return;
      }

      activeSecondsRef.current += 1;
      const currentSeconds = activeSecondsRef.current;

      if (
        (MILESTONES as readonly number[]).includes(currentSeconds) &&
        !firedMilestonesRef.current.has(currentSeconds)
      ) {
        firedMilestonesRef.current.add(currentSeconds);
        trackEvent('time_on_page_milestone', {
          active_seconds: currentSeconds,
        });
      }
    }, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushActiveTimeBeacon();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', flushActiveTimeBeacon);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', flushActiveTimeBeacon);
    };
  }, []);
}
