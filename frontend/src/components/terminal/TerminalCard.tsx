import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TerminalCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function TerminalCard({ title, children, className }: TerminalCardProps) {
  return (
    <div className={cn('terminal-card flex flex-col', className)}>
      {title && (
        <div className="border-b border-primary/30 px-4 py-2 flex-shrink-0">
          <h2 className="terminal-text font-bold text-sm tracking-wider">{title}</h2>
        </div>
      )}
      <div className={cn('p-4', title ? 'flex-1 min-h-0' : '')}>{children}</div>
    </div>
  );
}
