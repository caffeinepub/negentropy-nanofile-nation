import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { StressHarness } from '../harness/useStressHarness';
import { Play, Square } from 'lucide-react';

interface StressControlsProps {
  harness: StressHarness;
}

export function StressControls({ harness }: StressControlsProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="preset" className="terminal-text">
          Workload Preset
        </Label>
        <Select value={harness.preset} onValueChange={harness.setPreset} disabled={harness.isRunning}>
          <SelectTrigger id="preset" className="terminal-input">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="terminal-card">
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="custom">Custom</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {harness.preset === 'custom' && (
        <div className="space-y-2">
          <Label htmlFor="custom-workload" className="terminal-text">
            Custom Workload
          </Label>
          <Input
            id="custom-workload"
            type="number"
            min={100}
            max={50000}
            step={100}
            value={harness.customWorkload}
            onChange={(e) => harness.setCustomWorkload(Number(e.target.value))}
            disabled={harness.isRunning}
            className="terminal-input"
          />
        </div>
      )}

      <div className="flex gap-2">
        {!harness.isRunning ? (
          <Button onClick={harness.startRun} className="flex-1 terminal-button">
            <Play className="mr-2 h-4 w-4" />
            Start Timed Run
          </Button>
        ) : (
          <Button onClick={harness.stopRun} className="flex-1 terminal-button" variant="destructive">
            <Square className="mr-2 h-4 w-4" />
            Stop
          </Button>
        )}
      </div>

      {harness.isRunning && (
        <div className="text-sm terminal-text">
          Phase {harness.currentPhase} / {harness.totalPhases}
        </div>
      )}
    </div>
  );
}
