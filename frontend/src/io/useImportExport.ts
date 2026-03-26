import { useState, useCallback } from 'react';
import { usePresets } from '@/storage/usePresets';
import { useRunSummaries } from '@/storage/useRunSummaries';
import type { StoredRecord } from '@/backend';

interface ExportData {
  version: string;
  presets: StoredRecord[];
  runSummaries: StoredRecord[];
}

function serializeExport(presets: StoredRecord[], runSummaries: StoredRecord[]): string {
  const data: ExportData = {
    version: '1.0',
    presets,
    runSummaries,
  };
  return JSON.stringify(data, null, 2);
}

function deserializeImport(json: string): ExportData {
  const data = JSON.parse(json);
  if (!data.version || !Array.isArray(data.presets) || !Array.isArray(data.runSummaries)) {
    throw new Error('Invalid import file format. Expected version, presets, and runSummaries arrays.');
  }
  return data;
}

export function useImportExport() {
  const { data: presets } = usePresets();
  const { data: runSummaries } = useRunSummaries();
  const { savePreset } = usePresets();
  const { saveSummary } = useRunSummaries();
  const [error, setError] = useState<string | null>(null);

  const exportData = useCallback(() => {
    const json = serializeExport(presets || [], runSummaries || []);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `negentropy-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [presets, runSummaries]);

  const importData = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const data = deserializeImport(text);
        for (const preset of data.presets) {
          await savePreset({ id: preset.metadata, name: preset.metadata, content: preset.content });
        }
        for (const summary of data.runSummaries) {
          await saveSummary({ id: summary.metadata, name: summary.metadata, content: summary.content });
        }
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Import failed');
      }
    },
    [savePreset, saveSummary]
  );

  const clearError = useCallback(() => setError(null), []);

  return { exportData, importData, error, clearError };
}
