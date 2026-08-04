"use client";

import { FormEvent, useState } from "react";
import { ArrowLeft, Check, ChevronDown, MessageCircle, Send, Wrench } from "lucide-react";

const faqs = [
  { question: "الطلب بياخد وقت قد إيه عشان يجهز؟", answer: "المنتجات الجاهزة بنجهزها خلال ٢٤ ساعة عمل. التجميعات المخصصة بتاخد غالباً من ٣ لـ ٥ أيام، وهنقول لك وصلنا لفين أول بأول." },
  { question: "هل ينفع أستلم طلبي بنفسي؟", answer: "طبعاً. اختار الاستلام من الفرع وقت الدفع، وهنبعت لك رسالة أول ما الطلب يجهز من فرع القاهرة الجديدة." },
  { question: "أعرف منين إن المواصفات مناسبة ليا؟", answer: "ابدأ بالاستخدام والميزانية، وبعدها استخدم الفلاتر والمقارنة. ولو لسه محتار، ابعت لنا وهيرد عليك حد فاهم مش رسالة جاهزة." },
  { question: "ينفع أرجّع المنتج؟", answer: "ينفع ترجع المنتج غير المستخدم خلال ١٤ يوم من الاستلام. التجميعات المخصصة ليها شروط بنوضحها لك قبل تأكيد الطلب." },
];

export function SupportView() {
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main id="main-content" className="support-page">
      <section className="support-hero"><div className="site-container support-hero-inner"><div><span className="eyebrow">إحنا معاك</span><h1>اسأل براحتك.<br /><em>وهنرد بوضوح.</em></h1></div><p>مفيش سؤال صغير لما تكون بتختار جهاز هتقضي معاه وقت كبير كل يوم.</p></div></section>
      <section className="support-content content-section"><div className="site-container support-grid"><div className="faq-column"><div className="section-heading"><div><span className="eyebrow">أسئلة متكررة</span><h2>قبل أن تكتب لنا.</h2></div></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? "is-open" : ""}`} key={faq.question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>{faq.question}</span><ChevronDown size={18} aria-hidden="true" /></button>{openFaq === index && <p>{faq.answer}</p>}</div>)}</div></div><div className="support-form-column"><div className="support-form-card"><span className="support-form-icon"><MessageCircle size={22} aria-hidden="true" /></span>{submitted ? <div className="support-success" role="status"><Check size={24} aria-hidden="true" /><span className="eyebrow">وصلت رسالتك</span><h2>نعود إليك<br /><em>قريباً.</em></h2><p>شكراً لثقتك. سيرد عليك أحد أفراد فريق نواة خلال يوم عمل.</p><button className="button button-outline" type="button" onClick={() => setSubmitted(false)}>إرسال رسالة أخرى</button></div> : <><span className="eyebrow">تواصل مباشر</span><h2>قل لنا<br /><em>ما تحتاج.</em></h2><form className="support-form" onSubmit={handleSubmit}><label><span>اسمك</span><input required placeholder="كيف نناديك؟" /></label><label><span>بريدك الإلكتروني</span><input required type="email" placeholder="بريدك الإلكتروني" /></label><label><span>رسالتك</span><textarea required rows={4} placeholder="اكتب التفاصيل هنا..." /></label><button className="button button-dark" type="submit"><span>إرسال الرسالة</span><Send size={16} aria-hidden="true" /></button></form></>}</div></div></div></section>
      <section className="support-contact-strip"><div className="site-container"><div><Wrench size={19} aria-hidden="true" /><span><strong>محتاج مساعدة تقنية بسرعة؟</strong><small>فريق نواة موجود من السبت للخميس، ١٠ ص — ٨ م</small></span></div><a href="tel:+201000000000">٠١٠٠ ٠٠٠ ٠٠٠٠ <ArrowLeft size={16} aria-hidden="true" /></a></div></section>
    </main>
  );
}
