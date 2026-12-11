import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { vertexShader, fragmentShader } from '../shaders/core';
import { store } from '../lib/motion';

// one "pose" per chapter — the orb glides between them while scrolling
const PRESETS = [
  { pos: [3.4, -0.3, -2.5], scale: 0.85, strength: 0.12, speed: 0.35, a: '#3b0a8c', b: '#b794ff' }, // 01 HELLO — right side, behind
  { pos: [2.6, 0.3, -0.5], scale: 0.75, strength: 0.08, speed: 0.25, a: '#1e1b4b', b: '#818cf8' }, // 02 MINDSET
  { pos: [-2.8, -0.2, -1], scale: 0.7,  strength: 0.18, speed: 0.5,  a: '#312e81', b: '#a5b4fc' }, // 03 STACK
  { pos: [0, 0, -3.5],     scale: 0.9,  strength: 0.24, speed: 0.6,  a: '#4a044e', b: '#f0abfc' }, // 04 WORK
  { pos: [2.4, 0, -1],     scale: 0.7,  strength: 0.1,  speed: 0.3,  a: '#2e1065', b: '#c084fc' }, // 05 JOURNEY
  { pos: [0, 0, 0],        scale: 1.25, strength: 0.16, speed: 0.45, a: '#2e1065', b: '#c4b5fd' }, // 06 CONTACT
].map((p) => ({
  ...p,
  pos: new THREE.Vector3(...p.pos),
  a: new THREE.Color(p.a),
  b: new THREE.Color(p.b),
}));

const target = new THREE.Vector3();

export default function AICore() {
  const mesh = useRef();
  const [hovered, setHovered] = useState(false);
  const speed = useRef(PRESETS[0].speed);
  const curScale = useRef(PRESETS[0].scale);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uStrength: { value: PRESETS[0].strength },
      uEnergy: { value: 0 },
      uColorA: { value: PRESETS[0].a.clone() },
      uColorB: { value: PRESETS[0].b.clone() },
    }),
    []
  );

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;

    const { lerp } = THREE.MathUtils;
    const k = PRESETS[Math.min(store.section, PRESETS.length - 1)];
    const ease = 0.04;
    const isMobile = window.innerWidth < 768;

    // glide toward the active chapter's preset
    target.set(isMobile ? 0 : k.pos.x, k.pos.y, k.pos.z);
    m.position.lerp(target, ease);
    uniforms.uColorA.value.lerp(k.a, ease);
    uniforms.uColorB.value.lerp(k.b, ease);
    uniforms.uStrength.value = lerp(uniforms.uStrength.value, k.strength, ease);
    speed.current = lerp(speed.current, k.speed, ease);

    // scroll speed → energy (decays when scrolling stops)
    store.velocity *= 0.92;
    const energy = Math.min(Math.abs(store.velocity) / 40, 1);
    uniforms.uEnergy.value = lerp(uniforms.uEnergy.value, energy, 0.1);

    // advance time at a variable speed (no jumps)
    uniforms.uTime.value += delta * (speed.current + uniforms.uEnergy.value * 1.5);
    uniforms.uHover.value = lerp(uniforms.uHover.value, hovered ? 1 : 0, 0.08);

    // size = chapter scale × elastic intro (0 → 1 after the preloader)
    curScale.current = lerp(curScale.current, k.scale, ease);
    m.scale.setScalar(Math.max(curScale.current * store.intro, 0.0001));

    // turn toward the mouse + slow idle spin
    m.rotation.y = lerp(m.rotation.y, state.pointer.x * 0.6 + state.clock.elapsedTime * 0.15, 0.05);
    m.rotation.x = lerp(m.rotation.x, -state.pointer.y * 0.4, 0.05);
  });

  return (
    <mesh
      ref={mesh}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <icosahedronGeometry args={[1.4, 64]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}