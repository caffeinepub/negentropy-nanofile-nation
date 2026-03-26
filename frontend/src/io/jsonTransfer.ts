import { SimulationPreset, StressRunSummary } from '@/storage/types';

interface ExportData {
  version: string;
  presets: SimulationPreset[];
  runSummaries: StressRunSummary[];
}

export function serializeExport(presets: SimulationPreset[], runSummaries: StressRunSummary[]): string {
  const data: ExportData = {
    version: '1.0',
    presets,
    runSummaries,
  };
  return JSON.stringify(data, null, 2);
}

export function deserializeImport(json: string): ExportData {
  const data = JSON.parse(json);
  if (!data.version || !Array.isArray(data.presets) || !Array.isArray(data.runSummaries)) {
    throw new Error('Invalid import file format. Expected version, presets, and runSummaries arrays.');
  }
  return data;
}
