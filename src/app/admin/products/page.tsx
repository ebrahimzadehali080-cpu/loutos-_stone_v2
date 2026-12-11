"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import Link from "next/link";
import { Plus, Trash2, Upload } from "lucide-react";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    if (data) setProducts(data);
    setLoading(false);
  };

  const deleteProduct = async (id: string) => {
    if (confirm("آیا از حذف این محصول مطمئن هستید؟")) {
      await supabase.from("products").delete().eq("id", id);
      fetchProducts();
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 font-serif">مدیریت محصولات</h1>
          <p className="text-gray-500 text-sm mt-1">لیست تمام محصولات ثبت شده در فروشگاه</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/products/bulk" className="bg-gray-900 text-white px-4 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-lg text-sm">
            <Upload size={18} /> آپلود گروهی (اکسل)
          </Link>
          <Link href="/admin/products/new" className="bg-amber-600 text-white px-4 py-3 rounded-xl font-bold hover:bg-amber-700 transition-colors flex items-center justify-center gap-2 shadow-lg text-sm">
            <Plus size={18} /> افزودن محصول
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-gray-500">در حال بارگذاری...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right min-w-[600px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-sm font-bold text-gray-600">عکس</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-600">نام محصول</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-600">قیمت</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-600">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <img src={product.image_url} alt={product.name} className="w-12 h-12 rounded-lg object-cover border border-gray-200" />
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-800">{product.name}</td>
                    <td className="px-6 py-4 text-gray-600">{product.price.toLocaleString()} تومان</td>
                    <td className="px-6 py-4">
                      <button onClick={() => deleteProduct(product.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="حذف">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {products.length === 0 && (
              <div className="text-center py-12 text-gray-500">هیچ محصولی یافت نشد.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
