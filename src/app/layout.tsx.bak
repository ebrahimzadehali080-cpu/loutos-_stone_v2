import "./globals.css";
import { Vazirmatn } from "next/font/google";
import ClientLayout from "../components/ClientLayout";

const vazir = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazir" });

export const metadata = {
  title: "لوتوس استون | مرجع تخصصی متریال لوکس",
  description: "متریال لوکس ساختمانی، سرامیک استخری، خدمات تخصصی",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="bg-cream text-charcoal antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
