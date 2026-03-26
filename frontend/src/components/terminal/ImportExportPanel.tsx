import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useImportExport } from '@/io/useImportExport';
import { Download, Upload } from 'lucide-react';

export function ImportExportPanel() {
  const { exportData, importData, error, clearError } = useImportExport();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      importData(file);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive" className="terminal-card">
          <AlertDescription className="terminal-text">{error}</AlertDescription>
          <Button variant="ghost" size="sm" onClick={clearError} className="mt-2">
            Dismiss
          </Button>
        </Alert>
      )}
      <div className="space-y-2">
        <Label htmlFor="export-btn" className="terminal-text">
          Export Data
        </Label>
        <Button onClick={exportData} className="w-full terminal-button" id="export-btn">
          <Download className="mr-2 h-4 w-4" />
          Download JSON
        </Button>
      </div>
      <div className="space-y-2">
        <Label htmlFor="import-file" className="terminal-text">
          Import Data
        </Label>
        <div className="flex items-center gap-2">
          <Input
            id="import-file"
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="terminal-input flex-1"
          />
          <Upload className="h-4 w-4 text-primary" />
        </div>
      </div>
    </div>
  );
}
