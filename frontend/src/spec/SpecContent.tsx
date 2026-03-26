import { TerminalTable } from '@/components/terminal/TerminalTable';

export function SpecContent() {
  return (
    <div className="prose prose-invert max-w-none terminal-text space-y-8 px-4">
      <section id="overview">
        <h2 className="text-2xl font-bold text-primary border-b border-primary/30 pb-2">Overview</h2>
        <p>
          Negentropy Nanofile Nation is a performance visualization and stress-testing harness designed to simulate and
          analyze 5D hyperslice projections. The system combines real-time strand rendering with a comprehensive
          performance measurement suite.
        </p>
      </section>

      <section id="hyperslice">
        <h2 className="text-2xl font-bold text-primary border-b border-primary/30 pb-2">5D Hyperslice Model</h2>
        <p>
          The simulator projects a 5-dimensional manifold into 3D space using configurable projection modes. Each strand
          represents a trajectory through the hyperslice, colored by its position in the 5D space and animated over time.
        </p>
        <h3 className="text-lg font-bold text-primary mt-4">Projection Modes</h3>
        <TerminalTable
          headers={['Mode', 'Description', 'Use Case']}
          rows={[
            ['Orthographic', 'Linear projection preserving parallel lines', 'General visualization'],
            ['Stereographic', 'Conformal projection from hypersphere', 'Curved manifold analysis'],
            ['Hyperbolic', 'Hyperbolic geometry projection', 'Non-Euclidean space exploration'],
          ]}
        />
      </section>

      <section id="parameters">
        <h2 className="text-2xl font-bold text-primary border-b border-primary/30 pb-2">Parameter Definitions</h2>
        <TerminalTable
          headers={['Parameter', 'Range', 'Default', 'Description']}
          rows={[
            ['Strand Count', '500 - 20000', '5000', 'Number of strands rendered per frame'],
            ['Time Speed', '0.1 - 5.0', '1.0', 'Animation speed multiplier'],
            ['Noise', '0.0 - 0.5', '0.05', 'Random displacement magnitude'],
            ['Tension', '0.1 - 3.0', '1.0', 'Geometric deformation factor'],
          ]}
        />
      </section>

      <section id="stress-methodology">
        <h2 className="text-2xl font-bold text-primary border-b border-primary/30 pb-2">Stress Test Methodology</h2>
        <p>
          The stress harness executes a timed multi-phase run, progressively increasing workload to measure performance
          degradation. Each phase lasts 2 seconds and scales the object/particle count linearly.
        </p>
        <h3 className="text-lg font-bold text-primary mt-4">Workload Presets</h3>
        <TerminalTable
          headers={['Preset', 'Base Workload', 'Max Workload (Phase 5)', 'Target Platform']}
          rows={[
            ['Low', '500', '2500', 'Mobile / Low-end'],
            ['Medium', '2000', '10000', 'Desktop / Mid-range'],
            ['High', '5000', '25000', 'High-end Desktop'],
            ['Custom', 'User-defined', 'User-defined', 'Advanced testing'],
          ]}
        />
      </section>

      <section id="metrics">
        <h2 className="text-2xl font-bold text-primary border-b border-primary/30 pb-2">Metrics Definitions</h2>
        <TerminalTable
          headers={['Metric', 'Unit', 'Description']}
          rows={[
            ['FPS', 'frames/sec', 'Frames rendered per second (60-frame rolling average)'],
            ['Frame Time', 'ms', 'Time to render one frame (average)'],
            ['CPU Time', 'ms', 'Estimated CPU time per frame (70% of frame time)'],
            ['Memory', 'MB', 'JavaScript heap size (if available)'],
            ['Objects', 'count', 'Number of 3D objects in scene'],
            ['Particles', 'count', 'Number of particle instances'],
          ]}
        />
      </section>

      <section id="grid-67">
        <h2 className="text-2xl font-bold text-primary border-b border-primary/30 pb-2">67-Point Grid Reference</h2>
        <p>
          The 67-point grid is a conceptual lattice representing the structural nodes of the manifold collapse. Each
          point is assigned a bit-weight and role within the system's geometric hierarchy.
        </p>
        <TerminalTable
          headers={['Point', 'Bit-Weight', 'Vector Role', 'Sphere', 'Trigger Condition']}
          rows={[
            ['00', '2^0 = 1', 'w-seed (Inhale)', '14:4 Base', 'μ[0] & 0xF ≡ 0x1'],
            ['01', '2^1 = 2', 'x-origin', '14:4 Base', 'Alignment < 0.07 rad'],
            ['07', '2^7 = 128', 'y-acceleration', '28:8 Mid', 'Velocity ≡ s0o'],
            ['14', '2^14', 'Base-Gate', '14:4 Base', 'Interlock Check: TRUE'],
            ['28', '2^28', 'Mid-Gate', '28:8 Mid', 'Alpha-Decay > 0.5'],
            ['33', '2^33', 'z-refraction', '28:8 Mid', 'Blue Streak Reflection'],
            ['42', '2^42', 'w-rotation (Time)', '56:16 Peak', 'μ[1] ≡ 0x42 (Calm)'],
            ['56', '2^56', 'Zenith Node', '56:16 Peak', 'μ[56] ≡ 0x5A ([Z])'],
            ['60', '2^60', 'Hyper-static', '56:16 Peak', 'Pressure > 240 psi'],
            ['66', '2^66 mod 14', 'w-terminal echo', '14:4 Base', 'Cycle ≡ 3 mod 4'],
          ]}
          caption="Intermediate points (02-13, 15-27, etc.) follow logarithmic slope between sphere boundaries."
        />
      </section>
    </div>
  );
}
