import { StressControls } from '@/stress/ui/StressControls';
import { LiveMetricsPanel } from '@/stress/ui/LiveMetricsPanel';
import { RunLogPanel } from '@/stress/ui/RunLogPanel';
import { SavedRunSummariesPanel } from '@/stress/ui/SavedRunSummariesPanel';
import { ImportExportPanel } from '@/components/terminal/ImportExportPanel';
import { useStressHarness } from '@/stress/harness/useStressHarness';
import { usePerfMetrics } from '@/stress/metrics/usePerfMetrics';
import { TerminalCard } from '@/components/terminal/TerminalCard';

export function StressTestPage() {
  const harness = useStressHarness();
  const metrics = usePerfMetrics(harness.isRunning);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TerminalCard title="STRESS HARNESS CONTROLS">
          <StressControls harness={harness} />
        </TerminalCard>
        <TerminalCard title="LIVE METRICS">
          <LiveMetricsPanel metrics={metrics} harness={harness} />
        </TerminalCard>
      </div>
      <TerminalCard title="RUN LOG">
        <RunLogPanel harness={harness} />
      </TerminalCard>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TerminalCard title="SAVED RUN SUMMARIES">
          <SavedRunSummariesPanel />
        </TerminalCard>
        <TerminalCard title="IMPORT / EXPORT">
          <ImportExportPanel />
        </TerminalCard>
      </div>
    </div>
  );
}
