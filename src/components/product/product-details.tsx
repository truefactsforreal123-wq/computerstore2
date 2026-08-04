"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, ChevronLeft, Heart, Minus, Plus, Scale, ShieldCheck, Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/store-context";
import { formatPrice, cx } from "@/lib/utils";
import type { Product } from "@/types/store";
import { Rating } from "@/components/ui/rating";

const reviews = [
  { name: "عبدالله م.", date: "منذ أسبوعين", text: "الجهاز وصل مرتباً جداً، والأداء فعلاً كما هو مكتوب. أكثر شيء أعجبني أن التغليف كان جاداً والدعم رد بسرعة.", rating: 5 },
  { name: "سارة ع.", date: "منذ شهر", text: "طلبته للعمل والمونتاج، وبعد أسبوعين من الاستخدام لم ألاحظ أي ارتفاع مزعج في الحرارة. اختيار موفق.", rating: 5 },
  { name: "فيصل ر.", date: "منذ شهرين", text: "التجميعة متوازنة ولم أحتج أغير أي قطعة. أتمنى فقط خيارات ألوان أكثر للكيس.", rating: 4 },
];

export function ProductDetails({ product }: { product: Product }) {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"specs" | "reviews">("specs");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(
    Object.fromEntries(product.variants?.map((variant) => [variant.label, variant.values[0]]) ?? []),
  );
  const { addToCart, toggleWishlist, toggleCompare, isWishlisted, isCompared } = useStore();
  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);

  const increaseQuantity = () => setQuantity((current) => Math.min(current + 1, 10));
  const decreaseQuantity = () => setQuantity((current) => Math.max(current - 1, 1));

  return (
    <>
      <section className="product-detail-hero">
        <div className="site-container">
          <nav className="breadcrumb" aria-label="مسار التنقل">
            <Link href="/">الرئيسية</Link><ChevronLeft size={14} aria-hidden="true" />
            <Link href={`/products?category=${product.category}`}>{product.categoryLabel}</Link><ChevronLeft size={14} aria-hidden="true" />
            <span aria-current="page">{product.shortName}</span>
          </nav>

          <div className="product-detail-grid">
            <div className="product-gallery">
              <div className="product-gallery-main">
                <Image src={product.gallery[selectedImage]} alt={`${product.name} — صورة ${selectedImage + 1}`} fill priority sizes="(max-width: 900px) 94vw, 52vw" />
                <span className="gallery-counter">٠{selectedImage + 1} / ٠{product.gallery.length}</span>
                <button className="gallery-next" type="button" onClick={() => setSelectedImage((current) => (current + 1) % product.gallery.length)} aria-label="الصورة التالية"><ArrowLeft size={19} aria-hidden="true" /></button>
              </div>
              <div className="product-gallery-thumbs" role="tablist" aria-label="صور المنتج">
                {product.gallery.map((photo, index) => (
                  <button className={cx("gallery-thumb", selectedImage === index && "is-selected")} type="button" role="tab" aria-selected={selectedImage === index} aria-label={`عرض الصورة ${index + 1}`} key={photo} onClick={() => setSelectedImage(index)}>
                    <Image src={photo} alt="" fill sizes="100px" />
                  </button>
                ))}
              </div>
            </div>

            <div className="product-detail-copy">
              <div className="product-detail-kicker"><span>{product.categoryLabel}</span><span className="kicker-line" /><span>{product.brand}</span></div>
              <h1>{product.name}</h1>
              <p className="product-detail-summary">{product.summary}</p>
              <div className="product-detail-rating"><Rating value={product.rating} count={product.reviewCount} /><span className="verified-review"><Check size={13} aria-hidden="true" /> تقييمات موثقة</span></div>
              <div className="product-detail-price"><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}<span>شامل الضريبة</span></div>

              {product.variants?.map((variant) => (
                <div className="variant-group" key={variant.label}>
                  <div className="variant-heading"><span>{variant.label}</span><strong>{selectedVariants[variant.label]}</strong></div>
                  <div className="variant-options">
                    {variant.values.map((value) => <button className={cx("variant-option", selectedVariants[variant.label] === value && "is-selected")} type="button" key={value} onClick={() => setSelectedVariants((current) => ({ ...current, [variant.label]: value }))}>{value}</button>)}
                  </div>
                </div>
              ))}

              <div className={cx("detail-stock", product.stock === "low" && "is-low", product.stock === "out" && "is-out")}>
                <span className="stock-dot" aria-hidden="true" />
                {product.stock === "available" && "متوفر الآن — يشحن خلال ٢٤ ساعة"}
                {product.stock === "low" && `بقي ${product.stockCount} فقط — لا تؤجل قرارك كثيراً`}
                {product.stock === "out" && "نفد مؤقتاً — سجل لتنبيهك عند عودته"}
              </div>

              <div className="detail-actions">
                <div className="quantity-control" aria-label="الكمية">
                  <button type="button" onClick={decreaseQuantity} aria-label="إنقاص الكمية"><Minus size={16} aria-hidden="true" /></button>
                  <span aria-live="polite">{quantity}</span>
                  <button type="button" onClick={increaseQuantity} aria-label="زيادة الكمية"><Plus size={16} aria-hidden="true" /></button>
                </div>
                <button className="button button-dark detail-add" type="button" disabled={product.stock === "out"} onClick={() => addToCart(product.id, quantity)}><span>{product.stock === "out" ? "غير متوفر" : "أضف إلى السلة"}</span><ShoppingBagIcon /></button>
                <button className={cx("button button-outline detail-save", wishlisted && "is-active")} type="button" onClick={() => toggleWishlist(product.id)} aria-pressed={wishlisted}><Heart size={18} fill={wishlisted ? "currentColor" : "none"} aria-hidden="true" /><span>{wishlisted ? "محفوظ" : "احفظ"}</span></button>
              </div>

              <div className="detail-compare-row">
                <button type="button" onClick={() => toggleCompare(product.id)} aria-pressed={compared}><Scale size={16} aria-hidden="true" /><span>{compared ? "أزيل من المقارنة" : "أضف إلى المقارنة"}</span></button>
                <Link href="/support"><span>تحتاج مساعدة في الاختيار؟</span><ArrowLeft size={15} aria-hidden="true" /></Link>
              </div>

              <div className="detail-promises">
                <div><Truck size={19} aria-hidden="true" /><span><strong>شحن آمن</strong><small>خلال ٢٤ ساعة</small></span></div>
                <div><ShieldCheck size={19} aria-hidden="true" /><span><strong>ضمان نواة</strong><small>يدوم لسنتين</small></span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-information content-section" aria-label="تفاصيل المنتج">
        <div className="site-container">
          <div className="product-info-tabs" role="tablist" aria-label="معلومات المنتج">
            <button className={cx(activeTab === "specs" && "is-active")} type="button" role="tab" aria-selected={activeTab === "specs"} onClick={() => setActiveTab("specs")}>المواصفات التقنية</button>
            <button className={cx(activeTab === "reviews" && "is-active")} type="button" role="tab" aria-selected={activeTab === "reviews"} onClick={() => setActiveTab("reviews")}>التقييمات <span>{product.reviewCount}</span></button>
          </div>

          {activeTab === "specs" ? (
            <div className="product-info-grid">
              <div className="spec-intro"><span className="eyebrow">التفاصيل التي تهم</span><h2>مبني على<br /><em>أساس واضح.</em></h2><p>{product.description}</p><div className="highlight-list">{product.highlights.map((highlight) => <span key={highlight}><Check size={15} aria-hidden="true" />{highlight}</span>)}</div></div>
              <dl className="spec-table">{Object.entries(product.specs).map(([label, value]) => <div className="spec-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            </div>
          ) : (
            <div className="reviews-panel">
              <div className="review-summary"><div className="review-score"><strong>{product.rating.toFixed(1)}</strong><Rating value={product.rating} /><span>من ٥ / {product.reviewCount} مراجعة</span></div><div className="review-bars"><div><span>٥</span><i><b style={{ width: "92%" }} /></i><span>٩٢٪</span></div><div><span>٤</span><i><b style={{ width: "6%" }} /></i><span>٦٪</span></div><div><span>٣</span><i><b style={{ width: "2%" }} /></i><span>٢٪</span></div></div></div>
              <div className="review-list">{reviews.map((review) => <article className="review-item" key={review.name}><div className="review-item-top"><div><strong>{review.name}</strong><span>{review.date}</span></div><Rating value={review.rating} /></div><p>{review.text}</p><span className="verified-review"><Check size={13} aria-hidden="true" /> اشترى هذا المنتج</span></article>)}</div>
            </div>
          )}
        </div>
      </section>

      <section className="product-bottom-cta" aria-label="الخطوة التالية">
        <div className="site-container product-bottom-cta-inner">
          <div><span className="eyebrow">ما زلت متردداً؟</span><h2>قارن، ثم اختر<br /><em>وأنت مطمئن.</em></h2></div>
          <div><p>ضع هذا المنتج بجانب الخيارات الأخرى وشاهد الفرق بلغة واضحة.</p><button className="button button-light" type="button" onClick={() => { if (!compared) toggleCompare(product.id); router.push("/compare"); }}><span>قارن هذا المنتج</span><ArrowLeft size={17} aria-hidden="true" /></button></div>
        </div>
      </section>
    </>
  );
}

function ShoppingBagIcon() {
  return <span className="button-icon-drawn" aria-hidden="true">↙</span>;
}
