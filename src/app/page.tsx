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
            eyebrow="إحنا بنرشّح دول"
            title="حاجات جرّبناها ونثق فيها."
            description="مش بنعرض المنتج عشان موجود عندنا. بنعرضه لما يكون فعلاً اختيار كويس مقابل سعره."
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
            <span className="eyebrow">قارن براحتك</span>
            <h2 id="compare-promo-title">المواصفات كتير.<br /><em>القرار مش لازم يبقى صعب.</em></h2>
            <p>حط لحد أربع أجهزة جنب بعض، وإحنا هنوضّح لك الفروق اللي تهم فعلاً من غير كلام تقني مالوش لازمة.</p>
            <Link className="button button-light" href="/compare">
              <span>ابدأ المقارنة</span>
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
            eyebrow="ليه نواة؟"
            title="شراء الكمبيوتر المفروض يبقى أسهل من كده."
            description="عشان كده إحنا معاك قبل ما تشتري وبعد ما الجهاز يوصل."
          />
          <div className="service-grid" id="service-title">
            <div className="service-card"><span className="service-icon"><Cpu size={22} aria-hidden="true" /></span><span className="service-number">٠١</span><h3>نرشّح لك اللي يناسبك</h3><p>قول لنا استخدامك وميزانيتك، وهتاخد ترشيح واضح من غير ما نزقّك ناحية الأغلى.</p></div>
            <div className="service-card"><span className="service-icon"><Gauge size={22} aria-hidden="true" /></span><span className="service-number">٠٢</span><h3>بنجرب قبل ما نشحن</h3><p>كل تجميعة بتعدّي على اختبار ضغط وحرارة، عشان تفتح الكرتونة وتبدأ على طول.</p></div>
            <div className="service-card"><span className="service-icon"><Truck size={22} aria-hidden="true" /></span><span className="service-number">٠٣</span><h3>توصيل لكل مصر</h3><p>تغليف آمن، متابعة واضحة، واستلام من فرع القاهرة الجديدة لو ده أسهل ليك.</p></div>
            <div className="service-card"><span className="service-icon"><ShieldCheck size={22} aria-hidden="true" /></span><span className="service-number">٠٤</span><h3>بنكمل معاك بعد البيع</h3><p>لو وقفت معاك حاجة، هتكلم شخص فاهم جهازك، مش رد آلي حافظ سطرين.</p></div>
          </div>
        </div>
      </section>

      <section className="new-arrivals-section content-section" aria-labelledby="new-title">
        <div className="site-container">
          <SectionHeading
            eyebrow="لسه واصل"
            title="جديد يستاهل تبص عليه."
            href="/products?sort=newest"
            linkLabel="شوف الجديد"
          />
          <div className="product-grid product-grid-new">
            {newProducts.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="home-endcap" aria-label="دعوة للتسوق">
        <div className="home-endcap-pattern" aria-hidden="true" />
        <div className="site-container home-endcap-inner">
          <span className="eyebrow">جاهز تختار؟</span>
          <h2>خلّي جهازك<br /><em>على مقاسك.</em></h2>
          <Link className="button button-light" href="/products"><span>شوف كل المنتجات</span><ArrowLeft size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
