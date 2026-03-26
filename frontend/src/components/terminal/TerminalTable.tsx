import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface TerminalTableProps {
  headers: string[];
  rows: (string | number)[][];
  caption?: string;
}

export function TerminalTable({ headers, rows, caption }: TerminalTableProps) {
  return (
    <div className="terminal-table-wrapper">
      <Table>
        {caption && <caption className="text-xs text-muted-foreground mb-2">{caption}</caption>}
        <TableHeader>
          <TableRow className="border-primary/30 hover:bg-primary/5">
            {headers.map((header, i) => (
              <TableHead key={i} className="text-primary terminal-text font-bold">
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i} className="border-primary/20 hover:bg-primary/5">
              {row.map((cell, j) => (
                <TableCell key={j} className="terminal-text">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
