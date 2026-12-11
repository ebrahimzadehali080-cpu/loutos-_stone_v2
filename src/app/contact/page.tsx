import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "تماس با ما | لوتوس استون",
  description: "با لوتوس استون در تماس باشید.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-silver py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-semibold tracking-wider text-sm mb-4 block">ارتباط با ما</span>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal font-serif">تماس با لوتوس استون</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* اطلاعات تماس */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                <MapPin className="text-gold" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-charcoal mb-2">آدرس دفتر مرکزی</h3>
                <p className="text-gray-600 leading-relaxed">تهران، خیابان نمونه، پلاک ۱۲۳، برج لوتوس، طبقه ۴</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                <Phone className="text-gold" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-charcoal mb-2">شماره تماس</h3>
                <p className="text-gray-600 leading-relaxed" dir="ltr">۰۲۱ - ۱۲۳۴۵۶۷۸</p>
                <p className="text-gray-600 leading-relaxed" dir="ltr">۰۹۱۲ - ۱۲۳۴۵۶۷</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                <Mail className="text-gold" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-charcoal mb-2">ایمیل</h3>
                <p className="text-gray-600 leading-relaxed" dir="ltr">info@lotusstone.ir</p>
              </div>
            </div>
          </div>

          {/* فرم تماس (فقط رابط کاربری) */}
          <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-charcoal mb-8 font-serif">ارسال پیام</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">نام و نام خانوادگی</label>
                <input type="text" className="w-full bg-silver border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">شماره تماس</label>
                <input type="tel" className="w-full bg-silver border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">پیام شما</label>
                <textarea rows={4} className="w-full bg-silver border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50"></textarea>
              </div>
              <button type="button" className="w-full bg-charcoal text-cream py-4 rounded-xl font-bold hover:bg-gold hover:text-charcoal transition-colors">
                ارسال پیام
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
