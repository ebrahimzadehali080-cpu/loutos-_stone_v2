"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import ProductCard3D from "../../components/ProductCard3D";
import { supabase } from "../../lib/supabase";
import { Search, ChevronRight, ChevronLeft, SlidersHorizontal } from "lucide-react";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
      if (data) setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // فیلتر کردن محصولات بر اساس جستجو
  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  // محاسبه صفحه‌بندی
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <main className="min-h-screen bg-cream py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* هدر صفحه */}
        <div className="text-center mb-16">
          <span className="text-gold font-semibold tracking-wider text-sm mb-2 block">فروشگاه تخصصی</span>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal font-serif mb-6">محصولات لوتوس استون</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">مجموعه‌ای از بهترین سرامیک‌ها، کاشی‌های استخری و متریال‌های لوکس ساختمانی.</p>
        </div>

        {/* نوار جستجو و فیلتر */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="جستجوی محصول..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-12 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all text-charcoal"
            />
            <Search size={20} className="absolute right-4 top-3.5 text-gray-400" />
          </div>
          
          <button className="flex items-center gap-2 text-charcoal font-medium bg-gray-50 px-6 py-3 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors w-full md:w-auto justify-center">
            <SlidersHorizontal size={18} /> فیلترها
          </button>
        </div>

        {/* لیست محصولات */}
        {loading ? (
          <div className="text-center py-20 text-gray-500">در حال بارگذاری محصولات...</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentItems.map((item) => (
                <ProductCard3D key={item.id} image={item.image_url} title={item.name} subtitle="موجود">
                  <Link href={`/products/${item.id}`} className="block w-full mt-4">
                    <button className="w-full bg-charcoal text-cream py-3 rounded-xl text-sm font-bold hover:bg-gold hover:text-charcoal transition-all duration-300">
                      مشاهده و خرید
                    </button>
                  </Link>
                </ProductCard3D>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20 text-gray-500 bg-white rounded-3xl border border-gray-100">
                هیچ محصولی با این نام پیدا نشد.
              </div>
            )}

            {/* دکمه‌های صفحه‌بندی */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-16">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))} 
                  disabled={currentPage === 1}
                  className="p-3 rounded-xl bg-white border border-gray-200 text-charcoal hover:bg-gold hover:text-charcoal hover:border-gold transition-colors disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-charcoal disabled:hover:border-gray-200"
                >
                  <ChevronRight size={20} />
                </button>
                
                <span className="px-6 py-3 bg-white rounded-xl border border-gray-200 text-charcoal font-bold">
                  صفحه {currentPage} از {totalPages}
                </span>

                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} 
                  disabled={currentPage === totalPages}
                  className="p-3 rounded-xl bg-white border border-gray-200 text-charcoal hover:bg-gold hover:text-charcoal hover:border-gold transition-colors disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-charcoal disabled:hover:border-gray-200"
                >
                  <ChevronLeft size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
