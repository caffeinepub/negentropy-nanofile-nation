import { HypersliceCanvas } from '@/simulator/HypersliceCanvas';
import { SimulatorControls } from '@/simulator/ui/SimulatorControls';
import { useSimulatorState } from '@/simulator/state/useSimulatorState';
import { TerminalCard } from '@/components/terminal/TerminalCard';

export function SimulatorPage() {
  const simulatorState = useSimulatorState();

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 order-1">
        <TerminalCard title="5D HYPERSLICE VISUALIZATION" className="h-[70vh] lg:h-[600px] flex flex-col">
          <div className="flex-1 min-h-0">
            <HypersliceCanvas state={simulatorState} />
          </div>
        </TerminalCard>
      </div>
      <div className="lg:col-span-1 order-2">
        <TerminalCard title="SIMULATION CONTROLS">
          <SimulatorControls state={simulatorState} />
        </TerminalCard>
      </div>
    </div>
  );
}
