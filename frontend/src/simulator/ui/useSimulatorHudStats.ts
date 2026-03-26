import { useEffect, useState, useRef } from 'react';

export interface HudStats {
  fps: number;
  particleCount: number;
}

/**
 * Lightweight stats hook for the Simulator HUD.
 * Computes FPS using requestAnimationFrame but only updates React state
 * at a reasonable cadence (4 times/sec) to avoid per-frame React rerenders.
 */
export function useSimulatorHudStats(particleCount: number, isRunning: boolean): HudStats {
  const [fps, setFps] = useState(0);
  const frameCountRef = useRef(0);
  const lastUpdateRef = useRef(performance.now());
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) {
      setFps(0);
      return;
    }

    let lastFrameTime = performance.now();
    frameCountRef.current = 0;
    lastUpdateRef.current = performance.now();

    const measureFrame = () => {
      const now = performance.now();
      frameCountRef.current++;

      // Update React state every 250ms (4 times/sec)
      if (now - lastUpdateRef.current >= 250) {
        const elapsed = (now - lastUpdateRef.current) / 1000;
        const currentFps = frameCountRef.current / elapsed;
        setFps(Math.round(currentFps));
        frameCountRef.current = 0;
        lastUpdateRef.current = now;
      }

      lastFrameTime = now;
      rafIdRef.current = requestAnimationFrame(measureFrame);
    };

    rafIdRef.current = requestAnimationFrame(measureFrame);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isRunning]);

  return { fps, particleCount };
}
