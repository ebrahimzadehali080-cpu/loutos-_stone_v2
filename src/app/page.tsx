"use client";
import dynamic from "next/dynamic";
import ProductCard3D from "../components/ProductCard3D";
import { poolCeramics } from "../data/products";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, ShieldCheck, Truck } from "lucide-react";

const ProductViewer3D = dynamic(() => import('../components/three/ProductViewer3D'), { ssr: false });

export default function Home() {
  return (
    <div className="flex flex-col items-center overflow-hidden bg-silver">
      
      {/* ۱. بخش هرو */}
      <section className="relative w-full h-[80vh] md:h-[90vh] min-h-[500px] flex items-center justify-center bg-charcoal">
        <video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50">
          <source src="https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-charcoal/60 to-silver"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-gold font-semibold tracking-wider text-sm mb-4 flex items-center justify-center gap-2">
            <Sparkles size={18} /> هنر در دستان شما
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-serif">
            تجربه‌ای متفاوت از <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-gold to-yellow-500">متریال لوکس</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-base md:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl mx-auto">
            لوتوس استون با ارائه برترین سرامیک‌ها، کاشی‌های استخری و خدمات تخصصی ساختمانی، فضایی مدرن و ماندگار را برای شما خلق می‌کند.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="flex flex-wrap justify-center gap-4">
            <Link href="/products" className="bg-gold text-charcoal px-8 py-4 rounded-full text-base md:text-lg font-bold hover:bg-yellow-500 transition-all duration-300 shadow-xl flex items-center gap-2">
              مشاهده محصولات <ArrowLeft size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ۲. گالری محصولات */}
      <section className="w-full max-w-7xl mx-auto px-6 py-16 relative z-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-2 font-serif">محبوب‌ترین‌ها</h2>
            <p className="text-sm md:text-base text-gray-500">نگاهی به بهترین انتخاب‌های مشتریان ما</p>
          </div>
          <Link href="/products" className="text-gold font-medium flex items-center gap-2 hover:text-yellow-600 transition-colors text-sm md:text-base">
            مشاهده همه <ArrowLeft size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {poolCeramics.slice(0, 3).map((item, idx) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }}>
              <ProductCard3D image={item.image} title={item.name} subtitle="جدید">
                <Link href={`/products/${item.id}`} className="block w-full mt-4">
                  <button className="w-full bg-charcoal text-cream py-3 rounded-xl text-sm font-medium hover:bg-gold hover:text-charcoal transition-colors duration-300">
                    مشاهده جزئیات
                  </button>
                </Link>
              </ProductCard3D>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ۳. بخش سه‌بعدی */}
      <section className="w-full max-w-7xl mx-auto px-6 py-12 mb-16">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-8 shadow-sm border border-gray-100">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="w-full md:w-1/2 text-right">
            <h2 className="text-2xl md:text-4xl font-bold text-charcoal mb-4 font-serif">جزئیات را در دنیای سه‌بعدی لمس کنید</h2>
            <p className="text-gray-500 leading-relaxed mb-6 text-sm md:text-base">با استفاده از مدل‌های سه‌بعدی، می‌توانید متریال مورد نظر خود را از هر زاویه‌ای بررسی کنید.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="w-full md:w-1/2 h-[300px] md:h-[400px] bg-silver rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-gray-100">
            <ProductViewer3D image={poolCeramics[0].image} label="نمونه لوکس" />
          </motion.div>
        </div>
      </section>

      {/* ۴. بخش ویژگی‌ها (تیک‌ها) - کاملاً اصلاح شده */}
      <section className="w-full bg-charcoal py-20 md:py-28 relative overflow-hidden">
        {/* گرادیانت پس‌زمینه برای زیبایی بیشتر */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent"></div>
        
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
          
          <div className="flex flex-col items-center text-center bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-300">
            <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck size={40} className="text-gold" />
            </div>
            <h3 className="font-bold text-white text-xl md:text-2xl font-serif mb-3">ضمانت اصالت کالا</h3>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed">تمام محصولات با گارانتی معتبر و اصالت تضمین شده ارائه می‌شوند.</p>
          </div>

          <div className="flex flex-col items-center text-center bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-300">
            <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6">
              <Truck size={40} className="text-gold" />
            </div>
            <h3 className="font-bold text-white text-xl md:text-2xl font-serif mb-3">ارسال سریع</h3>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed">ارسال به سراسر کشور با بسته‌بندی ایمن و استاندارد.</p>
          </div>

          <div className="flex flex-col items-center text-center bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-300">
            <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6">
              <Sparkles size={40} className="text-gold" />
            </div>
            <h3 className="font-bold text-white text-xl md:text-2xl font-serif mb-3">کیفیت درجه یک</h3>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed">بهترین متریال‌های روز دنیا با بالاترین استانداردهای کیفی.</p>
          </div>

        </div>
      </section>

    </div>
  );
}
