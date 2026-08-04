"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Scale, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/store-context";
import { formatPrice, cx } from "@/lib/utils";
import type { Product } from "@/types/store";
import { Rating } from "@/components/ui/rating";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, toggleCompare, isWishlisted, isCompared } = useStore();
  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link href={`/products/${product.slug}`} className="product-card-image-link" aria-label={`عرض ${product.name}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1100px) 45vw, 25vw"
          />
        </Link>
        <div className="product-card-topline">
          {product.badge ? <span className="product-badge">{product.badge}</span> : <span />}
          <button
            className={cx("round-action", wishlisted && "is-active")}
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `إزالة ${product.name} من المفضلة` : `حفظ ${product.name} في المفضلة`}
            aria-pressed={wishlisted}
          >
            <Heart size={17} fill={wishlisted ? "currentColor" : "none"} aria-hidden="true" />
          </button>
        </div>
        <button
          className={cx("compare-chip", compared && "is-active")}
          type="button"
          onClick={() => toggleCompare(product.id)}
          aria-pressed={compared}
        >
          <Scale size={14} aria-hidden="true" />
          <span>{compared ? "في المقارنة" : "قارن"}</span>
        </button>
      </div>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{product.categoryLabel}</span>
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <Link href={`/products/${product.slug}`} className="product-card-name">
          {product.name}
        </Link>
        <p className="product-card-summary">{product.summary}</p>
        <div className="product-card-bottom">
          <div className="price-stack">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </div>
          <button
            className="add-button"
            type="button"
            onClick={() => addToCart(product.id)}
            disabled={product.stock === "out"}
            aria-label={product.stock === "out" ? `${product.name} غير متوفر` : `إضافة ${product.name} إلى السلة`}
          >
            <ShoppingBag size={17} aria-hidden="true" />
            <span>{product.stock === "out" ? "غير متوفر" : "أضف للسلة"}</span>
          </button>
        </div>
        <div className={cx("stock-note", product.stock === "low" && "is-low", product.stock === "out" && "is-out")}>
          <span className="stock-dot" aria-hidden="true" />
          {product.stock === "available" && "متوفر للشحن والاستلام"}
          {product.stock === "low" && `بقي ${product.stockCount} فقط`}
          {product.stock === "out" && "نفد مؤقتاً — نبّهني عند التوفر"}
        </div>
      </div>
    </article>
  );
}
