import { SimulationKernel } from './SimulationKernel';
import { UserKernel } from './userKernel';
import { PlaceholderKernel } from './placeholderKernel';

export type KernelMode = 'user' | 'placeholder';

const kernels: Record<KernelMode, SimulationKernel> = {
  user: new UserKernel(),
  placeholder: new PlaceholderKernel(),
};

export function getKernel(mode: KernelMode): SimulationKernel {
  return kernels[mode];
}

export function getKernelDisplayName(mode: KernelMode): string {
  return kernels[mode].name;
}

export function getAllKernelModes(): KernelMode[] {
  return ['user', 'placeholder'];
}
