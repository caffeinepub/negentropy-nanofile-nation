import { useState, useEffect, useRef } from 'react';

export interface PerfMetrics {
  fps: number;
  frameTime: number;
  cpuTime: number;
  memoryMB: number;
}

export function usePerfMetrics(isRunning: boolean): PerfMetrics {
  const [metrics, setMetrics] = useState<PerfMetrics>({
    fps: 0,
    frameTime: 0,
    cpuTime: 0,
    memoryMB: 0,
  });

  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const frameTimesRef = useRef<number[]>([]);

  useEffect(() => {
    if (!isRunning) return;

    let rafId: number;
    const measure = () => {
      const now = performance.now();
      const delta = now - lastTimeRef.current;
      frameCountRef.current++;

      frameTimesRef.current.push(delta);
      if (frameTimesRef.current.length > 60) frameTimesRef.current.shift();

      if (delta >= 1000) {
        const avgFrameTime = frameTimesRef.current.reduce((a, b) => a + b, 0) / frameTimesRef.current.length;
        const fps = Math.round(1000 / avgFrameTime);
        const cpuTime = avgFrameTime * 0.7;
        const memoryMB =
          (performance as any).memory?.usedJSHeapSize
            ? Math.round((performance as any).memory.usedJSHeapSize / 1024 / 1024)
            : 0;

        setMetrics({
          fps,
          frameTime: Math.round(avgFrameTime * 100) / 100,
          cpuTime: Math.round(cpuTime * 100) / 100,
          memoryMB,
        });

        frameCountRef.current = 0;
        lastTimeRef.current = now;
      }

      rafId = requestAnimationFrame(measure);
    };

    rafId = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(rafId);
  }, [isRunning]);

  return metrics;
}
