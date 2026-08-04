"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Scale, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { getProductById } from "@/data/products";
import { useStore } from "@/context/store-context";
import { cx } from "@/lib/utils";

export function CompareTray() {
  const pathname = usePathname();
  const { compareIds, removeFromCompare } = useStore();

  if (compareIds.length === 0 || pathname === "/compare") return null;

  const selected = compareIds.map(getProductById).filter(Boolean);

  return (
    <aside className="compare-tray" aria-label="شريط مقارنة المنتجات">
      <div className="site-container compare-tray-inner">
        <div className="compare-tray-label">
          <span className="compare-tray-icon"><Scale size={17} aria-hidden="true" /></span>
          <div>
            <strong>مقارنة المنتجات</strong>
            <span>{compareIds.length} من ٤ منتجات</span>
          </div>
        </div>
        <div className="compare-tray-items">
          {selected.map((product) => product && (
            <div className="compare-tray-item" key={product.id}>
              <Image src={product.image} alt="" width={42} height={42} />
              <span>{product.shortName}</span>
              <button type="button" onClick={() => removeFromCompare(product.id)} aria-label={`إزالة ${product.name} من المقارنة`}>
                <X size={13} aria-hidden="true" />
              </button>
            </div>
          ))}
          {Array.from({ length: 4 - selected.length }).map((_, index) => (
            <div className="compare-tray-empty" key={`empty-${index}`} aria-hidden="true">+</div>
          ))}
        </div>
        <Link className={cx("button button-dark compare-tray-cta", compareIds.length < 2 && "is-disabled")} href={compareIds.length >= 2 ? "/compare" : "#compare-hint"}>
          <span>ابدأ المقارنة</span>
          <ArrowLeft size={16} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
