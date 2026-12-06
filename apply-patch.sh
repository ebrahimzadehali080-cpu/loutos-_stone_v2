#!/data/data/com.termux/files/usr/bin/bash
set -e
cd ~/lotus-stone-v3
echo "→ Writing next.config.js ..."
cat > next.config.js << 'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { appDir: true },
  webpack: (config) => {
    config.cache = false;
    return config;
  },
  images: {
    unoptimized: true,
  },
};
module.exports = nextConfig;
EOF

echo "→ Writing src/app/page.tsx ..."
mkdir -p src/app
cat > src/app/page.tsx << 'EOF'
import dynamic from 'next/dynamic';

// Dynamic imports — هر کامپوننت در isolation crash می‌کند بدون اثر روی بقیه
const HeroSection = dynamic(
  () => import('@/components/sections/HeroSection').catch(() => () => null),
  { ssr: false, loading: () => <div className="h-[60vh] bg-stone-900 animate-pulse" /> }
);
const ProductsSection = dynamic(
  () => import('@/components/sections/ProductsSection').catch(() => () => null),
  { ssr: false, loading: () => <div className="h-64 bg-stone-100 animate-pulse" /> }
);
const ServicesSection = dynamic(
  () => import('@/components/sections/ServicesSection').catch(() => () => null),
  { ssr: false, loading: () => <div className="h-64 bg-stone-100 animate-pulse" /> }
);
const ProjectsSection = dynamic(
  () => import('@/components/sections/ProjectsSection').catch(() => () => null),
  { ssr: false, loading: () => <div className="h-64 bg-stone-100 animate-pulse" /> }
);
const ContactSection = dynamic(
  () => import('@/components/sections/ContactSection').catch(() => () => null),
  { ssr: false, loading: () => null }
);

export const metadata = {
  title: 'لوتوس استون | سنگ، کاشی، و مصالح تخصصی',
  description:
    'تامین و فروش کاشی پالت، سرامیک استخری، لوازم استخر، عایق‌بندی، ترموود، دیوار سبز و پرگولا در سراسر ایران',
};

export default function HomePage() {
  return (
    <main dir="rtl" className="min-h-screen bg-stone-50 font-sans text-stone-900">
      {/* ===== HERO ===== */}
      <HeroSection />

      {/* ===== PRODUCTS ===== */}
      <section id="products" className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-stone-800">محصولات</h2>
        <ProductsSection />
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-16 px-4 bg-stone-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-stone-800">خدمات</h2>
          <ServicesSection />
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-stone-800">پروژه‌ها</h2>
        <ProjectsSection />
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-16 px-4 bg-stone-900 text-stone-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">تماس با ما</h2>
          <ContactSection />
        </div>
      </section>

      {/* Fallback footer — همیشه نشان داده می‌شود */}
      <footer className="py-6 text-center text-sm text-stone-500 bg-stone-950 text-stone-400">
        © ۱۴۰۵ لوتوس استون — ورامین | سراسر ایران
      </footer>
    </main>
  );
}
EOF

echo "✓ Done. Run: npm run dev -- --hostname 0.0.0.0"
