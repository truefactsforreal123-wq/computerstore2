"use client";

import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";
import { getProductById } from "@/data/products";
import { useStore } from "@/context/store-context";
import { ProductCard } from "@/components/catalog/product-card";

export function WishlistView() {
  const { wishlistIds } = useStore();
  const savedProducts = wishlistIds.map(getProductById).filter(Boolean);

  return (
    <main id="main-content" className="simple-page wishlist-page">
      <section className="simple-page-hero"><div className="site-container"><span className="eyebrow">مساحتك المحفوظة / ٠٣</span><h1>أشياء أعجبتك.<br /><em>تنتظرك هنا.</em></h1><p>احفظ ما يعجبك الآن، وعد إليه حين تكون جاهزاً.</p></div></section>
      <section className="simple-page-content content-section"><div className="site-container">
        {savedProducts.length > 0 ? <div className="product-grid">{savedProducts.map((product) => product && <ProductCard key={product.id} product={product} />)}</div> : <div className="state-card"><span className="state-icon"><Heart size={25} aria-hidden="true" /></span><span className="eyebrow">لا توجد منتجات بعد</span><h2>قائمتك تنتظر<br /><em>أول إضافة.</em></h2><p>اضغط رمز القلب على أي منتج ليبقى قريباً منك.</p><Link className="button button-dark" href="/products"><span>استكشف المنتجات</span><ArrowLeft size={17} aria-hidden="true" /></Link></div>}
        <div className="wishlist-note"><span className="eyebrow">اقتراح نواة</span><p>لا تعرف من أين تبدأ؟ <Link href="/products">ابدأ بالأكثر طلباً</Link>، ثم استخدم المقارنة عندما تضيق الخيارات.</p></div>
      </div></section>
    </main>
  );
}
