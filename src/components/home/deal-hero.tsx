"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CreditCard, ShieldCheck, Truck } from "lucide-react";
import { getProductById } from "@/data/products";
import { formatPrice, cx } from "@/lib/utils";

const deals = [
  {
    productId: "nawa-r1",
    eyebrow: "عرض الأسبوع",
    discount: "خصم ٨٪",
    title: "شغّل كل حاجة.",
    accent: "من غير ما تعلّي الميزانية.",
    description: "نواة آر ١ بمعالج قوي وبطاقة ٤٠٧٠ سوبر، جاهز للألعاب والشغل من أول يوم.",
    saving: "وفّر ٧٬٥٠٠ جنيه",
    until: "العرض لحد ١٥ أغسطس أو نفاد الكمية",
  },
  {
    productId: "lg-ultragear-27",
    eyebrow: "عرض الشاشة",
    discount: "خصم ١٠٪",
    title: "كل فريم أوضح.",
    accent: "وكل حركة أسرع.",
    description: "شاشة أوليد ٢٧ بوصة بمعدل ٢٤٠ هرتز، للألعاب اللي مفيهاش وقت للتأخير.",
    saving: "وفّر ٤٬٠٠٠ جنيه",
    until: "الكمية محدودة ومتاحة للشحن الفوري",
  },
  {
    productId: "logitech-superlight-2",
    eyebrow: "صفقة الملحقات",
    discount: "خصم ١٠٪",
    title: "خفيفة في إيدك.",
    accent: "ثقيلة في الأداء.",
    description: "لوجيتك سوبرلايت ٢ بدقة عالية وبطارية طويلة لجلسات اللعب والمنافسة.",
    saving: "وفّر ٨٠٠ جنيه",
    until: "التوصيل مجاني عند إضافتها لطلب فوق ٢٠٬٠٠٠ جنيه",
  },
] as const;

export function DealHero() {
  const [active, setActive] = useState(0);
  const deal = deals[active];
  const product = getProductById(deal.productId);

  if (!product) return null;

  const showPrevious = () => setActive((current) => (current - 1 + deals.length) % deals.length);
  const showNext = () => setActive((current) => (current + 1) % deals.length);

  return (
    <section className="deals-hero" aria-labelledby="deal-title">
      <div className="site-container deals-hero-shell">
        <div className="deal-screen" key={deal.productId}>
          <Image
            className="deal-screen-image"
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 1440px"
          />
          <div className="deal-screen-shade" aria-hidden="true" />
          <div className="deal-screen-grid" aria-hidden="true" />

          <div className="deal-screen-top">
            <div className="deal-live"><span aria-hidden="true" /> {deal.eyebrow}</div>
            <span>{deal.until}</span>
          </div>

          <div className="deal-screen-copy">
            <span className="deal-discount">{deal.discount}</span>
            <h1 id="deal-title">{deal.title}<br /><em>{deal.accent}</em></h1>
            <p>{deal.description}</p>
            <div className="deal-pricing">
              <strong>{formatPrice(product.price)}</strong>
              {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
              <span>{deal.saving}</span>
            </div>
            <div className="deal-actions">
              <Link className="button deal-primary-button" href={`/products/${product.slug}`}>
                <span>اشتري العرض</span>
                <ArrowLeft size={18} aria-hidden="true" />
              </Link>
              <Link className="button deal-secondary-button" href="/products">
                شوف كل العروض
              </Link>
            </div>
          </div>

          <div className="deal-screen-footer">
            <div className="deal-benefits">
              <span><Truck size={17} aria-hidden="true" /> توصيل مجاني</span>
              <span><CreditCard size={17} aria-hidden="true" /> تقسيط حتى ١٨ شهر</span>
              <span><ShieldCheck size={17} aria-hidden="true" /> ضمان سنتين</span>
            </div>
            <div className="deal-slider-controls" aria-label="التنقل بين العروض">
              <button type="button" onClick={showPrevious} aria-label="العرض السابق"><ArrowRight size={18} aria-hidden="true" /></button>
              <div className="deal-dots">
                {deals.map((item, index) => (
                  <button
                    type="button"
                    className={cx(index === active && "is-active")}
                    onClick={() => setActive(index)}
                    aria-label={`عرض الصفقة ${index + 1}`}
                    aria-current={index === active ? "true" : undefined}
                    key={item.productId}
                  />
                ))}
              </div>
              <span>٠{active + 1} / ٠{deals.length}</span>
              <button type="button" onClick={showNext} aria-label="العرض التالي"><ArrowLeft size={18} aria-hidden="true" /></button>
            </div>
          </div>
        </div>

        <div className="deals-underbar" aria-label="مزايا التسوق من نواة">
          <span><Check size={15} aria-hidden="true" /> الأسعار شاملة الضريبة</span>
          <span><Check size={15} aria-hidden="true" /> توصيل لكل محافظات مصر</span>
          <span><Check size={15} aria-hidden="true" /> دعم فني حقيقي بعد الشراء</span>
        </div>
      </div>
    </section>
  );
}
