import Link from "next/link";
import { ArrowLeft, ScanLine } from "lucide-react";

export default function NotFound() {
  return <main id="main-content" className="not-found-page"><div className="not-found-grid" aria-hidden="true" /><div className="site-container not-found-inner"><span className="not-found-icon"><ScanLine size={27} aria-hidden="true" /></span><span className="eyebrow">خطأ ٤٠٤ / لا توجد إشارة</span><h1>هذه الصفحة<br /><em>خرجت عن الشبكة.</em></h1><p>يبدو أن الرابط غير موجود أو أن القطعة التي تبحث عنها انتقلت إلى مكان آخر.</p><Link className="button button-dark" href="/products"><span>العودة إلى المنتجات</span><ArrowLeft size={17} aria-hidden="true" /></Link></div></main>;
}
