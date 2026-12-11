"use client";
import { useCart } from "../../context/CartContext";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, User, CreditCard } from "lucide-react";
import { useState } from "react";

export default function CheckoutPage() {
  const { cartItems, cartTotal } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // اینجا بعداً به درگاه پرداخت وصل می‌شه
    setTimeout(() => {
      alert("سفارش شما با موفقیت ثبت شد! (این یک پیام تستی است)");
      setIsSubmitting(false);
    }, 1500);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">سبد خرید شما خالی است</h2>
        <p className="text-gray-500 mb-8">برای ثبت سفارش ابتدا باید محصولی را به سبد خرید اضافه کنید.</p>
        <Link href="/products" className="bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition-colors">
          بازگشت به فروشگاه
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/products" className="text-gray-500 hover:text-amber-600 transition-colors"><ArrowRight size={20} /></Link>
        <h1 className="text-3xl font-bold text-gray-900 font-serif">تکمیل سفارش</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* فرم اطلاعات مشتری */}
        <div className="w-full lg:w-2/3 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <User className="text-amber-600" size={24} /> اطلاعات تحویل‌گیرنده
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">نام و نام خانوادگی</label>
                <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all" placeholder="مثلاً: علی رضایی" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">شماره تماس</label>
                <div className="relative">
                  <input required type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all" placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
                  <Phone size={18} className="absolute left-3 top-3.5 text-gray-400" />
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">آدرس دقیق پستی</label>
              <div className="relative">
                <textarea required rows={3} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all" placeholder="استان، شهر، خیابان، کوچه، پلاک..."></textarea>
                <MapPin size={18} className="absolute left-3 top-4 text-gray-400" />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <CreditCard className="text-amber-600" size={24} /> روش پرداخت
              </h2>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between">
                <span className="text-amber-800 font-medium">پرداخت آنلاین از طریق درگاه بانکی</span>
                <div className="w-5 h-5 rounded-full border-4 border-amber-600 bg-white"></div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-amber-600 transition-colors shadow-lg disabled:opacity-70 flex justify-center items-center gap-2"
            >
              {isSubmitting ? "در حال انتقال به درگاه..." : "ثبت نهایی و پرداخت"}
            </button>
          </form>
        </div>

        {/* خلاصه سفارش */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-28">
            <h2 className="text-xl font-bold text-gray-800 mb-6">خلاصه سفارش</h2>
            
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pl-2">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 border-b border-gray-50 pb-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover border border-gray-100" />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">تعداد: {item.quantity} عدد</p>
                  </div>
                  <span className="text-sm font-bold text-gray-700">{(item.quantity * 150000).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between text-sm text-gray-500">
                <span>مجموع کالاها:</span>
                <span>{cartTotal.toLocaleString()} تومان</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>هزینه ارسال:</span>
                <span className="text-green-600">رایگان</span>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-gray-100 pt-4">
              <span className="text-gray-800 font-bold">مبلغ قابل پرداخت:</span>
              <span className="text-2xl font-bold text-amber-600">{cartTotal.toLocaleString()} <span className="text-sm font-normal text-gray-500">تومان</span></span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
