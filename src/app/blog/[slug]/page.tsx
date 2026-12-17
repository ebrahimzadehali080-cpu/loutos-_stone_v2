import Link from "next/link";
import { supabase } from "../../../lib/supabase";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, User } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { data: post } = await supabase.from("posts").select("title, excerpt").eq("slug", slug).single();
  if (!post) return { title: "مقاله یافت نشد" };
  return { title: `${post.title} | مجله لوتوس استون`, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const { data: post, error } = await supabase.from("posts").select("*").eq("slug", slug).single();
  if (error || !post) notFound();

  return (
    <main className="min-h-screen bg-[#faf9f6] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/blog" className="text-gray-500 hover:text-amber-600 font-medium text-sm flex items-center gap-2 mb-8 w-fit">
          <ArrowRight size={16} /> بازگشت به مجله
        </Link>
        <article className="bg-white rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          <div className="relative h-[300px] md:h-[450px]">
            <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 right-0 p-8 md:p-12 w-full">
              <span className="bg-amber-600 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-4 inline-block">{post.category}</span>
              <h1 className="text-3xl md:text-5xl font-bold text-white font-serif leading-tight">{post.title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-6 px-8 md:px-12 py-6 border-b border-gray-100 text-sm text-gray-500">
            <div className="flex items-center gap-2"><User size={16} className="text-amber-500"/> {post.author}</div>
            <div className="flex items-center gap-2"><Calendar size={16} className="text-amber-500"/> {new Date(post.created_at).toLocaleDateString('fa-IR')}</div>
          </div>
          <div className="p-8 md:p-12">
            <div className="prose prose-lg prose-amber max-w-none text-gray-700 leading-loose text-justify">
              {post.content.split('\n').map((paragraph: string, index: number) => (
                <p key={index} className="mb-6">{paragraph}</p>
              ))}
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
