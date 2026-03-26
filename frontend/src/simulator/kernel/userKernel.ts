import { SimulationKernel, SimulationKernelParams } from './SimulationKernel';

/**
 * USER SIMULATION KERNEL
 * 
 * This is the dedicated insertion point for your custom simulation math.
 * 
 * INSTRUCTIONS:
 * 1. Replace the update() method body with your simulation code
 * 2. Keep the method signature unchanged (positions, colors, params)
 * 3. Write particle data directly into the positions and colors arrays
 * 4. Use init() to precompute any per-particle constants (optional)
 * 5. Do NOT allocate new Float32Arrays in update() - write in-place
 * 
 * ARRAY LAYOUT:
 * - positions[i*3 + 0] = x coordinate of particle i
 * - positions[i*3 + 1] = y coordinate of particle i
 * - positions[i*3 + 2] = z coordinate of particle i
 * - colors[i*3 + 0] = red component (0-1) of particle i
 * - colors[i*3 + 1] = green component (0-1) of particle i
 * - colors[i*3 + 2] = blue component (0-1) of particle i
 * 
 * AVAILABLE PARAMETERS (params object):
 * - params.count: number of particles
 * - params.time: elapsed time in seconds
 * - params.projectionMode: string ('orthographic', 'stereographic', 'hyperbolic')
 * - params.noise: noise amount (0-0.5)
 * - params.tension: tension parameter (0.1-3.0)
 */

export class UserKernel implements SimulationKernel {
  readonly name = 'User Implementation';
  readonly attribution = 'Simulation math: User implementation';

  private particleCount = 0;
  private seeds: Float32Array = new Float32Array(0);

  init(count: number): void {
    this.particleCount = count;
    // Precompute random seeds for each particle (avoids per-frame randomness)
    this.seeds = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      this.seeds[i] = Math.random();
    }
  }

  update(positions: Float32Array, colors: Float32Array, params: SimulationKernelParams): void {
    // ============================================================================
    // PASTE YOUR SIMULATION CODE HERE
    // ============================================================================
    // 
    // Example implementation (replace this with your math):
    // This is a high-performance particle system optimized for 1M+ particles
    
    const { count, time, projectionMode, noise, tension } = params;
    const phi = 1.618033988749895; // Golden ratio
    const tau = Math.PI * 2;

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * tau * phi;
      const radius = 2 + Math.sin(time + t * 10) * 0.5;

      let x = 0, y = 0, z = 0;

      // Projection mode selection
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

      // Add noise using precomputed seeds (no per-frame random calls)
      x += (this.seeds[i * 3] - 0.5) * noise;
      y += (this.seeds[i * 3 + 1] - 0.5) * noise;
      z += (this.seeds[i * 3 + 2] - 0.5) * noise;

      // Write positions in-place
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Compute color based on position and time
      const hue = (t + time * 0.1) % 1;
      colors[i * 3] = Math.abs(Math.sin(hue * tau));
      colors[i * 3 + 1] = Math.abs(Math.sin((hue + 0.33) * tau));
      colors[i * 3 + 2] = Math.abs(Math.sin((hue + 0.66) * tau));
    }

    // ============================================================================
    // END OF USER CODE SECTION
    // ============================================================================
  }
}
