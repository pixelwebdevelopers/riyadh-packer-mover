import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center py-20">
      <h1 className="text-5xl font-black text-[#002B49] mb-3">404</h1>
      <h2 className="text-xl font-bold text-slate-800 mb-2">Page Not Found / الصفحة غير موجودة</h2>
      <p className="text-sm text-slate-600 max-w-md mb-6 leading-relaxed">
        The page you are looking for does not exist or has been moved. / نعتذر، الصفحة المطلوبة غير موجودة أو تم نقلها لمسار آخر.
      </p>
      <div className="flex gap-3">
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-[#002B49] text-white hover:bg-[#F5A623] hover:text-[#002B49] font-bold text-sm transition-colors shadow-sm"
        >
          Return Home / العودة للرئيسية
        </Link>
        <Link
          href="/prices"
          className="px-6 py-3 rounded-xl bg-[#F5A623] text-[#002B49] font-black text-sm transition-colors shadow-sm"
        >
          Prices / الأسعار
        </Link>
      </div>
    </div>
  );
}
