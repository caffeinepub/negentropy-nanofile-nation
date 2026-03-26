/**
 * Simulation Kernel Contract
 * 
 * This interface defines the contract that all simulation kernels must implement.
 * The renderer allocates typed arrays once and passes them to the kernel for in-place updates.
 * 
 * Contract requirements:
 * - init(): Called once when the kernel is first activated or when particle count changes
 * - update(): Called every frame to fill position and color arrays in-place
 * - Positions: Float32Array with [x, y, z, x, y, z, ...] layout (3 floats per particle)
 * - Colors: Float32Array with [r, g, b, r, g, b, ...] layout (3 floats per particle, range 0-1)
 * - Do NOT allocate new arrays in update(); write directly to the provided buffers
 * - Return value: none (arrays are modified in-place)
 */

export interface SimulationKernelParams {
  count: number;
  projectionMode: string;
  time: number;
  noise: number;
  tension: number;
}

export interface SimulationKernel {
  /**
   * Initialize the kernel with the given particle count.
   * Called once at startup and whenever particle count changes.
   * Use this to precompute any per-particle constants (seeds, offsets, etc.)
   */
  init(count: number): void;

  /**
   * Update particle positions and colors in-place.
   * Write directly to the provided Float32Arrays without allocating new buffers.
   * 
   * @param positions - Float32Array to fill with [x, y, z, x, y, z, ...] (length = count * 3)
   * @param colors - Float32Array to fill with [r, g, b, r, g, b, ...] (length = count * 3)
   * @param params - Current simulation parameters
   */
  update(positions: Float32Array, colors: Float32Array, params: SimulationKernelParams): void;

  /**
   * Display name for UI selection
   */
  readonly name: string;

  /**
   * Optional attribution line shown in HUD when this kernel is active
   */
  readonly attribution?: string;
}
