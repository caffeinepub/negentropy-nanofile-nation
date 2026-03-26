import { useContext } from 'react';
import { SafetyGuardContext } from './SafetyGuardContext';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export function EmergencyStopBar() {
  const safetyGuard = useContext(SafetyGuardContext);

  if (!safetyGuard?.isRunning) return null;

  return (
    <div className="bg-destructive text-destructive-foreground px-4 py-2 flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm font-bold terminal-text">
        <AlertTriangle className="h-4 w-4" />
        SIMULATION RUNNING
      </div>
      <Button onClick={safetyGuard.emergencyStop} variant="outline" size="sm" className="terminal-button">
        EMERGENCY STOP
      </Button>
    </div>
  );
}
