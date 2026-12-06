'use client';
import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { TextureLoader, Group, SRGBColorSpace, ClampToEdgeWrapping } from 'three';

type Props = { image: string; label?: string; };

function TileMesh({ image }: { image: string }) {
  const group = useRef<Group>(null);
  const texture = useLoader(TextureLoader, image);
  
  // تنظیمات دقیق برای جلوگیری از کشیدگی و بریدگی
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 16;
  texture.wrapS = ClampToEdgeWrapping; 
  texture.wrapT = ClampToEdgeWrapping;
  texture.repeat.set(1, 1);
  texture.center.set(0.5, 0.5);

  useFrame((state, delta) => {
    if (!group.current) return;
    const time = state.clock.getElapsedTime();
    const currentCycleTime = time % 4;
    // چرخش ملایم
    if (currentCycleTime < 2) {
      group.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow>
        {/* ابعاد دقیق: 0.32 در 0.32 متر با ضخامت 4 میلی‌متر */}
        <boxGeometry args={[0.32, 0.32, 0.004]} />
        <meshPhysicalMaterial 
          map={texture} 
          roughness={0.05} 
          metalness={0.1} 
          clearcoat={1} 
          clearcoatRoughness={0.1} 
        />
      </mesh>
    </group>
  );
}

export default function ProductViewer3D({ image }: Props) {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-br from-gray-50 to-gray-200">
      {/* دوربین عقب‌تر آمده و زاویه دید بازتر شده تا کل ورق کامل در کادر جا شود */}
      <Canvas shadows camera={{ position: [0, 0, 1.5], fov: 30 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 3, 2]} intensity={1.5} castShadow />
        <Suspense fallback={null}>
          <TileMesh image={image} />
          <Environment preset="studio" />
          <ContactShadows position={[0, -0.25, 0]} opacity={0.5} scale={2} blur={2} far={1} />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />
      </Canvas>
      <p className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-black/60 px-4 py-2 text-xs text-white backdrop-blur-sm">
        ورق کامل ۳۲×۳۲ سانتی‌متر (۱۲×۱۲ کاشی)
      </p>
    </div>
  );
}
