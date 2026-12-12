import "./globals.css";
import ClientLayout from "../components/ClientLayout";


export const metadata = {
  title: "لوتوس استون | مرجع تخصصی متریال لوکس",
  description: "متریال لوکس ساختمانی، سرامیک استخری، خدمات تخصصی",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-cream text-charcoal antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
