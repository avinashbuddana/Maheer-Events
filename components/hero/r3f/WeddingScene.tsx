import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { DriftParticles, GoldMaterial, roseGold } from "./ScenePrimitives";

function Fabric() {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(.55, 2.5, 16, 32);
    const pos = geo.attributes.position;
    for (let i=0; i<pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, .075*Math.cos(x*32) + .12*Math.sin(y*2.5));
      pos.setX(i, x + .1*Math.sin(y*2));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry}>
    <meshStandardMaterial color="#f3c1bb" roughness={.86} side={THREE.DoubleSide} />
  </mesh>;
}

export default function WeddingScene({ mobile }: { mobile: boolean }) {
  return <group>
    {/* Replace the arch and rings with a useGLTF('/models/wedding.glb') scene when ready. */}
    <group position={[0, -.15, -.38]}>
      <mesh position={[0, .66, 0]}>
        <torusGeometry args={[1.05, .055, 16, 80, Math.PI]} />
        <GoldMaterial color={roseGold} />
      </mesh>
      {[-1,1].map(side => <group key={side} position={[side*1.05, -.35, 0]}>
        <mesh><cylinderGeometry args={[.055,.055,2.04,16]} /><GoldMaterial color={roseGold} /></mesh>
        <group position={[-side*.18, .03, .06]} rotation={[0, side*.25, side*.05]}><Fabric /></group>
      </group>)}
      <mesh position={[0,.12,-.035]}>
        <planeGeometry args={[2.06,2.18]} />
        <meshPhysicalMaterial color="#f8d8ca" transmission={.72} thickness={.09} roughness={.16} transparent opacity={.4} side={THREE.DoubleSide} />
      </mesh>
    </group>
    {[-1,1].map(side => <mesh key={side} position={[side*.35,-.66,.53]} rotation={[.8,side*.4,side*.5]}>
      <torusGeometry args={[.46,.095,20,64]} /><GoldMaterial color={roseGold} />
    </mesh>)}
    {Array.from({length: 15}, (_,i) => {
      const angle = i/14*Math.PI*1.12 + .1;
      const size = .085 + (i%4)*.028;
      return <mesh key={i} position={[Math.cos(angle)*1.45, -1.34+size*.55, .45+Math.sin(angle)*.78]}>
        <sphereGeometry args={[size,24,16]} />
        <meshPhysicalMaterial color="#fff0dc" metalness={.16} roughness={.19} clearcoat={1} clearcoatRoughness={.12} />
      </mesh>;
    })}
    <DriftParticles count={mobile ? 12 : 32} color="#ef9e9f" petals />
  </group>;
}
