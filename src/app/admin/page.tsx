export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8 font-serif">داشبورد مدیریت</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm mb-2">محصولات ثبت شده</h3>
          <p className="text-3xl font-bold text-gray-900">۲</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm mb-2">خدمات ثبت شده</h3>
          <p className="text-3xl font-bold text-gray-900">۳</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm mb-2">مقالات منتشر شده</h3>
          <p className="text-3xl font-bold text-gray-900">۱</p>
        </div>
      </div>

      <div className="mt-12 bg-white p-8 rounded-3xl shadow-sm border border-gray-200 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-4">به پنل مدیریت لوتوس استون خوش آمدید</h2>
        <p className="text-gray-500">از منوی سمت راست می‌توانید محصولات، خدمات و مقالات جدید را مدیریت کنید.</p>
      </div>
    </div>
  );
}
