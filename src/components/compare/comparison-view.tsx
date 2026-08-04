"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Plus, Scale, Trash2, X } from "lucide-react";
import { getProductById, products } from "@/data/products";
import { useStore } from "@/context/store-context";
import { formatPrice, cx } from "@/lib/utils";
import { ProductCard } from "@/components/catalog/product-card";

interface ComparisonRow {
  label: string;
  values: string[];
  kind?: "price" | "stock" | "text";
}

export function ComparisonView() {
  const { compareIds, removeFromCompare, clearCompare } = useStore();
  const [showDifferences, setShowDifferences] = useState(false);
  const selectedProducts = compareIds.map(getProductById).filter(Boolean);
  const recommendations = products.filter((product) => !compareIds.includes(product.id)).slice(0, 4);

  const rows: ComparisonRow[] = [
    { label: "السعر", values: selectedProducts.map((product) => (product ? formatPrice(product.price) : "")), kind: "price" },
    { label: "التصنيف", values: selectedProducts.map((product) => product?.categoryLabel ?? "") },
    { label: "التوفر", values: selectedProducts.map((product) => product?.stock === "out" ? "غير متوفر" : product?.stock === "low" ? "كمية محدودة" : "متوفر الآن"), kind: "stock" },
    ...getSpecKeys(selectedProducts).map((label) => ({ label, values: selectedProducts.map((product) => product?.specs[label] ?? "—") })),
  ];

  const visibleRows = showDifferences ? rows.filter((row) => new Set(row.values).size > 1) : rows;

  return (
    <main id="main-content" className="compare-page">
      <section className="compare-hero">
        <div className="site-container compare-hero-inner">
          <div><span className="eyebrow">أداة القرار / ٠٢</span><h1>قارن بوضوح.<br /><em>اختر بثقة.</em></h1></div>
          <p>لا تعتمد على الذاكرة أو الانطباع الأول. ضع الخيارات أمامك، ودع الفروقات تتكلم.</p>
        </div>
      </section>

      {selectedProducts.length === 0 ? (
        <section className="compare-empty content-section">
          <div className="site-container">
            <div className="compare-empty-card">
              <span className="compare-empty-icon"><Scale size={26} aria-hidden="true" /></span>
              <span className="eyebrow">المقارنة فارغة</span>
              <h2>ابدأ من منتجين<br /><em>على الأقل.</em></h2>
              <p>اضغط «قارن» على أي بطاقة منتج. سنبقي اختياراتك هنا حتى تجد الإجابة التي تناسبك.</p>
              <Link className="button button-dark" href="/products"><span>تصفح المنتجات</span><ArrowLeft size={17} aria-hidden="true" /></Link>
            </div>
            <div className="compare-recommendations">
              <div className="mini-section-heading"><span className="eyebrow">ابدأ بهذه</span><h2>منتجات تستحق المقارنة.</h2></div>
              <div className="product-grid product-grid-compact">{recommendations.map((product) => <ProductCard key={product.id} product={product} />)}</div>
            </div>
          </div>
        </section>
      ) : (
        <section className="comparison-workspace content-section">
          <div className="site-container">
            <div className="comparison-toolbar">
              <div><span className="eyebrow">قائمة المقارنة</span><h2>{selectedProducts.length} منتجات مختارة</h2></div>
              <div className="comparison-toolbar-actions">
                <label className="difference-toggle"><input type="checkbox" checked={showDifferences} onChange={(event) => setShowDifferences(event.target.checked)} /><span className="toggle-track"><span /></span><span>الفروقات فقط</span></label>
                <button className="text-button danger-button" type="button" onClick={clearCompare}><Trash2 size={15} aria-hidden="true" /><span>مسح المقارنة</span></button>
              </div>
            </div>

            <div className="comparison-scroll" tabIndex={0} aria-label="جدول مقارنة المنتجات">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th className="comparison-label-cell"><span>المواصفة</span></th>
                    {selectedProducts.map((product) => product && (
                      <th className="comparison-product-cell" key={product.id}>
                        <div className="comparison-product-head">
                          <button type="button" className="comparison-remove" onClick={() => removeFromCompare(product.id)} aria-label={`إزالة ${product.name}`}><X size={14} aria-hidden="true" /></button>
                          <Link href={`/products/${product.slug}`} className="comparison-image"><Image src={product.image} alt="" fill sizes="220px" /></Link>
                          <span className="comparison-category">{product.categoryLabel}</span>
                          <Link href={`/products/${product.slug}`} className="comparison-product-name">{product.name}</Link>
                          <strong className="comparison-price">{formatPrice(product.price)}</strong>
                          <Link href={`/products/${product.slug}`} className="comparison-view-link">عرض المنتج <ArrowLeft size={14} aria-hidden="true" /></Link>
                        </div>
                      </th>
                    ))}
                    {selectedProducts.length < 4 && <th className="comparison-add-cell"><Link href="/products"><span><Plus size={20} aria-hidden="true" /></span><strong>أضف منتجاً</strong><small>للمقارنة</small></Link></th>}
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row) => {
                    const isDifferent = new Set(row.values).size > 1;
                    return (
                      <tr className={cx(isDifferent && "is-different")} key={row.label}>
                        <th className="comparison-label-cell" scope="row">{row.label}</th>
                        {row.values.map((value, index) => <td key={`${row.label}-${selectedProducts[index]?.id ?? index}`} className={cx(row.kind === "price" && "comparison-price-value", row.kind === "stock" && "comparison-stock-value", isDifferent && "comparison-difference-value")}><span>{value}</span>{isDifferent && row.kind !== "price" && row.kind !== "stock" && <Check size={14} aria-label="قيمة مختلفة" />}</td>)}
                        {selectedProducts.length < 4 && <td className="comparison-spacer-cell" aria-hidden="true" />}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="comparison-note"><Check size={16} aria-hidden="true" /><span>الفروقات المميزة تساعدك على قراءة الصورة كاملة، لكن القرار الأفضل دائماً هو الذي يناسب استخدامك.</span></div>

            <div className="comparison-after">
              <div><span className="eyebrow">هل تريد إضافة خيار آخر؟</span><h2>ما زال لديك مجال<br /><em>لمنتجين آخرين.</em></h2></div>
              <Link className="button button-outline" href="/products"><span>تصفح المزيد</span><ArrowLeft size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function getSpecKeys(selectedProducts: Array<ReturnType<typeof getProductById>>) {
  const keys: string[] = [];
  selectedProducts.forEach((product) => {
    if (!product) return;
    Object.keys(product.specs).forEach((key) => {
      if (!keys.includes(key)) keys.push(key);
    });
  });
  return keys;
}
