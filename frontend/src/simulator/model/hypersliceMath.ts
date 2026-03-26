export interface Strand {
  x: number;
  y: number;
  z: number;
  r: number;
  g: number;
  b: number;
}

export function generate5DStrands(
  count: number,
  projectionMode: string,
  time: number,
  noise: number,
  tension: number
): Strand[] {
  const strands: Strand[] = [];
  const phi = (1 + Math.sqrt(5)) / 2;

  for (let i = 0; i < count; i++) {
    const t = i / count;
    const angle = t * Math.PI * 2 * phi;
    const radius = 2 + Math.sin(time + t * 10) * 0.5;

    let x = 0,
      y = 0,
      z = 0;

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

    x += (Math.random() - 0.5) * noise;
    y += (Math.random() - 0.5) * noise;
    z += (Math.random() - 0.5) * noise;

    const hue = (t + time * 0.1) % 1;
    const r = Math.abs(Math.sin(hue * Math.PI * 2));
    const g = Math.abs(Math.sin((hue + 0.33) * Math.PI * 2));
    const b = Math.abs(Math.sin((hue + 0.66) * Math.PI * 2));

    strands.push({ x, y, z, r, g, b });
  }

  return strands;
}
