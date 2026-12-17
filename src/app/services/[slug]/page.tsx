import { supabase } from "../../../lib/supabase";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { data: service } = await supabase.from("services").select("title, short_desc").eq("slug", slug).single();
  if (!service) return { title: "خدمت یافت نشد" };
  return { title: `${service.title} | خدمات لوتوس استون`, description: service.short_desc };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const { data: service, error } = await supabase.from("services").select("*").eq("slug", slug).single();

  if (error || !service) notFound();

  return (
    <main className="min-h-screen bg-[#faf9f6] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <Link href="/services" className="text-gray-500 hover:text-amber-600 font-medium text-sm flex items-center gap-2 mb-8 w-fit">
          <ArrowRight size={16} /> بازگشت به لیست خدمات
        </Link>

        <div className="bg-white rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          <div className="relative h-[300px] md:h-[400px]">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
              <h1 className="text-4xl md:text-5xl font-bold text-white font-serif mb-2">{service.title}</h1>
              <p className="text-gray-200 text-lg">{service.price}</p>
            </div>
          </div>

          <div className="p-8 md:p-12 flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-2/3">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 font-serif">توضیحات خدمت</h2>
              <p className="text-gray-600 leading-relaxed mb-8">{service.short_desc} تیم متخصص ما با سال‌ها تجربه در این حوزه، بهترین کیفیت را برای پروژه شما به ارمغان می‌آورد. ما از متریال درجه یک استفاده می‌کنیم و تمام مراحل اجرا را با دقت مهندسی شده پیش می‌بریم.</p>
              
              <h2 className="text-xl font-bold text-gray-900 mb-4">مزایای این خدمت:</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features?.map((f: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle2 size={18} className="text-amber-500" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full md:w-1/3">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">درخواست مشاوره و اجرا</h3>
                <p className="text-sm text-gray-500 mb-6">برای دریافت قیمت دقیق و مشاوره رایگان، با ما در تماس باشید.</p>
                <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors flex items-center justify-center gap-2">
                  <PhoneCall size={18} /> تماس با کارشناس
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
