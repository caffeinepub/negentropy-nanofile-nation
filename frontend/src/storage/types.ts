export interface SimulationPreset {
  id: string;
  name: string;
  strandCount: number;
  timeSpeed: number;
  projectionMode: string;
  noise: number;
  tension: number;
  timestamp: number;
}

export interface StressRunSummary {
  id: string;
  name: string;
  minFPS: number;
  avgFPS: number;
  worstFrameTime: number;
  finalWorkload: number;
  timestamp: number;
}
