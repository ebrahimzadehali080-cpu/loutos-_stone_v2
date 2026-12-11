"use client";
import Link from "next/link";
import { LayoutDashboard, Package, Wrench, FileText, ArrowRight, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter, usePathname } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (pathname === "/admin/login") {
      setLoading(false);
      return;
    }
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/admin/login");
      } else {
        setIsAuthenticated(true);
      }
      setLoading(false);
    };
    checkAuth();
  }, [router, pathname]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-100">در حال بارگذاری...</div>;
  if (pathname === "/admin/login") return <>{children}</>;
  if (!isAuthenticated) return null;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100" dir="rtl">
      {/* منوی کناری/بالایی */}
      <aside className="w-full md:w-64 bg-gray-900 text-white flex flex-col shadow-xl">
        <div className="p-4 md:p-6 border-b border-gray-800 flex items-center justify-between md:block">
          <div>
            <Link href="/" className="flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors text-xs md:text-sm mb-2">
              <ArrowRight size={14} /> بازگشت به سایت
            </Link>
            <h2 className="text-xl md:text-2xl font-bold font-serif">پنل مدیریت</h2>
          </div>
          <button onClick={handleLogout} className="md:hidden p-2 text-red-400 hover:bg-gray-800 rounded-lg">
            <LogOut size={20} />
          </button>
        </div>
        
        <nav className="flex-1 p-2 md:p-4 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          <Link href="/admin" className="flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 rounded-xl hover:bg-gray-800 transition-colors whitespace-nowrap text-sm md:text-base">
            <LayoutDashboard size={18} className="text-amber-500" /> داشبورد
          </Link>
          <Link href="/admin/products" className="flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 rounded-xl hover:bg-gray-800 transition-colors whitespace-nowrap text-sm md:text-base">
            <Package size={18} className="text-amber-500" /> محصولات
          </Link>
          <Link href="/admin/services" className="flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 rounded-xl hover:bg-gray-800 transition-colors whitespace-nowrap text-sm md:text-base">
            <Wrench size={18} className="text-amber-500" /> خدمات
          </Link>
          <Link href="/admin/posts" className="flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 rounded-xl hover:bg-gray-800 transition-colors whitespace-nowrap text-sm md:text-base">
            <FileText size={18} className="text-amber-500" /> مقالات
          </Link>
        </nav>

        <div className="hidden md:block p-4 border-t border-gray-800">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 text-red-400 transition-colors w-full">
            <LogOut size={20} /> خروج از حساب
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}
