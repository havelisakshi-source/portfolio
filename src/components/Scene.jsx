import { useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import AICore from './AICore';
import Particles from './Particles';

function CameraRig() {
  useFrame(({ camera, pointer }) => {
    const { lerp } = THREE.MathUtils;
    camera.position.x = lerp(camera.position.x, pointer.x * 0.5, 0.03);
    camera.position.y = lerp(camera.position.y, pointer.y * 0.35, 0.03);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const caOffset = useMemo(() => new THREE.Vector2(0.0007, 0.0007), []);

  return (
    <div className="canvas-wrap">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 2]}
        eventSource={document.getElementById('root')}
        eventPrefix="client"
      >
        <color attach="background" args={['#07050f']} />
        <Stars radius={60} depth={50} count={isMobile ? 1500 : 4000} factor={3} fade speed={0.6} />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.6}>
          <AICore />
        </Float>
        <Particles count={isMobile ? 900 : 2000} />
        <CameraRig />

        <EffectComposer>
          <Bloom intensity={1.1} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
          {!isMobile && <ChromaticAberration offset={caOffset} />}
          <Noise opacity={0.04} />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}