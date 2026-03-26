import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SimulatorState } from './state/useSimulatorState';
import { getKernel } from './kernel/registry';
import { SimulatorHud } from './ui/SimulatorHud';
import { useSimulatorHudStats } from './ui/useSimulatorHudStats';

interface HypersliceCanvasProps {
  state: SimulatorState;
}

function StrandMesh({ state }: { state: SimulatorState }) {
  const meshRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);
  const positionsRef = useRef<Float32Array | null>(null);
  const colorsRef = useRef<Float32Array | null>(null);
  const lastCountRef = useRef(0);
  const lastKernelModeRef = useRef(state.kernelMode);

  // Initialize or reinitialize buffers when count or kernel changes
  useEffect(() => {
    const kernel = getKernel(state.kernelMode);
    const needsReinit = 
      lastCountRef.current !== state.strandCount || 
      lastKernelModeRef.current !== state.kernelMode;

    if (needsReinit) {
      // Allocate new typed arrays
      positionsRef.current = new Float32Array(state.strandCount * 3);
      colorsRef.current = new Float32Array(state.strandCount * 3);
      
      // Initialize kernel
      kernel.init(state.strandCount);
      
      // Initial update
      kernel.update(positionsRef.current, colorsRef.current, {
        count: state.strandCount,
        projectionMode: state.projectionMode,
        time: 0,
        noise: state.noise,
        tension: state.tension,
      });

      // Update geometry
      if (meshRef.current) {
        const geometry = meshRef.current.geometry;
        geometry.setAttribute('position', new THREE.BufferAttribute(positionsRef.current, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colorsRef.current, 3));
        geometry.attributes.position.needsUpdate = true;
        geometry.attributes.color.needsUpdate = true;
      }

      lastCountRef.current = state.strandCount;
      lastKernelModeRef.current = state.kernelMode;
      timeRef.current = 0;
    }
  }, [state.strandCount, state.kernelMode, state.projectionMode, state.noise, state.tension]);

  useFrame((_, delta) => {
    if (!state.isRunning || !meshRef.current || !positionsRef.current || !colorsRef.current) return;
    
    timeRef.current += delta * state.timeSpeed;

    const kernel = getKernel(state.kernelMode);
    
    // Update arrays in-place (no allocation)
    kernel.update(positionsRef.current, colorsRef.current, {
      count: state.strandCount,
      projectionMode: state.projectionMode,
      time: timeRef.current,
      noise: state.noise,
      tension: state.tension,
    });

    // Mark attributes as needing update (no setAttribute call)
    meshRef.current.geometry.attributes.position.needsUpdate = true;
    meshRef.current.geometry.attributes.color.needsUpdate = true;
  });

  // Initial geometry setup
  const initialPositions = new Float32Array(state.strandCount * 3);
  const initialColors = new Float32Array(state.strandCount * 3);

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[initialPositions, 3]} />
        <bufferAttribute attach="attributes-color" args={[initialColors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} />
    </points>
  );
}

export function HypersliceCanvas({ state }: HypersliceCanvasProps) {
  const hudStats = useSimulatorHudStats(state.strandCount, state.isRunning);

  return (
    <div className="relative w-full h-full bg-black rounded">
      <SimulatorHud 
        fps={hudStats.fps} 
        particleCount={state.strandCount} 
        kernelMode={state.kernelMode}
      />
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <StrandMesh state={state} />
        <OrbitControls enableDamping dampingFactor={0.05} />
        <gridHelper args={[10, 10, 0x00ff00, 0x003300]} />
      </Canvas>
    </div>
  );
}
