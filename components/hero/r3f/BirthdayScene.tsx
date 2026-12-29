import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { DriftParticles, GoldMaterial, RibbonBow } from "./ScenePrimitives";

function CakeTopper() {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => { if (ref.current) ref.current.position.y = -.14 + Math.sin(clock.elapsedTime*2)*.045; });
  return <group ref={ref} position={[.6,-.14,.34]}>
    <mesh><cylinderGeometry args={[.022,.022,.34,12]} /><GoldMaterial /></mesh>
    <mesh position={[0,.22,0]}><octahedronGeometry args={[.15,0]} /><GoldMaterial /></mesh>
  </group>;
}

export default function BirthdayScene({ mobile }: { mobile: boolean }) {
  const balloons: [number,number,number,string][] = [
    [-.95,.53,-.28,"#f29ba7"],[-.35,1.05,-.5,"#eab850"],[.38,.81,-.45,"#9caf88"],[.96,.42,-.24,"#d985a7"],
  ];
  return <group>
    {/* Swap the gift and balloon group for a birthday .glb via useGLTF when available. */}
    {balloons.map(([x,y,z,color],i) => <group key={color} position={[x,y,z]} rotation={[0,0,(i-1.5)*-.11]}>
      <mesh scale={[.38,.49,.38]}>
        <sphereGeometry args={[1,32,24]} />
        <meshPhysicalMaterial color={color} roughness={.22} clearcoat={.85} clearcoatRoughness={.18} />
      </mesh>
      <mesh position={[0,-.49,0]} rotation={[Math.PI,0,0]}><coneGeometry args={[.075,.12,12]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[0,-.96,0]}><cylinderGeometry args={[.008,.008,.88,8]} /><meshStandardMaterial color="#c7a78c" /></mesh>
    </group>)}
    <group position={[-.56,-1.03,.44]} rotation={[0,.22,0]}>
      <mesh><boxGeometry args={[.88,.65,.76]} /><meshStandardMaterial color="#d58995" roughness={.65} /></mesh>
      <mesh position={[0,.02,0]}><boxGeometry args={[.15,.68,.78]} /><GoldMaterial /></mesh>
      <mesh position={[0,.02,0]}><boxGeometry args={[.9,.68,.13]} /><GoldMaterial /></mesh>
      <group position={[0,.4,0]}><RibbonBow /></group>
    </group>
    <group position={[.61,-1.17,.28]}>
      <mesh><cylinderGeometry args={[.46,.46,.49,40]} /><meshStandardMaterial color="#f3c2bd" roughness={.7} /></mesh>
      <mesh position={[0,.25,0]}><cylinderGeometry args={[.47,.47,.09,40]} /><meshStandardMaterial color="#fff0dc" roughness={.62} /></mesh>
    </group>
    <CakeTopper />
    <DriftParticles count={mobile ? 18 : 45} color="#d7a73d" />
  </group>;
}
