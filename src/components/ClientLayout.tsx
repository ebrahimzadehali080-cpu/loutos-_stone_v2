"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CartProvider } from "../context/CartContext";
import CartHeaderButton from "../components/CartHeaderButton";
import CartDrawer from "../components/CartDrawer";

const links = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/services", label: "خدمات" },
  { href: "/blog", label: "مجله" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const [open, setOpen] = useState(false);

  return (
    <CartProvider>
      {!isAdmin && (
        <header className="sticky top-0 z-50 bg-charcoal/95 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div whileHover={{ rotate: 90 }} transition={{ duration: 0.5 }} className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-charcoal font-bold text-xl">L</motion.div>
              <span className="text-xl font-bold text-cream tracking-tight hidden sm:block">لوتوس استون</span>
            </Link>

            <nav className="hidden lg:flex gap-8 text-sm font-medium text-cream/70">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="relative hover:text-gold transition-colors group">
                  {l.label}
                  <span className="absolute -bottom-2 right-0 w-0 h-[2px] bg-gold group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <CartHeaderButton />
              <button onClick={() => setOpen(!open)} className="lg:hidden text-cream p-2">
                {open ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* منوی موبایل (فول‌اسکرین و فیکس) */}
          <AnimatePresence>
            {open && (
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed inset-0 top-20 z-40 bg-charcoal flex flex-col lg:hidden">
                <div className="flex-1 flex flex-col gap-6 px-8 py-12">
                  {links.map((l) => (
                    <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-2xl font-bold text-cream hover:text-gold transition-colors">{l.label}</Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      )}

      <main className="min-h-screen">{children}</main>

      {!isAdmin && (
        <footer className="bg-charcoal text-cream/50 py-20 mt-24">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-charcoal font-bold text-xl">L</div>
                <span className="text-2xl font-bold text-cream">لوتوس استون</span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm">مرجع تخصصی متریال لوکس ساختمانی، سرامیک استخری و خدمات مدرن.</p>
            </div>
            <div>
              <h4 className="text-cream font-semibold mb-5">دسترسی سریع</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/products" className="hover:text-gold transition-colors">محصولات</Link></li>
                <li><Link href="/services" className="hover:text-gold transition-colors">خدمات</Link></li>
                <li><Link href="/blog" className="hover:text-gold transition-colors">مجله</Link></li>
                <li><Link href="/about" className="hover:text-gold transition-colors">درباره ما</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-cream font-semibold mb-5">تماس</h4>
              <ul className="space-y-3 text-sm">
                <li>تهران، خیابان نمونه</li>
                <li dir="ltr" className="text-right">۰۲۱-۱۲۳۴۵۶۷۸</li>
                <li>info@lotusstone.ir</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-xs">© ۱۴۰۴ لوتوس استون. تمامی حقوق محفوظ است.</div>
        </footer>
      )}
      <CartDrawer />
    </CartProvider>
  );
}
