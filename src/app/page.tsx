import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Cpu, Gauge, ShieldCheck, Truck } from "lucide-react";
import { categories, featuredProducts, newProducts } from "@/data/products";
import { ProductCard } from "@/components/catalog/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { DealHero } from "@/components/home/deal-hero";

export default function HomePage() {
  return (
    <main id="main-content">
      <DealHero />

      <section className="category-section content-section" aria-labelledby="category-title">
        <div className="site-container">
          <SectionHeading
            eyebrow="اختار القسم"
            title="إنت جاي تدور على إيه؟"
            description="أقسام واضحة توصّلك للمنتج الصح من غير لف كتير."
            href="/products"
          />
          <div className="category-rail">
            {categories.map((category, index) => (
              <Link className="category-tile" href={`/products?category=${category.id}`} key={category.id}>
                <div className="category-tile-top">
                  <span>٠{index + 1}</span>
                  <ArrowLeft size={20} aria-hidden="true" />
                </div>
                <div className="category-tile-image">
                  <Image src={category.image} alt="" fill sizes="(max-width: 700px) 42vw, 16vw" />
                </div>
                <span className="category-tile-eyebrow">{category.eyebrow}</span>
                <h3>{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section content-section" aria-labelledby="featured-title">
        <div className="site-container">
          <SectionHeading
            eyebrow="مختارات نواة"
            title="قطع لها سبب."
            description="منتجات نعرف لماذا نرشحها، لا منتجات نريد فقط أن نعرضها."
            href="/products"
            linkLabel="كل المنتجات"
          />
          <div className="product-grid product-grid-featured">
            {featuredProducts.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="compare-promo content-section" id="compare-hint" aria-labelledby="compare-promo-title">
        <div className="site-container compare-promo-inner">
          <div className="compare-promo-copy">
            <span className="eyebrow">أداة القرار</span>
            <h2 id="compare-promo-title">المواصفات كثيرة.<br /><em>قرارك لا يجب أن يكون.</em></h2>
            <p>ضع حتى أربعة أجهزة جنباً إلى جنب. سنرتب لك الفروقات التي تستحق الانتباه، ونترك الباقي في مكانه.</p>
            <Link className="button button-light" href="/compare">
              <span>افتح المقارنة</span>
              <ArrowLeft size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="compare-promo-visual" aria-hidden="true">
            <div className="compare-mock-window">
              <div className="compare-mock-top"><span>مقارنة / ٠٣</span><span>نواة.</span></div>
              <div className="compare-mock-products">
                {featuredProducts.slice(0, 3).map((product) => (
                  <div className="compare-mock-product" key={product.id}>
                    <div className="compare-mock-image"><Image src={product.image} alt="" fill sizes="16vw" /></div>
                    <span>{product.shortName}</span>
                  </div>
                ))}
              </div>
              <div className="compare-mock-row"><span>الأداء العام</span><b /><b className="muted" /><b /></div>
              <div className="compare-mock-row"><span>الذاكرة</span><strong>٣٢ جيجابايت</strong><strong>٣٢ جيجابايت</strong><strong>٦٤ جيجابايت</strong></div>
              <div className="compare-mock-highlight"><Check size={15} aria-hidden="true" /><span>الفروقات المهمة مميزة</span></div>
            </div>
            <span className="compare-orbit compare-orbit-one" />
            <span className="compare-orbit compare-orbit-two" />
          </div>
        </div>
      </section>

      <section className="service-section content-section" aria-labelledby="service-title">
        <div className="site-container">
          <SectionHeading
            eyebrow="لماذا نواة؟"
            title="التقنية أسهل حين تجد من يشرحها."
            description="نحن هنا قبل الشراء وبعده."
          />
          <div className="service-grid" id="service-title">
            <div className="service-card"><span className="service-icon"><Cpu size={22} aria-hidden="true" /></span><span className="service-number">٠١</span><h3>اختيار بلا تخمين</h3><p>مواصفات واضحة، ومقارنة صادقة، وترشيح مبني على استخدامك لا على أعلى سعر.</p></div>
            <div className="service-card"><span className="service-icon"><Gauge size={22} aria-hidden="true" /></span><span className="service-number">٠٢</span><h3>جودة نختبرها</h3><p>كل تجميعة تمر على اختبارات ضغط وحرارة قبل أن تغادرنا، لتصل وتعمل من أول لحظة.</p></div>
            <div className="service-card"><span className="service-icon"><Truck size={22} aria-hidden="true" /></span><span className="service-number">٠٣</span><h3>تصل بالطريقة التي تناسبك</h3><p>شحن آمن إلى بابك أو استلام محلي سريع، مع تحديثات واضحة في كل خطوة.</p></div>
            <div className="service-card"><span className="service-icon"><ShieldCheck size={22} aria-hidden="true" /></span><span className="service-number">٠٤</span><h3>دعم بعد أن تصل</h3><p>فريق عربي يرد عليك بإنسانية، لا بنسخ ولصق. لأن الجهاز بداية العلاقة وليس نهايتها.</p></div>
          </div>
        </div>
      </section>

      <section className="new-arrivals-section content-section" aria-labelledby="new-title">
        <div className="site-container">
          <SectionHeading
            eyebrow="وصل حديثاً"
            title="أشياء جديدة لمساحتك."
            href="/products?sort=newest"
            linkLabel="شاهد الجديد"
          />
          <div className="product-grid product-grid-new">
            {newProducts.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="home-endcap" aria-label="دعوة للتسوق">
        <div className="home-endcap-pattern" aria-hidden="true" />
        <div className="site-container home-endcap-inner">
          <span className="eyebrow">جاهز للخطوة التالية؟</span>
          <h2>خلّ مساحتك<br /><em>تتكلم عنك.</em></h2>
          <Link className="button button-light" href="/products"><span>ابدأ من هنا</span><ArrowLeft size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
