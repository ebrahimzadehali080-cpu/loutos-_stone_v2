import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import dynamic from "next/dynamic";
import { poolCeramics } from "../../data/products";

const PoolVisualizer = dynamic(() => import('../../components/three/PoolVisualizer'), { ssr: false });

export const metadata = {
  title: "خدمات تخصصی | لوتوس استون",
  description: "خدمات تخصصی ساختمانی، اجرای استخر، عایق‌بندی و نصب نما با بهترین کیفیت",
};

export default async function ServicesPage() {
  const { data: services, error } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return <div className="text-center py-20 text-red-500">خطا: {error.message}</div>;

  return (
    <main className="min-h-screen bg-cream py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-semibold tracking-wider text-sm mb-2 block">خدمات تخصصی</span>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal font-serif mb-4">خدمات لوتوس استون</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">از مشاوره و طراحی تا اجرای نهایی، ما در تمام مراحل ساخت و ساز لوکس کنار شما هستیم.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services?.map((service) => (
            <div key={service.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group">
              <div className="h-56 overflow-hidden relative">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent"></div>
                <h3 className="absolute bottom-4 right-4 text-cream text-2xl font-bold font-serif">{service.title}</h3>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.short_desc}</p>
                <ul className="space-y-2 mb-8 flex-1">
                  {service.features?.slice(0, 3).map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 size={16} className="text-gold" /> {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                  <span className="font-bold text-gold text-sm">{service.price}</span>
                  <Link href={`/services/${service.slug}`} className="text-charcoal font-medium text-sm flex items-center gap-1 hover:text-gold transition-colors">
                    جزئیات <ArrowLeft size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* بخش شبیه‌ساز استخر */}
        <div className="bg-charcoal rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl"></div>
          <div className="text-center mb-10 relative z-10">
            <h2 className="text-3xl font-bold text-cream mb-4 font-serif">شبیه‌ساز هوشمند استخر</h2>
            <p className="text-cream/60">متریال مورد نظر خود را انتخاب کنید و نتیجه نهایی را در دنیای سه‌بعدی ببینید.</p>
          </div>
          <div className="relative z-10 bg-white/5 p-4 rounded-2xl border border-white/10">
            <PoolVisualizer tiles={poolCeramics} />
          </div>
        </div>

      </div>
    </main>
  );
}
