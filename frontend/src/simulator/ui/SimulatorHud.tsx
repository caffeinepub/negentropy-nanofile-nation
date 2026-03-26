import { getKernel } from '../kernel/registry';
import { KernelMode } from '../kernel/registry';

interface SimulatorHudProps {
  fps: number;
  particleCount: number;
  kernelMode: KernelMode;
}

/**
 * Minimal HUD overlay for the Simulator showing particle count, FPS, and attribution.
 * Styled to match the terminal aesthetic with high contrast and compact layout.
 */
export function SimulatorHud({ fps, particleCount, kernelMode }: SimulatorHudProps) {
  const kernel = getKernel(kernelMode);
  const showAttribution = kernel.attribution !== undefined;

  return (
    <div className="absolute top-4 left-4 pointer-events-none select-none z-10">
      <div className="bg-black/80 border border-primary/50 rounded px-3 py-2 font-mono text-xs space-y-1">
        <div className="text-primary">
          <span className="opacity-70">PARTICLES:</span>{' '}
          <span className="font-bold">{particleCount.toLocaleString()}</span>
        </div>
        <div className="text-primary">
          <span className="opacity-70">FPS:</span>{' '}
          <span className="font-bold">{fps}</span>
        </div>
        {showAttribution && (
          <div className="text-primary/80 text-[10px] pt-1 border-t border-primary/30">
            {kernel.attribution}
          </div>
        )}
      </div>
    </div>
  );
}
