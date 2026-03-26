import { useRunSummaries } from '@/storage/useRunSummaries';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2 } from 'lucide-react';

export function SavedRunSummariesPanel() {
  const { data: summaries, isLoading, deleteSummary } = useRunSummaries();

  if (isLoading) {
    return <div className="text-muted-foreground terminal-text">Loading...</div>;
  }

  if (!summaries || summaries.length === 0) {
    return <div className="text-muted-foreground terminal-text">No saved run summaries.</div>;
  }

  return (
    <ScrollArea className="h-64">
      <div className="space-y-2">
        {summaries.map((record) => {
          const content = JSON.parse(record.content);
          return (
            <div key={record.metadata} className="border border-primary/30 rounded p-3 space-y-1 terminal-text text-sm">
              <div className="flex justify-between items-start">
                <div className="font-bold">{record.metadata}</div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteSummary(record.metadata)}
                  className="h-6 w-6 p-0"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
              <div>Min FPS: {content.minFPS}</div>
              <div>Avg FPS: {content.avgFPS}</div>
              <div>Worst Frame: {content.worstFrameTime} ms</div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
