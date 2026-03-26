import { ScrollArea } from '@/components/ui/scroll-area';
import { StressHarness } from '../harness/useStressHarness';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface RunLogPanelProps {
  harness: StressHarness;
}

export function RunLogPanel({ harness }: RunLogPanelProps) {
  return (
    <div className="space-y-4">
      <ScrollArea className="h-48 rounded border border-primary/30 p-4 bg-background/50">
        {harness.phaseLog.length === 0 ? (
          <div className="text-muted-foreground terminal-text text-sm">No run in progress...</div>
        ) : (
          <div className="space-y-1 font-mono text-xs terminal-text">
            {harness.phaseLog.map((log, i) => (
              <div key={i}>{log}</div>
            ))}
          </div>
        )}
      </ScrollArea>

      {harness.runSummary && (
        <Alert className="terminal-card">
          <AlertTitle className="terminal-text font-bold">Run Summary</AlertTitle>
          <AlertDescription className="terminal-text space-y-1 text-sm">
            <div>Min FPS: {harness.runSummary.minFPS}</div>
            <div>Avg FPS: {harness.runSummary.avgFPS}</div>
            <div>Worst Frame Time: {harness.runSummary.worstFrameTime} ms</div>
            <div>Final Workload: {harness.runSummary.finalWorkload}</div>
            <div>Timestamp: {new Date(harness.runSummary.timestamp).toLocaleString()}</div>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
