
import "./globals.css";

export const metadata = {
  title: "لوتوس استون",
  description: "مصالح ساختمانی تخصصی",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-gray-50 text-gray-800">
        <header className="bg-white p-4 shadow-sm">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <a href="/" className="font-bold text-xl">لوتوس استون</a>
            <nav className="flex gap-4 text-sm font-medium">
              <a href="/" className="hover:text-amber-600">صفحه اصلی</a>
              <a href="/products" className="hover:text-amber-600">محصولات</a>
              <a href="#" className="hover:text-amber-600">تماس با ما</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="bg-gray-800 text-white p-4 text-center mt-10">
          تمامی حقوق محفوظ است.
        </footer>
      </body>
    </html>
  );
}
