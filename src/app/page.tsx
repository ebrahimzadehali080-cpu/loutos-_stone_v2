




"use client";
import dynamic from "next/dynamic";
import ProductCard3D from "../components/ProductCard3D";
import { poolCeramics } from "../data/products";

const ProductViewer3D = dynamic(() => import('../components/three/ProductViewer3D'), { ssr: false });
const PoolVisualizer = dynamic(() => import('../components/three/PoolVisualizer'), { ssr: false });

export default function Home() {
  return (
    <main className="p-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center my-8">لوتوس استون</h1>
      
      <div className="mb-12">
        <h2 className="text-xl font-bold mb-4">محصول سه‌بعدی</h2>
        <div className="h-[300px] border rounded-xl overflow-hidden">
          <ProductViewer3D image={poolCeramics[0].image} label="سرامیک لوکس" />
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-bold mb-4">شبیه‌ساز استخر</h2>
        <div className="border rounded-xl overflow-hidden">
          <PoolVisualizer tiles={poolCeramics} />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">گالری محصولات</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {poolCeramics.map((item) => (
            <ProductCard3D key={item.id} image={item.image} title={item.name} subtitle="موجود" href="#" />
          ))}
        </div>
      </div>
    </main>
  );
}

// rebuild
