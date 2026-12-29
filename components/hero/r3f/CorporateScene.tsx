import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { GoldMaterial } from "./ScenePrimitives";

export default function CorporateScene() {
  const cube = useRef<Group>(null);
  useFrame(({ clock }) => { if (cube.current) cube.current.rotation.y = clock.elapsedTime*.22; });
  return <group>
    {/* Replace the central cube with a branded .glb using useGLTF when ready. */}
    <group position={[0,-.67,0]}>
      <mesh><cylinderGeometry args={[1.02,1.12,.38,64]} /><meshStandardMaterial color="#59634e" metalness={.4} roughness={.3} /></mesh>
      <mesh position={[0,.2,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[.91,.96,64]} /><GoldMaterial /></mesh>
    </group>
    <group ref={cube} position={[0,.22,0]}>
      <mesh rotation={[.12,0,.06]}>
        <boxGeometry args={[1.18,1.18,1.18]} />
        <meshPhysicalMaterial color="#b8d0bd" transmission={.84} thickness={.38} roughness={.13} metalness={.05} transparent />
      </mesh>
      <mesh rotation={[.12,0,.06]}>
        <boxGeometry args={[1.19,1.19,1.19]} />
        <meshBasicMaterial color="#d4ae71" wireframe transparent opacity={.35} />
      </mesh>
    </group>
    {[-1,1].map((side,i) => <mesh key={side} position={[side*1.38,-.63,.15]} rotation={[.25,.4,.3]}>
      {i ? <octahedronGeometry args={[.31,0]} /> : <icosahedronGeometry args={[.3,0]} />}
      <meshStandardMaterial color={i ? "#bd9870" : "#9caf88"} metalness={.5} roughness={.25} />
    </mesh>)}
    <mesh position={[0,1.5,0]} rotation={[Math.PI,0,0]}>
      <coneGeometry args={[.7,1.8,48,1,true]} />
      <meshBasicMaterial color="#fff1c9" transparent opacity={.09} depthWrite={false} side={2} />
    </mesh>
    <gridHelper args={[3.6,12,"#bc9e75","#bc9e75"]} position={[0,-1.445,0]} />
  </group>;
}
