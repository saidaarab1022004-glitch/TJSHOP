import { siteConfig } from "./config";
import type { Locale } from "./types";

/**
 * Text for the FAQ, about and policy pages. Review these with your own details
 * (business name, address, exact delivery and return terms) before going live.
 */
const d = siteConfig.deliveryDays;
const r = siteConfig.returnDays;
const free = siteConfig.freeShippingThreshold;
const fee = siteConfig.shippingFee;

export const faq: Record<Locale, { q: string; a: string }[]> = {
  ar: [
    { q: "كيف أدفع ثمن الطلب؟", a: "الدفع يكون نقدًا عند الاستلام. لا تحتاج لبطاقة بنكية، وتدفع للموزع عندما يصلك الطلب." },
    { q: "كم يستغرق التوصيل؟", a: `التوصيل يستغرق عادة من ${d.min} إلى ${d.max} أيام عمل حسب مدينتك، بعد تأكيد الطلب هاتفيًا.` },
    { q: "كم ثمن الشحن؟", a: `الشحن مجاني للطلبات التي تساوي أو تفوق ${free} درهم. للطلبات الأقل، ثمن الشحن ${fee} درهم.` },
    { q: "هل توصلون لجميع المدن؟", a: "نعم، نوصل لجميع المدن المغربية." },
    { q: "كيف أعرف أن طلبي تم تسجيله؟", a: "بعد إرسال الطلب تظهر لك صفحة التأكيد مع رقم الطلب، ثم نتصل بك لتأكيده قبل الشحن." },
    { q: "هل يمكنني فحص المنتج قبل الدفع؟", a: "يمكنك التأكد من مطابقة الطرد لطلبك عند الاستلام قبل الدفع." },
    { q: "ماذا لو لم يعجبني المنتج؟", a: `يمكنك طلب الاستبدال أو الإرجاع خلال ${r} أيام من الاستلام إذا كان المنتج في حالته الأصلية. راجع سياسة الاستبدال والإرجاع.` },
    { q: "كيف ألغي طلبي؟", a: "تواصل معنا قبل شحن الطلب أو أخبرنا عند مكالمة التأكيد وسنلغيه دون أي تكلفة." },
  ],
  en: [
    { q: "How do I pay?", a: "You pay cash on delivery. No card is needed; you pay the courier when your order arrives." },
    { q: "How long does delivery take?", a: `Delivery usually takes ${d.min} to ${d.max} business days depending on your city, after we confirm your order by phone.` },
    { q: "How much is shipping?", a: `Shipping is free on orders of ${free} MAD or more. Below that, shipping costs ${fee} MAD.` },
    { q: "Do you deliver to every city?", a: "Yes, we deliver to every city in Morocco." },
    { q: "How do I know my order went through?", a: "After you place your order you'll see a confirmation page with your order number, and we'll call you to confirm before shipping." },
    { q: "Can I check the product before paying?", a: "You can check that the parcel matches your order on delivery before paying." },
    { q: "What if I don't like the product?", a: `You can request an exchange or return within ${r} days of delivery if the item is in its original condition. See our exchange and return policy.` },
    { q: "How do I cancel my order?", a: "Contact us before your order ships, or tell us during the confirmation call, and we'll cancel it at no cost." },
  ],
};

export const about: Record<Locale, { title: string; intro: string; sections: { h: string; p: string }[] }> = {
  ar: {
    title: "من نحن",
    intro: "TJ STORE متجر إلكتروني مغربي هدفه بسيط: نوفر لك منتجات مختارة بعناية، بجودة عالية وأسعار معقولة، وتوصلك لباب بيتك وتدفع عند الاستلام.",
    sections: [
      { h: "لماذا الدفع عند الاستلام؟", p: "لأن الثقة تُبنى بالأفعال. لا تدفع شيئًا قبل أن يصلك الطلب وتتأكد منه بنفسك." },
      { h: "كيف نختار منتجاتنا", p: "نختار المنتجات التي نرى أنها تستحق ثمنها: مفيدة في الحياة اليومية، بجودة جيدة، وبسعر عادل." },
      { h: "خدمة قريبة منك", p: "نتصل بكل زبون لتأكيد طلبه، ونبقى متاحين للرد على أسئلتك قبل الطلب وبعده." },
    ],
  },
  en: {
    title: "About us",
    intro: "TJ STORE is a Moroccan online store with a simple goal: bring you hand-picked products of good quality at fair prices, delivered to your door, with cash on delivery.",
    sections: [
      { h: "Why cash on delivery?", p: "Trust is earned. You pay nothing until your order arrives and you've seen it yourself." },
      { h: "How we choose products", p: "We pick products we think are worth their price: useful in daily life, well made, and fairly priced." },
      { h: "Service close to you", p: "We call every customer to confirm their order, and we're here to answer your questions before and after you buy." },
    ],
  },
};

type Policy = { title: string; updated: string; sections: { h: string; p: string }[] };
export type PolicyId = "privacy" | "terms" | "refund";

export const policies: Record<PolicyId, Record<Locale, Policy>> = {
  privacy: {
    ar: {
      title: "سياسة الخصوصية",
      updated: "آخر تحديث: ديسمبر 2026",
      sections: [
        { h: "المعلومات التي نجمعها", p: "عند الطلب نجمع اسمك ورقم هاتفك ومدينتك وعنوانك وملاحظاتك. عند الاشتراك في النشرة نجمع بريدك الإلكتروني. عند مراسلتنا نجمع ما تكتبه في الرسالة." },
        { h: "كيف نستعمل معلوماتك", p: "نستعمل معلوماتك فقط لتأكيد طلبك وتوصيله، وللرد على رسائلك، ولإرسال العروض إذا اشتركت في النشرة." },
        { h: "مشاركة المعلومات", p: "لا نبيع معلوماتك. نشارك فقط ما يلزم مع شركة التوصيل (الاسم، الهاتف، العنوان) لإيصال طلبك." },
        { h: "التخزين المحلي", p: "يحفظ الموقع محتوى سلتك واختيار اللغة والوضع الليلي في متصفحك لتسهيل التصفح." },
        { h: "حقوقك", p: "طبقًا للقانون 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي، يحق لك الاطلاع على معلوماتك وتصحيحها أو طلب حذفها بالتواصل معنا عبر صفحة اتصل بنا." },
      ],
    },
    en: {
      title: "Privacy policy",
      updated: "Last updated: December 2026",
      sections: [
        { h: "What we collect", p: "When you order we collect your name, phone number, city, address and notes. When you subscribe we collect your email. When you contact us we collect what you write." },
        { h: "How we use it", p: "We use your information only to confirm and deliver your order, reply to your messages, and send offers if you subscribed." },
        { h: "Sharing", p: "We don't sell your information. We share only what's needed with the delivery company (name, phone, address) to deliver your order." },
        { h: "Local storage", p: "The site saves your cart, language and dark-mode choice in your browser to make browsing easier." },
        { h: "Your rights", p: "Under Moroccan Law 09-08 on the protection of personal data, you may access, correct or ask us to delete your information by contacting us through the contact page." },
      ],
    },
  },
  terms: {
    ar: {
      title: "شروط الاستخدام",
      updated: "آخر تحديث: ديسمبر 2026",
      sections: [
        { h: "الطلبات", p: "يعتبر الطلب مؤكدًا بعد مكالمة التأكيد الهاتفية. يحق لنا رفض أو إلغاء طلب في حالة معلومات غير صحيحة أو نفاذ المخزون، مع إخبارك بذلك." },
        { h: "الأسعار", p: "الأسعار معروضة بالدرهم المغربي وتشمل الضرائب. ثمن الشحن يظهر في السلة قبل تأكيد الطلب." },
        { h: "الدفع", p: "الدفع يكون نقدًا عند الاستلام فقط." },
        { h: "التوصيل", p: `مدة التوصيل التقديرية من ${d.min} إلى ${d.max} أيام عمل. قد تتأخر في حالات استثنائية خارجة عن إرادتنا، وسنخبرك بذلك.` },
        { h: "صور المنتجات", p: "نحرص على أن تكون الصور والأوصاف دقيقة، لكن قد تختلف الألوان قليلًا حسب شاشتك." },
      ],
    },
    en: {
      title: "Terms of use",
      updated: "Last updated: December 2026",
      sections: [
        { h: "Orders", p: "An order is confirmed after our confirmation phone call. We may decline or cancel an order if details are incorrect or an item is out of stock, and we'll let you know." },
        { h: "Prices", p: "Prices are in Moroccan dirhams and include taxes. Shipping is shown in the cart before you place your order." },
        { h: "Payment", p: "Payment is cash on delivery only." },
        { h: "Delivery", p: `Estimated delivery is ${d.min} to ${d.max} business days. Exceptional delays beyond our control can happen, and we'll keep you informed.` },
        { h: "Product images", p: "We work to keep images and descriptions accurate, but colors may vary slightly by screen." },
      ],
    },
  },
  refund: {
    ar: {
      title: "سياسة الاستبدال والإرجاع",
      updated: "آخر تحديث: ديسمبر 2026",
      sections: [
        { h: "مدة الإرجاع", p: `يمكنك طلب الاستبدال أو الإرجاع خلال ${r} أيام من تاريخ الاستلام.` },
        { h: "الشروط", p: "يجب أن يكون المنتج في حالته الأصلية، غير مستعمل، وفي تغليفه الأصلي. لأسباب صحية، لا تُرجع العطور ومنتجات التجميل بعد فتحها." },
        { h: "منتج معيب أو خاطئ", p: "إذا وصلك منتج معيب أو مختلف عن طلبك، نتكفل بالاستبدال وتكاليف الشحن كاملة." },
        { h: "طريقة الطلب", p: "تواصل معنا عبر صفحة اتصل بنا مع رقم الطلب وسبب الإرجاع، وسنرتب معك استلام المنتج." },
        { h: "استرجاع المبلغ", p: "بعد استلام المنتج وفحصه، نرجع لك المبلغ خلال 7 أيام بالطريقة التي نتفق عليها معك." },
      ],
    },
    en: {
      title: "Exchange & return policy",
      updated: "Last updated: December 2026",
      sections: [
        { h: "Return window", p: `You can request an exchange or return within ${r} days of delivery.` },
        { h: "Conditions", p: "Items must be in original condition, unused, and in their original packaging. For hygiene reasons, perfumes and beauty products can't be returned once opened." },
        { h: "Defective or wrong item", p: "If you receive a defective item or the wrong one, we cover the exchange and all shipping costs." },
        { h: "How to request", p: "Contact us through the contact page with your order number and reason, and we'll arrange pickup." },
        { h: "Refunds", p: "Once we receive and check the item, we refund you within 7 days by a method we agree with you." },
      ],
    },
  },
};
