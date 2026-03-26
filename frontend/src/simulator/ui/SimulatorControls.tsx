import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SimulatorState } from '../state/useSimulatorState';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { getAllKernelModes, getKernelDisplayName } from '../kernel/registry';

interface SimulatorControlsProps {
  state: SimulatorState;
}

export function SimulatorControls({ state }: SimulatorControlsProps) {
  const kernelModes = getAllKernelModes();

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {!state.isRunning ? (
          <Button onClick={state.start} className="flex-1 terminal-button">
            <Play className="mr-2 h-4 w-4" />
            Start
          </Button>
        ) : (
          <Button onClick={state.pause} className="flex-1 terminal-button" variant="secondary">
            <Pause className="mr-2 h-4 w-4" />
            Pause
          </Button>
        )}
        <Button onClick={state.reset} variant="outline" className="terminal-button">
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="kernel-mode" className="terminal-text">
          Simulation Kernel
        </Label>
        <Select value={state.kernelMode} onValueChange={(v) => state.setKernelMode(v as any)}>
          <SelectTrigger id="kernel-mode" className="terminal-input">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="terminal-card">
            {kernelModes.map((mode) => (
              <SelectItem key={mode} value={mode}>
                {getKernelDisplayName(mode)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="strand-count" className="terminal-text">
          Particle Count: {state.strandCount.toLocaleString()}
        </Label>
        <Slider
          id="strand-count"
          min={1000}
          max={200000}
          step={1000}
          value={[state.strandCount]}
          onValueChange={([v]) => state.setStrandCount(v)}
          className="terminal-slider"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="time-speed" className="terminal-text">
          Time Speed: {state.timeSpeed.toFixed(1)}x
        </Label>
        <Slider
          id="time-speed"
          min={0.1}
          max={5.0}
          step={0.1}
          value={[state.timeSpeed]}
          onValueChange={([v]) => state.setTimeSpeed(v)}
          className="terminal-slider"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="projection-mode" className="terminal-text">
          Projection Mode
        </Label>
        <Select value={state.projectionMode} onValueChange={state.setProjectionMode}>
          <SelectTrigger id="projection-mode" className="terminal-input">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="terminal-card">
            <SelectItem value="orthographic">Orthographic</SelectItem>
            <SelectItem value="stereographic">Stereographic</SelectItem>
            <SelectItem value="hyperbolic">Hyperbolic</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="noise" className="terminal-text">
          Noise: {state.noise.toFixed(2)}
        </Label>
        <Slider
          id="noise"
          min={0}
          max={0.5}
          step={0.01}
          value={[state.noise]}
          onValueChange={([v]) => state.setNoise(v)}
          className="terminal-slider"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tension" className="terminal-text">
          Tension: {state.tension.toFixed(1)}
        </Label>
        <Slider
          id="tension"
          min={0.1}
          max={3.0}
          step={0.1}
          value={[state.tension]}
          onValueChange={([v]) => state.setTension(v)}
          className="terminal-slider"
        />
      </div>
    </div>
  );
}
