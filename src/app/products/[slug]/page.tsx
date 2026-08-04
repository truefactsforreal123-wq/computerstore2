import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getRelatedProducts, products } from "@/data/products";
import { ProductDetails } from "@/components/product/product-details";
import { ProductCard } from "@/components/catalog/product-card";
import { SectionHeading } from "@/components/ui/section-heading";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product
    ? { title: product.name, description: product.summary }
    : { title: "المنتج غير موجود" };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product);

  return (
    <main id="main-content" className="product-page">
      <ProductDetails product={product} />
      {relatedProducts.length > 0 && (
        <section className="related-section content-section" aria-labelledby="related-title">
          <div className="site-container">
            <SectionHeading eyebrow="قد يناسبك أيضاً" title="أكمل مساحتك." href="/products" linkLabel="تصفح الكل" />
            <div className="product-grid product-grid-related">
              {relatedProducts.map((related) => <ProductCard key={related.id} product={related} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
