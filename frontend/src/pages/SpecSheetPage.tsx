import { SpecContent } from '@/spec/SpecContent';
import { DocTOC } from '@/components/terminal/DocTOC';
import { TerminalCard } from '@/components/terminal/TerminalCard';
import { ScrollArea } from '@/components/ui/scroll-area';

export function SpecSheetPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="hidden lg:block lg:col-span-1">
        <TerminalCard title="TABLE OF CONTENTS" className="sticky top-20">
          <DocTOC />
        </TerminalCard>
      </div>
      <div className="lg:col-span-3">
        <TerminalCard title="SPECIFICATION DOCUMENT">
          <ScrollArea className="h-[calc(100vh-12rem)]">
            <SpecContent />
          </ScrollArea>
        </TerminalCard>
      </div>
    </div>
  );
}
