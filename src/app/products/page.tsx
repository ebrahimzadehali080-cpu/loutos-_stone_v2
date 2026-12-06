import { poolCeramics } from "../../data/products";
import ProductCard3D from "../../components/ProductCard3D";

export default function ProductsPage() {
  return (
    <main className="p-4 max-w-4xl mx-auto min-h-screen">
      <div className="text-center my-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 font-serif">محصولات لوتوس استون</h1>
        <p className="text-gray-600">مجموعه‌ای از بهترین سرامیک‌ها و کاشی‌های استخری</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {poolCeramics.map((item) => (
          <ProductCard3D key={item.id} image={item.image} title={item.name}>
            <button className="w-full mt-3 bg-amber-600 text-white py-2 rounded-lg text-sm hover:bg-amber-700 transition-colors">
              مشاهده و خرید
            </button>
          </ProductCard3D>
        ))}
      </div>
    </main>
  );
}

