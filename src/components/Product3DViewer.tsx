


'use client';
import { useEffect } from 'react';

export default function Product3DViewer({ modelUrl, imageUrl, alt }: { modelUrl?: string; imageUrl: string; alt: string }) {
  useEffect(() => {
    // @ts-ignore
    import('@google/model-viewer');
  }, []);

  const finalModelUrl = modelUrl || "https://modelviewer.dev/shared-assets/models/Astronaut.glb";

  return (
    <div className="w-full h-[400px] bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 relative">
      {/* @ts-ignore */}
      <model-viewer
        src={finalModelUrl}
        alt={alt}
        auto-rotate={true}
        camera-controls={true}
        shadow-intensity="1"
        environment-image="neutral"
        style={{ width: '100%', height: '100%', backgroundColor: '#f3f4f6' }}
      ></model-viewer>
      <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full pointer-events-none">
        برای چرخاندن و زوم بکشید
      </div>
    </div>
  );
}
