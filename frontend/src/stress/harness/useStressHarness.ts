import { useState, useCallback, useRef, useContext } from 'react';
import { SafetyGuardContext } from '@/safety/SafetyGuardContext';

export interface StressHarness {
  preset: string;
  customWorkload: number;
  isRunning: boolean;
  currentPhase: number;
  totalPhases: number;
  phaseLog: string[];
  runSummary: RunSummary | null;
  objectCount: number;
  particleCount: number;
  setPreset: (preset: string) => void;
  setCustomWorkload: (workload: number) => void;
  startRun: () => void;
  stopRun: () => void;
}

export interface RunSummary {
  minFPS: number;
  avgFPS: number;
  worstFrameTime: number;
  finalWorkload: number;
  timestamp: number;
}

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

export function useStressHarness(): StressHarness {
  const safetyGuard = useContext(SafetyGuardContext);
  const [preset, setPreset] = useState('low');
  const [customWorkload, setCustomWorkload] = useState(1000);
  const [isRunning, setIsRunning] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [totalPhases] = useState(5);
  const [phaseLog, setPhaseLog] = useState<string[]>([]);
  const [runSummary, setRunSummary] = useState<RunSummary | null>(null);
  const [objectCount, setObjectCount] = useState(0);
  const [particleCount, setParticleCount] = useState(0);

  const intervalRef = useRef<number | null>(null);
  const fpsHistoryRef = useRef<number[]>([]);

  const startRun = useCallback(() => {
    if (isMobile && preset === 'extreme') {
      alert('Extreme preset is not recommended on mobile devices.');
      return;
    }

    setIsRunning(true);
    setCurrentPhase(0);
    setPhaseLog([]);
    setRunSummary(null);
    fpsHistoryRef.current = [];
    safetyGuard?.registerRunning('stress-test');

    let phase = 0;
    const baseWorkload = preset === 'low' ? 500 : preset === 'medium' ? 2000 : preset === 'high' ? 5000 : customWorkload;

    intervalRef.current = window.setInterval(() => {
      phase++;
      setCurrentPhase(phase);

      const workload = baseWorkload * phase;
      setObjectCount(Math.floor(workload * 0.3));
      setParticleCount(Math.floor(workload * 0.7));

      const simulatedFPS = Math.max(10, 60 - phase * 5 - Math.random() * 10);
      fpsHistoryRef.current.push(simulatedFPS);

      setPhaseLog((prev) => [
        ...prev,
        `Phase ${phase}: Workload ${workload} | FPS ${Math.round(simulatedFPS)} | ${new Date().toLocaleTimeString()}`,
      ]);

      if (phase >= totalPhases) {
        const minFPS = Math.min(...fpsHistoryRef.current);
        const avgFPS = fpsHistoryRef.current.reduce((a, b) => a + b, 0) / fpsHistoryRef.current.length;
        const worstFrameTime = 1000 / minFPS;

        setRunSummary({
          minFPS: Math.round(minFPS),
          avgFPS: Math.round(avgFPS),
          worstFrameTime: Math.round(worstFrameTime * 100) / 100,
          finalWorkload: workload,
          timestamp: Date.now(),
        });

        setIsRunning(false);
        safetyGuard?.unregisterRunning('stress-test');
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
    }, 2000);
  }, [preset, customWorkload, totalPhases, safetyGuard]);

  const stopRun = useCallback(() => {
    setIsRunning(false);
    setCurrentPhase(0);
    setObjectCount(0);
    setParticleCount(0);
    safetyGuard?.unregisterRunning('stress-test');
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [safetyGuard]);

  return {
    preset,
    customWorkload,
    isRunning,
    currentPhase,
    totalPhases,
    phaseLog,
    runSummary,
    objectCount,
    particleCount,
    setPreset,
    setCustomWorkload,
    startRun,
    stopRun,
  };
}
