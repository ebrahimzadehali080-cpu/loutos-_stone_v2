"use client";
import { useState } from "react";
import { supabase } from "../../../../lib/supabase";
import { useRouter } from "next/navigation";
import { ArrowRight, Save } from "lucide-react";
import Link from "next/link";

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image_url: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // گرفتن اولین دسته‌بندی موجود برای اینکه خطا نده
    const { data: category } = await supabase.from("categories").select("id").limit(1).single();
    const categoryId = category ? category.id : null;

    const { error } = await supabase.from("products").insert([{
      name: formData.name,
      slug: formData.name.replace(/\s+/g, '-').toLowerCase() + '-' + Date.now(),
      description: formData.description,
      price: Number(formData.price),
      image_url: formData.image_url,
      category_id: categoryId
    }]);

    setLoading(false);

    if (error) {
      alert("خطا در ثبت محصول: " + error.message);
    } else {
      alert("محصول با موفقیت اضافه شد!");
      router.push("/admin/products");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/admin/products" className="text-gray-500 hover:text-amber-600 font-medium text-sm flex items-center gap-2 mb-8">
        <ArrowRight size={16} /> بازگشت به لیست محصولات
      </Link>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800 mb-8 font-serif">افزودن محصول جدید</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">نام محصول</label>
            <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50" 
              onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">قیمت (تومان)</label>
            <input required type="number" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50" 
              onChange={(e) => setFormData({...formData, price: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">لینک عکس (URL)</label>
            <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50" 
              placeholder="https://..." onChange={(e) => setFormData({...formData, image_url: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">توضیحات</label>
            <textarea required rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50" 
              onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-amber-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
            <Save size={20} /> {loading ? "در حال ذخیره..." : "ذخیره محصول"}
          </button>
        </form>
      </div>
    </div>
  );
}
