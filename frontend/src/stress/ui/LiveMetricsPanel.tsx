import { PerfMetrics } from '../metrics/usePerfMetrics';
import { StressHarness } from '../harness/useStressHarness';

interface LiveMetricsPanelProps {
  metrics: PerfMetrics;
  harness: StressHarness;
}

export function LiveMetricsPanel({ metrics, harness }: LiveMetricsPanelProps) {
  return (
    <div className="space-y-4 font-mono text-sm">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-muted-foreground terminal-text">FPS</div>
          <div className="text-2xl font-bold text-primary terminal-text">{metrics.fps}</div>
        </div>
        <div>
          <div className="text-muted-foreground terminal-text">Frame Time (ms)</div>
          <div className="text-2xl font-bold text-primary terminal-text">{metrics.frameTime}</div>
        </div>
        <div>
          <div className="text-muted-foreground terminal-text">CPU Time (ms)</div>
          <div className="text-2xl font-bold text-primary terminal-text">{metrics.cpuTime.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-muted-foreground terminal-text">Memory (MB)</div>
          <div className="text-2xl font-bold text-primary terminal-text">{metrics.memoryMB || 'N/A'}</div>
        </div>
        <div>
          <div className="text-muted-foreground terminal-text">Objects</div>
          <div className="text-2xl font-bold text-primary terminal-text">{harness.objectCount}</div>
        </div>
        <div>
          <div className="text-muted-foreground terminal-text">Particles</div>
          <div className="text-2xl font-bold text-primary terminal-text">{harness.particleCount}</div>
        </div>
      </div>
    </div>
  );
}
