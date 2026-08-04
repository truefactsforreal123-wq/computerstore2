import Link from "next/link";
import { ArrowUpLeft, Camera, MessageCircle, Send } from "lucide-react";
import { NewsletterForm } from "@/components/layout/newsletter-form";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-top">
        <div className="footer-brand-block">
          <Link className="brand-mark footer-brand" href="/" aria-label="نواة، الصفحة الرئيسية">
            <span className="brand-symbol" aria-hidden="true">ن</span>
            <span className="brand-word">نواة<span>.</span></span>
          </Link>
          <p>أجهزة أفضل. قرارات أوضح. مساحة تقنية تشبهك.</p>
          <div className="footer-socials" aria-label="حسابات نواة الاجتماعية">
            <a href="#instagram" aria-label="إنستغرام"><Camera size={17} aria-hidden="true" /></a>
            <a href="#twitter" aria-label="تويتر"><Send size={17} aria-hidden="true" /></a>
            <a href="#whatsapp" aria-label="واتساب"><MessageCircle size={17} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="footer-column">
          <h2>تسوق</h2>
          <Link href="/products">كل المنتجات</Link>
          <Link href="/products?category=desktops">الأجهزة المكتبية</Link>
          <Link href="/products?category=laptops">الحواسيب المحمولة</Link>
          <Link href="/products?category=components">المكونات</Link>
        </div>
        <div className="footer-column">
          <h2>نواة</h2>
          <Link href="/compare">مقارنة المنتجات</Link>
          <Link href="/wishlist">المفضلة</Link>
          <Link href="/support">الدعم والمساعدة</Link>
          <Link href="/account">حسابي وطلباتي</Link>
        </div>
        <div className="footer-newsletter">
          <span className="eyebrow">رسائل قليلة، مفيدة</span>
          <h2>أحدث القطع<br />تصل أولاً.</h2>
          <p>تنبيهات المنتجات الجديدة والعروض المختارة، بلا ضجيج.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="site-container footer-bottom">
        <span>© ٢٠٢٦ نواة. جميع الحقوق محفوظة.</span>
        <div className="footer-legal">
          <Link href="/support#shipping">الشحن والاستلام</Link>
          <Link href="/support#returns">الإرجاع والاستبدال</Link>
          <Link href="/support#privacy">الخصوصية</Link>
        </div>
        <a className="back-to-top" href="#top" aria-label="العودة إلى أعلى الصفحة">
          <ArrowUpLeft size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
