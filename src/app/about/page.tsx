import { Sparkles, Target, Gem, Users } from "lucide-react";

export const metadata = {
  title: "درباره ما | لوتوس استون",
  description: "با تاریخچه و چشم‌انداز لوتوس استون آشنا شوید.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-silver py-20 px-4">
      <div className="max-w-4xl mx-auto text-center mb-20">
        <span className="text-gold font-semibold tracking-wider text-sm mb-4 block">داستان ما</span>
        <h1 className="text-4xl md:text-6xl font-bold text-charcoal font-serif mb-8">درباره لوتوس استون</h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          لوتوس استون فعالیت خود را با هدف ارائه برترین و لوکس‌ترین متریال‌های ساختمانی در ایران آغاز کرد. ما معتقدیم که هر فضا، داستانی برای گفتن دارد و متریال مناسب، زبان آن داستان است.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mb-6">
            <Target size={32} className="text-gold" />
          </div>
          <h2 className="text-2xl font-bold text-charcoal mb-4 font-serif">چشم‌انداز ما</h2>
          <p className="text-gray-600 leading-relaxed">تبدیل شدن به مرجع تخصصی و قابل اعتمادترین برند در حوزه مصالح لوکس ساختمانی و خدمات مدرن در خاورمیانه.</p>
        </div>
        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mb-6">
            <Gem size={32} className="text-gold" />
          </div>
          <h2 className="text-2xl font-bold text-charcoal mb-4 font-serif">تعهد ما</h2>
          <p className="text-gray-600 leading-relaxed">ارائه متریال درجه یک با ضمانت اصالت، مشاوره تخصصی و خدمات پس از فروش عالی برای خلق فضاهایی بی‌نظیر.</p>
        </div>
      </div>
    </main>
  );
}
