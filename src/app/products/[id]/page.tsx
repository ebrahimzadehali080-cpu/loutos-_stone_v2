"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";
import ProductViewer3D from "../../../components/three/ProductViewer3D";
import { useCart } from "../../../context/CartContext";
import { ShoppingCart, ArrowRight, ShieldCheck, Truck, RefreshCcw } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;
    async function fetchProduct() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();
      
      if (error || !data) {
        setProduct(null);
      } else {
        setProduct(data);
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="min-h-screen bg-silver flex items-center justify-center text-charcoal font-bold text-xl">در حال بارگذاری محصول...</div>;
  if (!product) return <div className="min-h-screen bg-silver flex flex-col items-center justify-center text-charcoal"><h1 className="text-3xl font-bold mb-4">محصول یافت نشد</h1><Link href="/products" className="text-gold hover:underline">بازگشت به فروشگاه</Link></div>;

  return (
    <main className="min-h-screen bg-silver py-12 px-4">
      
      {/* دیتای ساختاریافته برای گوگل (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "image": product.image_url,
            "description": product.description,
            "offers": {
              "@type": "Offer",
              "priceCurrency": "IRR",
              "price": product.price,
              "availability": "https://schema.org/InStock",
            },
          }),
        }}
      />

      <div className="max-w-7xl mx-auto">
        <Link href="/products" className="text-gray-500 hover:text-gold font-medium text-sm flex items-center gap-2 mb-8 w-fit transition-colors">
          <ArrowRight size={16} /> بازگشت به لیست محصولات
        </Link>

        <div className="bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            
            {/* بخش تصویر سه‌بعدی */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2 p-8 lg:p-12 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative"
            >
              <div className="w-full max-w-lg aspect-square bg-white rounded-[2rem] shadow-xl overflow-hidden relative z-10">
                <ProductViewer3D image={product.image_url} label={product.name} />
              </div>
            </motion.div>

            {/* بخش مشخصات محصول */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center"
            >
              <span className="text-gold font-semibold tracking-wider text-sm mb-3 block flex items-center gap-2">لوتوس استون <span className="w-8 h-[1px] bg-gold inline-block"></span></span>
              <h1 className="text-4xl lg:text-5xl font-bold text-charcoal mb-6 font-serif leading-tight">{product.name}</h1>
              
              <div className="flex items-center gap-3 mb-8">
                <span className="bg-green-50 text-green-700 border border-green-200 px-4 py-1.5 rounded-full text-xs font-bold">موجود در انبار</span>
                <span className="bg-gray-50 text-gray-500 border border-gray-200 px-4 py-1.5 rounded-full text-xs font-mono" dir="ltr">ID: {product.id.slice(0, 8)}</span>
              </div>

              <p className="text-gray-600 leading-relaxed mb-10 text-lg">{product.description}</p>

              <div className="border-t border-gray-100 pt-8">
                <div className="flex items-end justify-between mb-8">
                  <span className="text-gray-500 text-lg">قیمت نهایی:</span>
                  <span className="text-4xl font-bold text-charcoal">{product.price.toLocaleString()} <span className="text-lg text-gray-500 font-normal">تومان</span></span>
                </div>
                
                <button 
                  onClick={() => addToCart({ id: product.id, name: product.name, image: product.image_url })}
                  className="w-full bg-charcoal text-cream py-5 rounded-2xl font-bold text-lg hover:bg-gold hover:text-charcoal transition-all duration-300 shadow-xl shadow-gray-200 flex items-center justify-center gap-3"
                >
                  <ShoppingCart size={24} />
                  افزودن به سبد خرید
                </button>

                {/* ویژگی‌های کوچک */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-100">
                  <div className="flex flex-col items-center text-center gap-2">
                    <ShieldCheck className="text-gold" size={24} />
                    <span className="text-xs text-gray-500">ضمانت اصالت</span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <Truck className="text-gold" size={24} />
                    <span className="text-xs text-gray-500">ارسال سریع</span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <RefreshCcw className="text-gold" size={24} />
                    <span className="text-xs text-gray-500">۷ روز ضمانت</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
