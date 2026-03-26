import { useState, useCallback, useContext } from 'react';
import { SafetyGuardContext } from '@/safety/SafetyGuardContext';
import { KernelMode } from '../kernel/registry';

export interface SimulatorState {
  strandCount: number;
  timeSpeed: number;
  projectionMode: string;
  noise: number;
  tension: number;
  isRunning: boolean;
  kernelMode: KernelMode;
  setStrandCount: (count: number) => void;
  setTimeSpeed: (speed: number) => void;
  setProjectionMode: (mode: string) => void;
  setNoise: (noise: number) => void;
  setTension: (tension: number) => void;
  setKernelMode: (mode: KernelMode) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
}

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
const MAX_STRANDS_MOBILE = 50000;
const MAX_STRANDS_DESKTOP = 200000;

export function useSimulatorState(): SimulatorState {
  const safetyGuard = useContext(SafetyGuardContext);
  const [strandCount, setStrandCountRaw] = useState(isMobile ? 5000 : 10000);
  const [timeSpeed, setTimeSpeed] = useState(1.0);
  const [projectionMode, setProjectionMode] = useState('orthographic');
  const [noise, setNoise] = useState(0.05);
  const [tension, setTension] = useState(1.0);
  const [isRunning, setIsRunning] = useState(false);
  const [kernelMode, setKernelMode] = useState<KernelMode>('user');

  const setStrandCount = useCallback(
    (count: number) => {
      const max = isMobile ? MAX_STRANDS_MOBILE : MAX_STRANDS_DESKTOP;
      setStrandCountRaw(Math.min(count, max));
    },
    []
  );

  const start = useCallback(() => {
    setIsRunning(true);
    safetyGuard?.registerRunning('simulator');
  }, [safetyGuard]);

  const pause = useCallback(() => {
    setIsRunning(false);
    safetyGuard?.unregisterRunning('simulator');
  }, [safetyGuard]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setStrandCountRaw(isMobile ? 5000 : 10000);
    setTimeSpeed(1.0);
    setProjectionMode('orthographic');
    setNoise(0.05);
    setTension(1.0);
    setKernelMode('user');
    safetyGuard?.unregisterRunning('simulator');
  }, [safetyGuard]);

  return {
    strandCount,
    timeSpeed,
    projectionMode,
    noise,
    tension,
    isRunning,
    kernelMode,
    setStrandCount,
    setTimeSpeed,
    setProjectionMode,
    setNoise,
    setTension,
    setKernelMode,
    start,
    pause,
    reset,
  };
}
