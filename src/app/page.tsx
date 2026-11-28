"use client";

export default function Home() {
  const categories = [
    { title: "سرامیک استخری", emoji: "🏊", desc: "انواع کاشی و سرامیک استخر" },
    { title: "ترموود", emoji: "🌲", desc: "چوب ترمو روسی و ایرانی" },
    { title: "دیوار سبز", emoji: "🌿", desc: "گرین وال و گیاهان ساختمانی" },
    { title: "پرگولا و آلاچیق", emoji: "🏡", desc: "طراحی و اجرا" },
    { title: "عایق رطوبتی", emoji: "🛡️", desc: "پلیمری و اپوکسی" },
    { title: "کاشی پالت", emoji: "🧱", desc: "کاشی پالت عادی و استخری" },
  ];

  const services = [
    "مشاوره رایگان",
    "اجرای تخصصی",
    "تامین مواد اولیه",
    "پشتیبانی پس از فروش",
  ];

  return (
    <main style={{ fontFamily: "Vazirmatn, Tahoma, sans-serif", direction: "rtl", background: "#f8f8f6", minHeight: "100vh" }}>
      {/* Header */}
      <header style={{ background: "#1a1a1a", color: "#fff", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0, fontSize: "1.4rem", letterSpacing: 1 }}>Lotus Stone</h1>
        <nav style={{ display: "flex", gap: "1.5rem", fontSize: "0.9rem" }}>
          <a href="#categories" style={{ color: "#ccc", textDecoration: "none" }}>محصولات</a>
          <a href="#services" style={{ color: "#ccc", textDecoration: "none" }}>خدمات</a>
          <a href="#contact" style={{ color: "#ccc", textDecoration: "none" }}>تماس</a>
        </nav>
      </header>

      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, #2d4a3e 0%, #4a7c59 100%)", color: "#fff", padding: "5rem 2rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>تامین‌کننده مصالح تخصصی ساختمان</h2>
        <p style={{ fontSize: "1.1rem", color: "#c8e6c9", maxWidth: 600, margin: "0 auto 2rem" }}>
          سرامیک استخری، ترموود، دیوار سبز، پرگولا و عایق‌کاری — با کیفیت بالا در سراسر ایران
        </p>
        <a href="#contact" style={{ background: "#fff", color: "#2d4a3e", padding: "0.8rem 2rem", borderRadius: 8, fontWeight: "bold", textDecoration: "none", fontSize: "1rem" }}>
          مشاوره رایگان
        </a>
      </section>

      {/* Categories */}
      <section id="categories" style={{ padding: "4rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <h3 style={{ textAlign: "center", fontSize: "1.6rem", marginBottom: "2rem", color: "#1a1a1a" }}>دسته‌بندی محصولات</h3>


