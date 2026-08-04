"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus, Tag, Trash2, Truck, Store } from "lucide-react";
import { getProductById } from "@/data/products";
import { useStore } from "@/context/store-context";
import { formatPrice, cx } from "@/lib/utils";

export function CartView() {
  const { cart, cartCount, cartSubtotal, updateQuantity, removeFromCart } = useStore();
  const [fulfillment, setFulfillment] = useState<"shipping" | "pickup">("shipping");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const shipping = fulfillment === "shipping" && cartSubtotal < 20000 ? 250 : 0;
  const discount = couponApplied ? Math.round(cartSubtotal * 0.1) : 0;
  const total = cartSubtotal + shipping - discount;

  if (cart.length === 0) {
    return (
      <main id="main-content" className="simple-page cart-page">
        <section className="simple-page-hero"><div className="site-container"><span className="eyebrow">سلتك / ٠٤</span><h1>لا شيء هنا<br /><em>حتى الآن.</em></h1><p>المنتجات التي تختارها ستجدها هنا، جاهزة للخطوة التالية.</p></div></section>
        <section className="simple-page-content content-section"><div className="site-container"><div className="state-card"><span className="state-icon"><ShoppingBagIcon /></span><span className="eyebrow">السلة فارغة</span><h2>أضف شيئاً<br /><em>يستحق مكانه.</em></h2><p>تصفح اختياراتنا أو ابدأ من الأجهزة الأكثر طلباً.</p><Link className="button button-dark" href="/products"><span>تصفح المنتجات</span><ArrowLeft size={17} aria-hidden="true" /></Link></div></div></section>
      </main>
    );
  }

  return (
    <main id="main-content" className="cart-page filled-cart-page">
      <section className="simple-page-hero compact-hero"><div className="site-container"><span className="eyebrow">سلتك / ٠٤</span><h1>اختياراتك،<br /><em>في مكان واحد.</em></h1></div></section>
      <section className="cart-content content-section"><div className="site-container cart-layout">
        <div className="cart-items-column">
          <div className="cart-items-heading"><h2>المنتجات <span>{cartCount}</span></h2><Link href="/products">متابعة التسوق <ArrowLeft size={15} aria-hidden="true" /></Link></div>
          <div className="cart-items-list">
            {cart.map((line) => {
              const product = getProductById(line.productId);
              if (!product) return null;
              return <article className="cart-item" key={line.productId}><Link className="cart-item-image" href={`/products/${product.slug}`}><Image src={product.image} alt={product.name} fill sizes="140px" /></Link><div className="cart-item-info"><span className="eyebrow">{product.categoryLabel}</span><Link href={`/products/${product.slug}`} className="cart-item-name">{product.name}</Link><span className="cart-item-stock"><i />{product.stock === "low" ? "كمية محدودة" : "متوفر"}</span><button className="cart-remove mobile-remove" type="button" onClick={() => removeFromCart(product.id)}><Trash2 size={14} aria-hidden="true" /> إزالة</button></div><div className="cart-item-quantity"><button type="button" onClick={() => updateQuantity(product.id, line.quantity - 1)} aria-label="إنقاص الكمية"><Minus size={14} aria-hidden="true" /></button><span aria-live="polite">{line.quantity}</span><button type="button" onClick={() => updateQuantity(product.id, line.quantity + 1)} aria-label="زيادة الكمية"><Plus size={14} aria-hidden="true" /></button></div><div className="cart-item-price"><strong>{formatPrice(product.price * line.quantity)}</strong><span>{formatPrice(product.price)} للقطعة</span><button className="cart-remove desktop-remove" type="button" onClick={() => removeFromCart(product.id)}><Trash2 size={14} aria-hidden="true" /> إزالة</button></div></article>;
            })}
          </div>
          <div className="cart-service-note"><Check size={17} aria-hidden="true" /><span>الشحن مجاني لأن طلبك فوق ٢٠٬٠٠٠ جنيه. وكل قطعة بتتغلف بعناية قبل ما تخرج من عندنا.</span></div>
        </div>

        <aside className="order-summary" aria-label="ملخص الطلب">
          <span className="eyebrow">ملخص الطلب</span><h2>جاهز تقريباً.</h2>
          <div className="fulfillment-options"><button className={cx(fulfillment === "shipping" && "is-selected")} type="button" onClick={() => setFulfillment("shipping")}><Truck size={18} aria-hidden="true" /><span><strong>توصيل للعنوان</strong><small>{shipping === 0 ? "مجاني" : formatPrice(250)}</small></span></button><button className={cx(fulfillment === "pickup" && "is-selected")} type="button" onClick={() => setFulfillment("pickup")}><Store size={18} aria-hidden="true" /><span><strong>استلام من الفرع</strong><small>مجاني — القاهرة الجديدة</small></span></button></div>
          <div className="coupon-field"><Tag size={16} aria-hidden="true" /><input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="رمز الخصم" aria-label="رمز الخصم" /><button type="button" onClick={() => setCouponApplied(Boolean(coupon.trim()))}>تطبيق</button></div>
          {couponApplied && <div className="coupon-success"><Check size={14} aria-hidden="true" /> خصم ١٠٪ مطبق على طلبك</div>}
          <div className="summary-lines"><div><span>المجموع الفرعي</span><strong>{formatPrice(cartSubtotal)}</strong></div><div><span>الشحن</span><strong>{shipping === 0 ? "مجاني" : formatPrice(shipping)}</strong></div>{discount > 0 && <div><span>الخصم</span><strong>- {formatPrice(discount)}</strong></div>}</div>
          <div className="summary-total"><span>الإجمالي</span><strong>{formatPrice(total)}</strong></div>
          <Link className="button button-dark summary-checkout" href="/checkout"><span>المتابعة للدفع</span><ArrowLeft size={17} aria-hidden="true" /></Link>
          <p className="summary-safe"><Check size={14} aria-hidden="true" /> الدفع الآمن متاح عند إتمام الطلب</p>
        </aside>
      </div></section>
    </main>
  );
}

function ShoppingBagIcon() {
  return <span className="empty-bag-drawn" aria-hidden="true">⌑</span>;
}
