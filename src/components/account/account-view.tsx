"use client";

import Link from "next/link";
import { ArrowLeft, ChevronLeft, Heart, MapPin, Package, Settings, UserRound } from "lucide-react";
import { useStore } from "@/context/store-context";
import { formatPrice } from "@/lib/utils";

export function AccountView() {
  const { wishlistIds, cartCount } = useStore();

  return (
    <main id="main-content" className="account-page">
      <section className="account-hero"><div className="site-container account-hero-inner"><div className="account-avatar">م</div><div><span className="eyebrow">مساحتك الشخصية</span><h1>أهلاً محمد.</h1><p>آخر زيارة كانت اليوم. كل شيء في مكانه.</p></div><button className="button button-outline account-settings" type="button"><Settings size={16} aria-hidden="true" /><span>الإعدادات</span></button></div></section>
      <section className="account-content content-section"><div className="site-container"><div className="account-stats"><div><span>الطلبات</span><strong>٣</strong><small>من وقت ما انضمّيت</small></div><div><span>المفضلة</span><strong>{wishlistIds.length}</strong><small>منتجات محفوظة</small></div><div><span>رصيد نواة</span><strong>٠</strong><small>نقاط مكافآت</small></div><div><span>السلة الحالية</span><strong>{cartCount}</strong><small>قطع مستنياك</small></div></div><div className="account-grid"><section className="account-panel account-orders"><div className="panel-heading"><div><span className="eyebrow">آخر النشاط</span><h2>طلباتك الأخيرة</h2></div><Link href="#orders">كل الطلبات <ArrowLeft size={15} aria-hidden="true" /></Link></div><div className="order-list"><article className="account-order"><div className="order-status status-ready"><i /> جاهز للشحن</div><div><strong>نواة-٢٦٠٧١</strong><span>٢٤ يوليو ٢٠٢٦ · منتجان</span></div><b>{formatPrice(90980)}</b><ChevronLeft size={17} aria-hidden="true" /></article><article className="account-order"><div className="order-status status-delivered"><i /> تم التسليم</div><div><strong>نواة-٢٥٩٨٢</strong><span>١٢ يونيو ٢٠٢٦ · منتج واحد</span></div><b>{formatPrice(34999)}</b><ChevronLeft size={17} aria-hidden="true" /></article><article className="account-order"><div className="order-status status-delivered"><i /> تم التسليم</div><div><strong>نواة-٢٥٨٤٤</strong><span>٢٨ مايو ٢٠٢٦ · ٣ منتجات</span></div><b>{formatPrice(14999)}</b><ChevronLeft size={17} aria-hidden="true" /></article></div></section><aside className="account-panel account-quick"><span className="eyebrow">اختصارات</span><h2>كل اللي محتاجه<br /><em>في ضغطة.</em></h2><Link href="/wishlist"><Heart size={18} aria-hidden="true" /><span>المفضلة</span><b>{wishlistIds.length}</b><ArrowLeft size={15} aria-hidden="true" /></Link><Link href="/support"><MapPin size={18} aria-hidden="true" /><span>عناوين الاستلام</span><ArrowLeft size={15} aria-hidden="true" /></Link><Link href="/compare"><Package size={18} aria-hidden="true" /><span>مقارنة المنتجات</span><ArrowLeft size={15} aria-hidden="true" /></Link></aside></div><div className="account-help"><UserRound size={19} aria-hidden="true" /><span>محتاج مساعدة في طلب قديم؟</span><Link href="/support">كلّم فريق نواة <ArrowLeft size={15} aria-hidden="true" /></Link></div></div></section>
    </main>
  );
}
