import { createContext, useState, useCallback, ReactNode } from 'react';

interface SafetyGuardContextValue {
  isRunning: boolean;
  runningComponents: Set<string>;
  registerRunning: (component: string) => void;
  unregisterRunning: (component: string) => void;
  emergencyStop: () => void;
}

export const SafetyGuardContext = createContext<SafetyGuardContextValue | undefined>(undefined);

export function SafetyGuardProvider({ children }: { children: ReactNode }) {
  const [runningComponents, setRunningComponents] = useState<Set<string>>(new Set());

  const registerRunning = useCallback((component: string) => {
    setRunningComponents((prev) => new Set(prev).add(component));
  }, []);

  const unregisterRunning = useCallback((component: string) => {
    setRunningComponents((prev) => {
      const next = new Set(prev);
      next.delete(component);
      return next;
    });
  }, []);

  const emergencyStop = useCallback(() => {
    setRunningComponents(new Set());
    window.dispatchEvent(new CustomEvent('emergency-stop'));
  }, []);

  const isRunning = runningComponents.size > 0;

  return (
    <SafetyGuardContext.Provider
      value={{ isRunning, runningComponents, registerRunning, unregisterRunning, emergencyStop }}
    >
      {children}
    </SafetyGuardContext.Provider>
  );
}
