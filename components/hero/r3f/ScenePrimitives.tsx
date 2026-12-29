import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const gold = "#c99b62";
export const roseGold = "#d49a87";

export function Stage() {
  return <group position={[0, -1.52, 0]}>
    <mesh position={[0, -.12, 0]} receiveShadow>
      <cylinderGeometry args={[2.05, 2.13, .22, 80]} />
      <meshStandardMaterial color="#c49a62" metalness={.72} roughness={.23} />
    </mesh>
    <mesh position={[0, .015, 0]}>
      <cylinderGeometry args={[2.02, 2.02, .09, 80]} />
      <meshStandardMaterial color="#f1ded0" roughness={.49} metalness={.08} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .064, 0]}>
      <ringGeometry args={[1.89, 1.905, 80]} />
      <meshStandardMaterial color={gold} metalness={.7} roughness={.3} />
    </mesh>
  </group>;
}

export function GoldMaterial({ color = gold }: { color?: string }) {
  return <meshPhysicalMaterial color={color} metalness={.82} roughness={.19} clearcoat={.5} />;
}

export function RibbonBow({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  return <group position={position}>
    {[-1, 1].map(side => <mesh key={side} position={[side*.22, .08, 0]} rotation={[0, 0, side*-.4]} scale={[1, .68, .55]}>
      <torusGeometry args={[.22, .053, 12, 32]} />
      <GoldMaterial />
    </mesh>)}
    <mesh><sphereGeometry args={[.1, 20, 16]} /><GoldMaterial /></mesh>
  </group>;
}

// Deterministic positions avoid hydration differences. One instanced draw call per effect.
export function DriftParticles({ count, color, petals = false }: { count: number; color: string; petals?: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const points = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: Math.sin(i*71.73)*1.85, y: (i*.6180339)%1, z: Math.cos(i*13.7)*1.05,
    phase: i*2.399, size: .035 + ((i*17)%11)*.003,
  })), [count]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    for (let parent: THREE.Object3D | null = mesh.current; parent; parent = parent.parent) {
      if (!parent.visible) return;
    }
    const t = clock.elapsedTime;
    points.forEach((p, i) => {
      dummy.position.set(p.x + Math.sin(t*.6+p.phase)*.14, 2.1-((p.y*4+t*.13)%4), p.z);
      dummy.rotation.set(t*.4+p.phase, t*.25, p.phase+t*.35);
      dummy.scale.set(p.size, petals ? p.size*1.7 : p.size, petals ? p.size*.28 : p.size*.24);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  useEffect(() => { if (mesh.current) mesh.current.frustumCulled = false; }, []);
  return <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
    <sphereGeometry args={[1, 8, 6]} />
    <meshStandardMaterial color={color} roughness={.42} side={THREE.DoubleSide} />
  </instancedMesh>;
}
