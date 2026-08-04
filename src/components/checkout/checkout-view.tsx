"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, Check, ChevronRight, CreditCard, LockKeyhole, MapPin, Store, Truck } from "lucide-react";
import { getProductById } from "@/data/products";
import { useStore } from "@/context/store-context";
import { formatPrice, cx } from "@/lib/utils";

export function CheckoutView() {
  const { cart, cartSubtotal } = useStore();
  const [fulfillment, setFulfillment] = useState<"shipping" | "pickup">("shipping");
  const [placed, setPlaced] = useState(false);
  const [payment, setPayment] = useState("card");
  const shipping = fulfillment === "shipping" && cartSubtotal < 20000 ? 250 : 0;
  const total = cartSubtotal + shipping;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPlaced(true);
  };

  if (placed) {
    return (
      <main id="main-content" className="checkout-page checkout-success-page">
        <div className="site-container">
          <div className="checkout-success-card">
            <span className="success-check"><Check size={28} aria-hidden="true" /></span>
            <span className="eyebrow">تم استلام طلبك</span>
            <h1>شكراً لاختيارك<br /><em>نواة.</em></h1>
            <p>رقم طلبك <strong>نواة-٢٦٠٨٤</strong>. بعتنا لك التفاصيل على الإيميل، وهنكلمك قبل ما الطلب يخرج للشحن.</p>
            <div className="success-details"><div><span>موعد التجهيز</span><strong>{fulfillment === "shipping" ? "خلال ٢٤ ساعة" : "النهارده بعد الساعة ٤"}</strong></div><div><span>طريقة الاستلام</span><strong>{fulfillment === "shipping" ? "توصيل للعنوان" : "استلام من القاهرة الجديدة"}</strong></div></div>
            <Link className="button button-dark" href="/products"><span>العودة للتسوق</span><ArrowLeft size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return <main id="main-content" className="checkout-page"><div className="site-container"><div className="state-card checkout-empty"><span className="eyebrow">مفيش طلب لسه</span><h1>سلتك فاضية.</h1><p>اختار المنتج الأول وبعدها ارجع هنا عشان تكمل الطلب.</p><Link className="button button-dark" href="/products">شوف المنتجات <ArrowLeft size={17} aria-hidden="true" /></Link></div></div></main>;
  }

  return (
    <main id="main-content" className="checkout-page">
      <div className="checkout-header"><div className="site-container checkout-header-inner"><Link className="checkout-brand" href="/">نواة<span>.</span></Link><div className="checkout-steps"><span className="is-active">١ السلة</span><ChevronRight size={14} aria-hidden="true" /><span className="is-active">٢ التفاصيل</span><ChevronRight size={14} aria-hidden="true" /><span>٣ التأكيد</span></div><span className="checkout-secure"><LockKeyhole size={15} aria-hidden="true" /> دفع آمن</span></div></div>
      <div className="site-container checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-form-heading"><span className="eyebrow">فاضل شوية بيانات</span><h1>نوصّل لك فين؟</h1><p>هنطلب بس المعلومات اللي محتاجينها عشان الطلب يوصل صح.</p></div>
          <fieldset className="checkout-fieldset"><legend>بيانات التواصل</legend><div className="form-grid"><label><span>الاسم الأول</span><input required placeholder="مثال: محمد" /></label><label><span>اسم العائلة</span><input required placeholder="مثال: حسن" /></label><label className="full-field"><span>البريد الإلكتروني</span><input required type="email" placeholder="بريدك الإلكتروني" dir="rtl" /></label><label className="full-field"><span>رقم الموبايل</span><input required type="tel" placeholder="٠١٠٠ ٠٠٠ ٠٠٠٠" /></label></div></fieldset>
          <fieldset className="checkout-fieldset"><legend>طريقة الاستلام</legend><div className="checkout-fulfillment"><button className={cx(fulfillment === "shipping" && "is-selected")} type="button" onClick={() => setFulfillment("shipping")}><Truck size={20} aria-hidden="true" /><span><strong>توصيل للعنوان</strong><small>القاهرة والجيزة خلال ١–٢ يوم، وباقي المحافظات خلال ٢–٤ أيام</small></span><i>{cartSubtotal >= 20000 ? "مجاني" : formatPrice(250)}</i></button><button className={cx(fulfillment === "pickup" && "is-selected")} type="button" onClick={() => setFulfillment("pickup")}><Store size={20} aria-hidden="true" /><span><strong>استلام من الفرع</strong><small>نواة — شارع التسعين، القاهرة الجديدة</small></span><i>مجاني</i></button></div>{fulfillment === "shipping" ? <div className="form-grid address-grid"><label className="full-field"><span>العنوان بالتفصيل</span><input required placeholder="الشارع، رقم العمارة، الدور والشقة" /></label><label><span>المحافظة</span><input required placeholder="القاهرة" /></label><label><span>المنطقة</span><input required placeholder="مدينة نصر" /></label></div> : <div className="pickup-note"><MapPin size={18} aria-hidden="true" /><span>هنبعت لك رسالة أول ما طلبك يجهز. خليك محتفظ برقم الطلب وقت الاستلام.</span></div>}</fieldset>
          <fieldset className="checkout-fieldset"><legend>طريقة الدفع</legend><div className="payment-options"><button className={cx(payment === "card" && "is-selected")} type="button" onClick={() => setPayment("card")}><CreditCard size={19} aria-hidden="true" /><span>بطاقة بنكية</span><small>ميزة · فيزا · ماستركارد</small></button><button className={cx(payment === "later" && "is-selected")} type="button" onClick={() => setPayment("later")}><span className="cash-icon">ج.م</span><span>الدفع عند الاستلام</span><small>متاح للاستلام من الفرع</small></button></div>{payment === "card" ? <div className="form-grid card-grid"><label className="full-field"><span>رقم البطاقة</span><input required placeholder="١٢٣٤  ٥٦٧٨  ٩٠١٢  ٣٤٥٦" inputMode="numeric" dir="ltr" /></label><label><span>تاريخ الانتهاء</span><input required placeholder="٠٨ / ٢٨" dir="ltr" /></label><label><span>رمز الأمان</span><input required placeholder="١٢٣" dir="ltr" /></label></div> : <div className="pickup-note"><Check size={18} aria-hidden="true" /><span>هنأكد معاك المبلغ وطريقة الدفع قبل ما تستلم طلبك من الفرع.</span></div>}</fieldset>
          <label className="terms-check"><input type="checkbox" required /><span>أوافق على <Link href="/support#terms">الشروط والأحكام</Link> وسياسة الإرجاع.</span></label>
          <button className="button button-dark checkout-submit" type="submit"><span>تأكيد الطلب — {formatPrice(total)}</span><ArrowLeft size={17} aria-hidden="true" /></button>
          <p className="checkout-placeholder-note"><LockKeyhole size={14} aria-hidden="true" /> هذه واجهة تجريبية — لن يتم خصم أي مبلغ.</p>
        </form>

        <aside className="checkout-order" aria-label="ملخص الطلب"><div className="checkout-order-heading"><span className="eyebrow">طلبك</span><span>{cart.length} منتجات</span></div><div className="checkout-order-items">{cart.map((line) => { const product = getProductById(line.productId); if (!product) return null; return <div className="checkout-order-item" key={line.productId}><div className="checkout-order-image"><Image src={product.image} alt="" fill sizes="76px" /></div><div><strong>{product.shortName}</strong><span>الكمية: {line.quantity}</span></div><b>{formatPrice(product.price * line.quantity)}</b></div>; })}</div><div className="checkout-order-lines"><div><span>المجموع الفرعي</span><strong>{formatPrice(cartSubtotal)}</strong></div><div><span>الشحن</span><strong>{shipping === 0 ? "مجاني" : formatPrice(shipping)}</strong></div></div><div className="checkout-order-total"><span>الإجمالي</span><strong>{formatPrice(total)}</strong></div><div className="checkout-order-trust"><Check size={16} aria-hidden="true" /><span>ضمان نواة يشمل كل جهاز ومكوّن.</span></div></aside>
      </div>
    </main>
  );
}
