'use client';
import { Suspense, useMemo, useState } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { TextureLoader, RepeatWrapping, SRGBColorSpace } from 'three';
import * as THREE from 'three';

type TileOption = { id: string; name: string; image: string; color?: string; };
type Props = { tiles: TileOption[]; initialIndex?: number; };

const POOL_W = 3, POOL_L = 6, DEPTH = 1.5;
const SHEET_SIZE = 0.32;

function PoolSurfaces({ tile }: { tile: TileOption }) {
  const baseTexture = useLoader(TextureLoader, tile.image);
  baseTexture.colorSpace = SRGBColorSpace;
  baseTexture.anisotropy = 16;

  const floorMat = useMemo(() => {
    const tex = baseTexture.clone();
    tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.repeat.set(POOL_W / SHEET_SIZE, POOL_L / SHEET_SIZE);
    return new THREE.MeshPhysicalMaterial({ map: tex, color: tile.color || '#ffffff', roughness: 0.1, clearcoat: 1 });
  }, [baseTexture, tile.color]);

  const longWallMat = useMemo(() => {
    const tex = baseTexture.clone();
    tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.repeat.set(POOL_L / SHEET_SIZE, DEPTH / SHEET_SIZE);
    return new THREE.MeshPhysicalMaterial({ map: tex, color: tile.color || '#ffffff', roughness: 0.1, clearcoat: 1 });
  }, [baseTexture, tile.color]);

  const shortWallMat = useMemo(() => {
    const tex = baseTexture.clone();
    tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.repeat.set(POOL_W / SHEET_SIZE, DEPTH / SHEET_SIZE);
    return new THREE.MeshPhysicalMaterial({ map: tex, color: tile.color || '#ffffff', roughness: 0.1, clearcoat: 1 });
  }, [baseTexture, tile.color]);

  const waterMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#4db8ff', transparent: true, opacity: 0.3, roughness: 0.05,
    transmission: 0.9, ior: 1.33, thickness: 0.8,
  }), []);

  const edgeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d1d5db', roughness: 0.8 }), []);

  return (
    <group key={tile.id}>
      <mesh position={[0, -DEPTH, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[POOL_W, POOL_L]} />
        <primitive object={floorMat} attach="material" />
      </mesh>
      <mesh position={[0, -DEPTH / 2, POOL_L / 2]} receiveShadow>
        <planeGeometry args={[POOL_W, DEPTH]} />
        <primitive object={shortWallMat} attach="material" />
      </mesh>
      <mesh position={[0, -DEPTH / 2, -POOL_L / 2]} rotation={[Math.PI, 0, 0]} receiveShadow>
        <planeGeometry args={[POOL_W, DEPTH]} />
        <primitive object={shortWallMat} attach="material" />
      </mesh>
      <mesh position={[POOL_W / 2, -DEPTH / 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[POOL_L, DEPTH]} />
        <primitive object={longWallMat} attach="material" />
      </mesh>
      <mesh position={[-POOL_W / 2, -DEPTH / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[POOL_L, DEPTH]} />
        <primitive object={longWallMat} attach="material" />
      </mesh>
      {[[0, POOL_L / 2, [POOL_W + 1, 1], 0], [0, -POOL_L / 2, [POOL_W + 1, 1], 0], [POOL_W / 2, 0, [1, POOL_L], 0], [-POOL_W / 2, 0, [1, POOL_L], 0]].map(([x, z, size], i) => (
        <mesh key={i} position={[x as number, 0.02, z as number]} receiveShadow>
          <boxGeometry args={[(size as number[])[0], 0.08, (size as number[])[1]]} />
          <primitive object={edgeMat} attach="material" />
        </mesh>
      ))}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[POOL_W - 0.05, POOL_L - 0.05]} />
        <primitive object={waterMat} attach="material" />
      </mesh>
    </group>
  );
}

export default function PoolVisualizer({ tiles, initialIndex = 0 }: Props) {
  const [index, setIndex] = useState(initialIndex);
  const current = tiles[index] ?? tiles[0];

  return (
    <div className="space-y-4">
      <div className="h-[400px] overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-b from-sky-100 to-blue-50 relative">
        <Canvas shadows camera={{ position: [5, 4, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 15, 10]} intensity={2.5} castShadow />
          <Suspense fallback={null}>
            {current && <PoolSurfaces tile={current} />}
            <Environment preset="city" />
          </Suspense>
          <OrbitControls enablePan={false} minPolarAngle={0.4} maxPolarAngle={1.35} minDistance={5} maxDistance={15} />
        </Canvas>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 justify-center">
        {tiles.map((t, i) => (
          <button key={t.id} onClick={() => setIndex(i)} className={`shrink-0 rounded-xl border-2 p-1 transition-all ${i === index ? 'border-amber-600 bg-amber-50 scale-105 shadow-md' : 'border-transparent hover:border-gray-300 opacity-70'}`}>
            <img src={t.image} alt={t.name} className="h-16 w-16 rounded-lg object-cover" />
            <span className="mt-1 block w-16 truncate text-center text-[11px] font-medium text-gray-700">{t.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
