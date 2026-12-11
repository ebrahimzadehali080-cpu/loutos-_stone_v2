"use client";
import { useState } from "react";
import Papa from "papaparse";
import { supabase } from "../../../../lib/supabase";
import { Upload, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function BulkUploadPage() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [successCount, setSuccessCount] = useState(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setProgress(0);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const rows = results.data as any[];
        
        const productsToInsert = rows.map((row) => ({
          name: row["نام محصول"] || row["name"] || "",
          slug: (row["نام محصول"] || row["name"] || "").replace(/\s+/g, '-').toLowerCase() + '-' + Math.floor(Math.random() * 10000),
          price: Number(row["قیمت"] || row["price"] || 0),
          description: row["توضیحات"] || row["description"] || "",
          image_url: row["لینک عکس"] || row["image_url"] || "",
        })).filter(p => p.name && p.price);

        const batchSize = 100;
        const totalBatches = Math.ceil(productsToInsert.length / batchSize);
        let uploaded = 0;

        for (let i = 0; i < totalBatches; i++) {
          const batch = productsToInsert.slice(i * batchSize, (i + 1) * batchSize);
          const { error } = await supabase.from("products").insert(batch);
          
          if (error) {
            alert("خطا در آپلود دسته " + (i + 1) + ": " + error.message);
            break;
          }
          uploaded += batch.length;
          setSuccessCount(uploaded);
          setProgress(Math.round(((i + 1) / totalBatches) * 100));
        }

        setLoading(false);
      },
      error: (error) => {
        alert("خطا در خواندن فایل: " + error.message);
        setLoading(false);
      }
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/admin/products" className="text-gray-500 hover:text-amber-600 font-medium text-sm flex items-center gap-2 mb-8">
        <ArrowRight size={16} /> بازگشت به لیست محصولات
      </Link>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800 mb-2 font-serif">آپلود گروهی محصولات</h1>
        <p className="text-gray-500 text-sm mb-8">فایل اکسل (CSV) خود را آپلود کنید تا محصولات به صورت خودکار به سایت اضافه شوند.</p>

        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:bg-gray-50 transition-colors relative">
          <input type="file" accept=".csv" onChange={handleFileUpload} disabled={loading} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
          <Upload size={48} className="mx-auto text-amber-500 mb-4" />
          <h3 className="text-lg font-bold text-gray-700 mb-2">برای انتخاب فایل کلیک کنید</h3>
          <p className="text-gray-500 text-sm">فرمت فایل باید CSV باشد</p>
        </div>

        {loading && (
          <div className="mt-8">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">در حال آپلود...</span>
              <span className="text-amber-600 font-bold">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-amber-500 h-3 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-center text-gray-500 text-sm mt-2">{successCount} محصول آپلود شد</p>
          </div>
        )}

        {!loading && progress === 100 && (
          <div className="mt-8 bg-green-50 text-green-700 p-4 rounded-xl flex items-center justify-center gap-2 font-bold">
            <CheckCircle size={20} /> آپلود تمام شد! {successCount} محصول اضافه شد.
          </div>
        )}
      </div>
    </div>
  );
}
