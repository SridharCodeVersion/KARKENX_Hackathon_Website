import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

function Ship({ phase, scale, depth }: { phase: number; scale: number; depth: number }) {
  const ship = useMemo(() => new THREE.Vector3(0, -0.15, depth), [depth]);

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    camera.position.y = 1.8 + Math.sin(t * 0.5) * 0.04;
    camera.lookAt(0, 0.1, 0);
    ship.x = Math.sin(t * 0.35 + phase) * 1.2;
    ship.y = -0.15 + Math.sin(t * 1.2 + phase) * 0.06;
  });

  return (
    <Float speed={1 + phase * 0.08} rotationIntensity={0.3} floatIntensity={0.4}>
      <group position={[ship.x, ship.y, ship.z]} scale={scale}>
        <mesh position={[0, 0.1, 0]} castShadow>
          <boxGeometry args={[0.9, 0.2, 2.5]} />
          <meshStandardMaterial color="#2f200d" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.52, -0.2]}>
          <boxGeometry args={[0.08, 1.1, 0.08]} />
          <meshStandardMaterial color="#2a1c0b" />
        </mesh>
        <mesh position={[0, 0.62, 0.05]} rotation={[0, 0, 0.08]}>
          <planeGeometry args={[0.9, 0.7]} />
          <meshStandardMaterial color="#d0c3a5" side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}

function SeaScene() {
  return (
    <>
      <fog attach="fog" args={["#050712", 2.5, 16]} />
      <ambientLight intensity={0.1} />
      <directionalLight color="#88a9ff" intensity={0.9} position={[2, 4, 1]} />
      <pointLight color="#c7d6ff" intensity={0.8} position={[-2, 2.5, 2]} />
      <pointLight color="#d4af37" intensity={0.45} position={[0, 0.2, 0]} />
      <Stars radius={80} depth={45} count={3000} factor={3.5} fade speed={0.25} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]}>
        <planeGeometry args={[40, 40, 128, 128]} />
        <meshStandardMaterial color="#00151a" metalness={0.1} roughness={0.35} />
      </mesh>

      <Ship phase={0} scale={1} depth={0} />
      <Ship phase={1.7} scale={0.8} depth={-2} />
      <Ship phase={3.1} scale={0.62} depth={-3.6} />
    </>
  );
}

export default function StormCanvas() {
  return (
    <Canvas camera={{ position: [0, 1.8, 4.2], fov: 55 }}>
      <SeaScene />
    </Canvas>
  );
}
