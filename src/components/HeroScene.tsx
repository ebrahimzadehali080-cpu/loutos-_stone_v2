nano src/components/HeroScene.tsx
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float } from "@react-three/drei";

export default function HeroScene() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
          <mesh>
            <boxGeometry args={[3, 3, 0.5]} />
            <meshStandardMaterial color="#8b7355" roughness={0.2} metalness={0.8} />
          </mesh>
        </Float>

        <Environment preset="city" />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
      </Canvas>
    </div>
  );
}

