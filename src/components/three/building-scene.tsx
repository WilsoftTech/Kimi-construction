"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Building({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        mouse.current.x * 0.1,
        0.05
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.current.y * 0.05,
        0.05
      );
    }
  });

  const buildingParts = useMemo(() => {
    const parts: { position: [number, number, number]; scale: [number, number, number]; color: string; metalness: number; roughness: number }[] = [];
    parts.push({ position: [0, 2, 0], scale: [2, 4, 1.5], color: "#1E293B", metalness: 0.3, roughness: 0.7 });
    for (let i = 0; i < 8; i++) {
      parts.push({ position: [0, 0.5 + i * 0.5, 0.76], scale: [1.6, 0.3, 0.02], color: "#60A5FA", metalness: 0.9, roughness: 0.1 });
      parts.push({ position: [0, 0.5 + i * 0.5, -0.76], scale: [1.6, 0.3, 0.02], color: "#60A5FA", metalness: 0.9, roughness: 0.1 });
      parts.push({ position: [-1.01, 0.5 + i * 0.5, 0], scale: [0.02, 0.3, 1.2], color: "#60A5FA", metalness: 0.9, roughness: 0.1 });
      parts.push({ position: [1.01, 0.5 + i * 0.5, 0], scale: [0.02, 0.3, 1.2], color: "#60A5FA", metalness: 0.9, roughness: 0.1 });
    }
    parts.push({ position: [0, 4.2, 0], scale: [1.8, 0.2, 1.3], color: "#0F172A", metalness: 0.5, roughness: 0.5 });
    parts.push({ position: [0, 4.6, 0], scale: [1.2, 0.15, 0.8], color: "#F59E0B", metalness: 0.7, roughness: 0.3 });
    parts.push({ position: [0, 5.0, 0], scale: [0.6, 0.1, 0.4], color: "#FBBF24", metalness: 0.8, roughness: 0.2 });
    parts.push({ position: [0, -0.1, 0], scale: [2.4, 0.2, 1.9], color: "#1E293B", metalness: 0.3, roughness: 0.7 });
    parts.push({ position: [-1.8, 1.5, 0], scale: [0.8, 3, 1.2], color: "#1E293B", metalness: 0.3, roughness: 0.7 });
    parts.push({ position: [1.8, 1.5, 0], scale: [0.8, 3, 1.2], color: "#1E293B", metalness: 0.3, roughness: 0.7 });
    for (let i = 0; i < 5; i++) {
      parts.push({ position: [-1.8, 0.3 + i * 0.6, 0.61], scale: [0.6, 0.3, 0.02], color: "#60A5FA", metalness: 0.9, roughness: 0.1 });
      parts.push({ position: [1.8, 0.3 + i * 0.6, 0.61], scale: [0.6, 0.3, 0.02], color: "#60A5FA", metalness: 0.9, roughness: 0.1 });
    }
    return parts;
  }, []);

  return (
    <group ref={group}>
      {buildingParts.map((part, i) => (
        <mesh key={i} position={part.position}>
          <boxGeometry args={part.scale} />
          <meshStandardMaterial
            color={part.color}
            metalness={part.metalness}
            roughness={part.roughness}
            transparent={part.color === "#60A5FA"}
            opacity={part.color === "#60A5FA" ? 0.4 : 1}
          />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial color="#F59E0B" transparent opacity={0.05} />
      </mesh>
    </group>
  );
}

function Particles() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = 12345;
    let s = seed;
    const rand = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 20;
      pos[i * 3 + 1] = (rand() - 0.5) * 10;
      pos[i * 3 + 2] = (rand() - 0.5) * 20;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#F59E0B" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export function BuildingScene() {
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e: { clientX: number; clientY: number }) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
  };

  return (
    <div className="w-full h-full" onMouseMove={handleMouseMove} style={{ touchAction: "none" }}>
      <Canvas camera={{ position: [5, 3, 8], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 5]} intensity={1} />
        <directionalLight position={[-5, 5, -5]} intensity={0.3} color="#F59E0B" />
        <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} color="#F59E0B" />
        <Float speed={1} rotationIntensity={0.1} floatIntensity={0.5}>
          <Building mouse={mouse} />
        </Float>
        <Particles />
        <ContactShadows position={[0, -0.3, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.5} minPolarAngle={Math.PI / 4} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}