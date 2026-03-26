import { SimulationKernel, SimulationKernelParams } from './SimulationKernel';

/**
 * Placeholder Kernel (Fallback)
 * 
 * This kernel provides a simple fallback visualization using basic 5D hyperslice math.
 * It serves as a reference implementation and fallback when the user kernel is not selected.
 */

export class PlaceholderKernel implements SimulationKernel {
  readonly name = 'Placeholder (Fallback)';
  readonly attribution = undefined; // No attribution for placeholder

  private particleCount = 0;
  private offsets: Float32Array = new Float32Array(0);

  init(count: number): void {
    this.particleCount = count;
    // Precompute per-particle offsets to avoid per-frame randomness
    this.offsets = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      this.offsets[i] = (Math.random() - 0.5) * 0.1;
    }
  }

  update(positions: Float32Array, colors: Float32Array, params: SimulationKernelParams): void {
    const { count, time, projectionMode, noise, tension } = params;
    const phi = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 2 * phi;
      const radius = 2 + Math.sin(time + t * 10) * 0.5;

      let x = 0, y = 0, z = 0;

      switch (projectionMode) {
        case 'orthographic':
          x = Math.cos(angle) * radius;
          y = Math.sin(angle) * radius;
          z = Math.sin(time + t * 5) * tension;
          break;
        case 'stereographic':
          const r = radius / (1 + Math.sin(time + t * 5));
          x = Math.cos(angle) * r;
          y = Math.sin(angle) * r;
          z = Math.cos(time + t * 3) * tension;
          break;
        case 'hyperbolic':
          x = Math.sinh(Math.cos(angle) * tension) * radius * 0.5;
          y = Math.sinh(Math.sin(angle) * tension) * radius * 0.5;
          z = Math.cosh(time + t * 4) * 0.5;
          break;
        default:
          x = Math.cos(angle) * radius;
          y = Math.sin(angle) * radius;
          z = Math.sin(time + t * 5) * tension;
      }

      // Apply precomputed noise offsets
      x += this.offsets[i * 3] * noise;
      y += this.offsets[i * 3 + 1] * noise;
      z += this.offsets[i * 3 + 2] * noise;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const hue = (t + time * 0.1) % 1;
      colors[i * 3] = Math.abs(Math.sin(hue * Math.PI * 2));
      colors[i * 3 + 1] = Math.abs(Math.sin((hue + 0.33) * Math.PI * 2));
      colors[i * 3 + 2] = Math.abs(Math.sin((hue + 0.66) * Math.PI * 2));
    }
  }
}
