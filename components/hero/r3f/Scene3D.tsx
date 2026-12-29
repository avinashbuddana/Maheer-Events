"use client";

import { Component, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { themeOrder, type HeroTheme } from "../themes";
import SceneFallback from "../SceneFallback";
import WeddingScene from "./WeddingScene";
import BirthdayScene from "./BirthdayScene";
import CorporateScene from "./CorporateScene";
import { Stage } from "./ScenePrimitives";

type Interaction = {
  down: boolean; x: number; y: number; lastX: number; lastTime: number;
  rotation: number; velocity: number;
};

class WebGLBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function ThemeGroup({ name, theme, mobile }: { name: HeroTheme; theme: HeroTheme; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const weight = useRef(name === theme ? 1 : 0);
  const appliedWeight = useRef(-1);
  const originals = useRef(new WeakMap<THREE.Material, number>());
  useFrame((_, delta) => {
    if (!group.current) return;
    // Exponential easing reaches 99% in roughly 0.8 seconds.
    const target = name === theme ? 1 : 0;
    weight.current = THREE.MathUtils.damp(weight.current, target, 6, Math.min(delta,.05));
    if (Math.abs(weight.current - target) < .001) weight.current = target;
    const w = weight.current;
    group.current.visible = w > .005;
    group.current.scale.setScalar(.94 + .06*w);
    if (appliedWeight.current === w) return;
    appliedWeight.current = w;
    group.current.traverse(object => {
      if (!(object instanceof THREE.Mesh) && !(object instanceof THREE.LineSegments)) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material: THREE.Material) => {
        if (!originals.current.has(material)) originals.current.set(material, material.opacity);
        const original = originals.current.get(material)!;
        material.transparent = true;
        material.opacity = original*w;
        material.depthWrite = w > .96 && original > .9;
      });
    });
  });
  return <group ref={group}>
    {name === "wedding" ? <WeddingScene mobile={mobile} /> :
      name === "birthday" ? <BirthdayScene mobile={mobile} /> : <CorporateScene />}
  </group>;
}

function Studio({ theme, mobile, interaction }: {
  theme: HeroTheme; mobile: boolean; interaction: RefObject<Interaction>;
}) {
  const cluster = useRef<THREE.Group>(null);
  const spring = useRef({ value: 0, speed: 0 });
  const { invalidate } = useThree();
  useEffect(() => { invalidate(); }, [theme, invalidate]);
  useFrame((_, delta) => {
    if (!cluster.current) return;
    const dt = Math.min(delta, .04);
    const s = spring.current;
    s.speed += ((1-s.value)*100 - s.speed*15)*dt;
    s.value += s.speed*dt;
    cluster.current.scale.setScalar(Math.max(.001,s.value));
    const input = interaction.current;
    if (!input) return;
    input.rotation += (input.down ? 0 : input.velocity)*dt;
    if (!input.down) input.velocity *= Math.exp(-4*dt);
    // Keep the accumulated drag angle bounded numerically.
    input.rotation %= Math.PI*2;
    cluster.current.rotation.y = THREE.MathUtils.damp(cluster.current.rotation.y,
      input.rotation + Math.sin(performance.now()*.00036)*.12 + input.x*.16, 5, dt);
    cluster.current.rotation.x = THREE.MathUtils.damp(cluster.current.rotation.x, .05-input.y*.11, 5, dt);
  });
  return <>
    <ambientLight intensity={1.15} />
    <directionalLight position={[3,5,4]} intensity={2.5} color="#fff0dd" />
    <directionalLight position={[-3,2,-2]} intensity={2.2} color="#f7b9ad" />
    <pointLight position={[0,2,1]} intensity={9} color="#fff3dc" />
    {/* Local studio lightforms avoid a remote HDR download. */}
    <Environment resolution={128} frames={1}>
      <Lightformer intensity={2} position={[0,4,1]} scale={[5,3,1]} />
      <Lightformer intensity={2} position={[-4,1,0]} scale={[2,4,1]} color="#ffd6b8" />
      <Lightformer intensity={1.5} position={[3,2,-2]} scale={[2,3,1]} color="#f7d9d2" />
    </Environment>
    <group ref={cluster}>
      <Stage />
      {themeOrder.map(name => <ThemeGroup key={name} name={name} theme={theme} mobile={mobile} />)}
    </group>
  </>;
}

export default function Scene3D({ theme, label, hint, active, mobile }: {
  theme: HeroTheme; label: string; hint: string; active: boolean; mobile: boolean;
}) {
  const interaction = useRef<Interaction>({ down: false, x: 0, y: 0, lastX: 0, lastTime: 0, rotation: 0, velocity: 0 });
  const [contextLost, setContextLost] = useState(false);
  const fallback = <SceneFallback theme={theme} />;
  if (contextLost) return <div role="img" aria-label={label} className="hero-canvas-interaction">{fallback}</div>;
  return <div className="hero-canvas-interaction" role="group" tabIndex={0}
    aria-label={`${label}. ${hint}. Use left and right arrow keys to rotate.`}
    onKeyDown={event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      interaction.current.rotation += event.key === "ArrowRight" ? .35 : -.35;
    }}
    onPointerDown={event => {
      if (event.button !== 0) return;
      const p = interaction.current;
      p.down = true; p.lastX = event.clientX; p.lastTime = performance.now(); p.velocity = 0;
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerMove={event => {
      const p = interaction.current;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.pointerType === "mouse") {
        p.x = ((event.clientX-rect.left)/rect.width-.5)*2;
        p.y = ((event.clientY-rect.top)/rect.height-.5)*2;
      }
      if (p.down) {
        const now = performance.now(), dx = event.clientX-p.lastX;
        p.rotation += dx*.009;
        p.velocity = THREE.MathUtils.clamp(dx*.009/Math.max(.016,(now-p.lastTime)/1000),-4,4);
        p.lastX = event.clientX; p.lastTime = now;
      }
    }}
    onPointerLeave={() => { interaction.current.x = 0; interaction.current.y = 0; }}
    onPointerUp={() => { interaction.current.down = false; }}
    onPointerCancel={() => { interaction.current.down = false; interaction.current.velocity = 0; }}>
    <WebGLBoundary fallback={fallback}>
      <Canvas aria-label={label} dpr={[1,1.5]} camera={{ position: [3.15,2.05,6.3], fov: 38 }}
        frameloop={active ? "always" : "demand"} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ touchAction: "pan-y" }} fallback={fallback}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000,0);
          gl.domElement.addEventListener("webglcontextlost", event => {
            event.preventDefault();
            setContextLost(true);
          }, { once: true });
        }}>
        <Studio theme={theme} mobile={mobile} interaction={interaction} />
      </Canvas>
    </WebGLBoundary>
  </div>;
}
