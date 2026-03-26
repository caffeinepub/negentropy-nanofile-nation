import { ScrollArea } from '@/components/ui/scroll-area';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'hyperslice', label: '5D Hyperslice Model' },
  { id: 'parameters', label: 'Parameter Definitions' },
  { id: 'stress-methodology', label: 'Stress Test Methodology' },
  { id: 'metrics', label: 'Metrics Definitions' },
  { id: 'grid-67', label: '67-Point Grid Reference' },
];

export function DocTOC() {
  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ScrollArea className="h-[calc(100vh-16rem)]">
      <nav className="space-y-2">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            className="block w-full text-left px-3 py-2 text-sm terminal-text hover:bg-primary/10 hover:text-primary transition-colors rounded"
          >
            {section.label}
          </button>
        ))}
      </nav>
    </ScrollArea>
  );
}
