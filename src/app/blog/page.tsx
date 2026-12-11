import Link from "next/link";
import { supabase } from "../../lib/supabase";

export const metadata = {
  title: "مجله تخصصی | لوتوس استون",
  description: "مقالات تخصصی درباره متریال‌های لوکس ساختمانی، کاشی استخری و لایف‌استایل",
};

export default async function BlogPage() {
  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) return <div className="text-center py-20 text-red-500">خطا در دریافت مقالات: {error.message}</div>;

  return (
    <main className="min-h-screen bg-silver py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-semibold tracking-wider text-sm mb-2 block">مجله تخصصی</span>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal font-serif mb-4">مرجع دانش معماری و لایف‌استایل</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">جدیدترین مقالات، تحلیل‌ها و راهنمای انتخاب متریال‌های لوکس.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts?.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.id} className="group">
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
                {/* کادر عکس با پس‌زمینه جایگزین */}
                <div className="h-56 overflow-hidden relative bg-silverDark flex items-center justify-center">
                  <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 absolute inset-0" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-charcoal z-10">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-charcoal mb-3 group-hover:text-gold transition-colors leading-relaxed">{post.title}</h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-100 pt-4 mt-auto">
                    <span>{post.author}</span>
                    <span>{new Date(post.created_at).toLocaleDateString('fa-IR')}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
