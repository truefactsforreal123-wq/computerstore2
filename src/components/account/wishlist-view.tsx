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
      <section className="simple-page-hero"><div className="site-container"><span className="eyebrow">الحاجات اللي عجبتك</span><h1>اختياراتك محفوظة.<br /><em>ارجع لها وقت ما تحب.</em></h1><p>دوس على القلب جنب أي منتج، وهتلاقيه مستنيك هنا.</p></div></section>
      <section className="simple-page-content content-section"><div className="site-container">
        {savedProducts.length > 0 ? <div className="product-grid">{savedProducts.map((product) => product && <ProductCard key={product.id} product={product} />)}</div> : <div className="state-card"><span className="state-icon"><Heart size={25} aria-hidden="true" /></span><span className="eyebrow">لسه مفيش حاجة هنا</span><h2>أول اختيار<br /><em>مستنيك.</em></h2><p>دوس علامة القلب على أي منتج عشان تحفظه وترجع له بعدين.</p><Link className="button button-dark" href="/products"><span>شوف المنتجات</span><ArrowLeft size={17} aria-hidden="true" /></Link></div>}
        <div className="wishlist-note"><span className="eyebrow">اقتراح مننا</span><p>مش عارف تبدأ منين؟ <Link href="/products">شوف الأكثر طلباً</Link>، وبعدها قارن لما الخيارات تقل.</p></div>
      </div></section>
    </main>
  );
}
