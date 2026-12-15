import { siteConfig } from "./config";
import type { Locale, LocalizedText } from "./types";

/**
 * Blog articles. Starter content written as general buying advice: edit it, add your own
 * articles (copy one object), or remove any. Keep claims general; product details belong on product pages.
 * `products` lists product slugs shown under the article.
 */
export interface BlogPost {
  slug: string;
  date: string;
  image: string;
  minutes: number;
  products: string[];
  title: LocalizedText;
  excerpt: LocalizedText;
  body: Record<Locale, { h?: string; p: string }[]>;
}

const d = siteConfig.deliveryDays;
const r = siteConfig.returnDays;

const posts: BlogPost[] = [
  {
    slug: "how-cash-on-delivery-works",
    date: "2026-12-10",
    image: "/images/hero/shopping.jpg",
    minutes: 3,
    products: ["wireless-earbuds-pro", "smart-watch-fit", "oud-royal-perfume"],
    title: { ar: "كيف يعمل الدفع عند الاستلام في TJ STORE؟", en: "How cash on delivery works at TJ STORE" },
    excerpt: {
      ar: "من الضغط على زر الطلب إلى وصول الطرد لباب بيتك: كل الخطوات بالتفصيل، وبدون بطاقة بنكية.",
      en: "From tapping the order button to the parcel at your door: every step explained, with no card needed.",
    },
    body: {
      ar: [
        { p: "الدفع عند الاستلام يعني أنك لا تدفع أي درهم قبل أن يصلك طلبك. هذه هي الطريقة الوحيدة للدفع في متجرنا، لأننا نريدك أن تطلب وأنت مرتاح." },
        { h: "1. اختر منتجك واملأ معلوماتك", p: "في صفحة المنتج تجد نموذج طلب سريع: الاسم، رقم الهاتف، المدينة والعنوان. يمكنك أيضًا إضافة عدة منتجات إلى السلة وإتمام الطلب مرة واحدة." },
        { h: "2. نتصل بك للتأكيد", p: "بعد إرسال الطلب يتصل بك فريقنا لتأكيد المنتج والمقاس أو اللون والعنوان. لا نشحن أي طلب قبل هذه المكالمة، لذلك تأكد أن رقم هاتفك صحيح." },
        { h: "3. الشحن والتوصيل", p: `بعد التأكيد نشحن طلبك، ويصلك عادة خلال ${d.min} إلى ${d.max} أيام عمل حسب مدينتك.` },
        { h: "4. تحقق ثم ادفع", p: "عندما يصل الموزع، تتأكد من أن الطرد مطابق لطلبك ثم تدفع له نقدًا." },
        { h: "وإذا لم يعجبك المنتج؟", p: `يمكنك طلب الاستبدال أو الإرجاع خلال ${r} أيام من الاستلام إذا كان المنتج في حالته الأصلية. التفاصيل في صفحة سياسة الاستبدال والإرجاع.` },
      ],
      en: [
        { p: "Cash on delivery means you don't pay a single dirham until your order arrives. It is the only payment method in our store, because we want you to order with peace of mind." },
        { h: "1. Pick your product and fill in your details", p: "Every product page has a quick order form: name, phone number, city and address. You can also add several products to your cart and check out once." },
        { h: "2. We call you to confirm", p: "After you order, our team calls you to confirm the product, size or color, and address. Nothing ships before that call, so make sure your phone number is correct." },
        { h: "3. Shipping and delivery", p: `Once confirmed, we ship your order. It usually arrives in ${d.min} to ${d.max} business days depending on your city.` },
        { h: "4. Check, then pay", p: "When the courier arrives, check that the parcel matches your order, then pay them in cash." },
        { h: "What if you don't like it?", p: `You can request an exchange or return within ${r} days of delivery if the item is in its original condition. See our exchange and return policy for details.` },
      ],
    },
  },
  {
    slug: "choose-a-perfume-that-lasts",
    date: "2026-12-06",
    image: "/images/products/oud-1.jpg",
    minutes: 4,
    products: ["oud-royal-perfume", "rose-musk-perfume"],
    title: { ar: "كيف تختار عطرًا يدوم طوال اليوم؟", en: "How to choose a perfume that lasts all day" },
    excerpt: {
      ar: "تركيز العطر، طريقة وضعه وكيفية تخزينه: ثلاثة أشياء تصنع الفرق بين عطر يختفي بعد ساعة وعطر يرافقك طوال اليوم.",
      en: "Concentration, how you apply it and how you store it: three things that decide whether a scent fades in an hour or stays all day.",
    },
    body: {
      ar: [
        { h: "اعرف تركيز العطر", p: "كلما ارتفعت نسبة الزيوت العطرية دام العطر أطول. ماء العطر (Eau de Parfum) يدوم عادة أكثر من ماء التواليت (Eau de Toilette)، والعطور الشرقية مثل العود والعنبر تميل للثبات أكثر من العطور الخفيفة والحمضية." },
        { h: "ضعه على نقاط النبض", p: "رش العطر على المعصمين وخلف الأذنين وأسفل الرقبة، حيث حرارة الجسم تساعد على انتشاره. لا تفرك المعصمين ببعضهما، فذلك يكسر النوتات العليا بسرعة." },
        { h: "بشرة مرطبة تحفظ العطر", p: "العطر يثبت أكثر على البشرة المرطبة. ضعه بعد الاستحمام ووضع مرطب بدون رائحة." },
        { h: "خزّنه بعيدًا عن الحرارة والضوء", p: "الحرارة وأشعة الشمس تغير رائحة العطر مع الوقت. احفظ الزجاجة في علبتها وفي مكان بارد، وليس في السيارة أو قرب النافذة." },
        { h: "جربه على بشرتك", p: "نفس العطر يختلف من شخص لآخر. انتظر نصف ساعة بعد التجربة قبل أن تحكم، لأن النوتات الأساسية تظهر بعد تبخر النوتات الأولى." },
      ],
      en: [
        { h: "Know the concentration", p: "The more perfume oil, the longer a scent lasts. Eau de Parfum usually lasts longer than Eau de Toilette, and oriental scents like oud and amber tend to last longer than light, citrus ones." },
        { h: "Apply it to pulse points", p: "Spray on your wrists, behind your ears and at the base of your neck, where body heat helps it spread. Don't rub your wrists together; it breaks down the top notes faster." },
        { h: "Moisturized skin holds scent", p: "Perfume lasts longer on moisturized skin. Apply it after a shower and an unscented moisturizer." },
        { h: "Store it away from heat and light", p: "Heat and sunlight change a perfume over time. Keep the bottle in its box somewhere cool, not in the car or by a window." },
        { h: "Test it on your own skin", p: "The same perfume smells different on different people. Wait half an hour before deciding, since the base notes only appear once the top notes fade." },
      ],
    },
  },
  {
    slug: "wireless-earbuds-buying-guide",
    date: "2026-12-02",
    image: "/images/products/earbuds-1.jpg",
    minutes: 4,
    products: ["wireless-earbuds-pro", "wireless-headphones", "smart-watch-fit"],
    title: { ar: "دليل اختيار السماعات اللاسلكية", en: "A buying guide for wireless earbuds" },
    excerpt: {
      ar: "سماعات داخل الأذن أم فوق الرأس؟ عزل الضوضاء أم لا؟ خمسة أسئلة تساعدك تختار السماعة المناسبة لاستعمالك.",
      en: "In-ear or over-ear? Noise cancelling or not? Five questions to help you pick the right pair for how you listen.",
    },
    body: {
      ar: [
        { h: "أين ستستعملها أكثر؟", p: "للرياضة والتنقل اليومي، السماعات الصغيرة داخل الأذن عملية وخفيفة. للعمل أو الاستماع الطويل في البيت، السماعات فوق الرأس مريحة أكثر وتعطي صوتًا أوسع." },
        { h: "عزل الضوضاء", p: "خاصية عزل الضوضاء النشط تخفف صوت المحركات والشارع، وهي مفيدة في المواصلات والأماكن المزدحمة. إذا كنت تحتاج سماع ما حولك، ابحث عن وضع الصوت المحيط." },
        { h: "عمر البطارية", p: "انتبه لمدة تشغيل السماعة نفسها، ولعدد مرات الشحن الإضافية التي توفرها علبة الشحن. هذا ما يحدد كم مرة ستحتاج للشحن في الأسبوع." },
        { h: "الراحة والمقاس", p: "السماعة المريحة هي التي ستستعملها فعلًا. الأطراف السيليكونية بمقاسات متعددة تساعد على ثبات السماعة وتحسين العزل." },
        { h: "المكالمات", p: "إذا كنت تجري مكالمات كثيرة، اختر سماعة بميكروفونات مخصصة للمكالمات حتى يسمعك الطرف الآخر بوضوح." },
      ],
      en: [
        { h: "Where will you use them most?", p: "For sport and daily commuting, small in-ear buds are practical and light. For work or long listening at home, over-ear headphones are more comfortable and sound more spacious." },
        { h: "Noise cancelling", p: "Active noise cancelling reduces engine and street noise, which helps on transport and in busy places. If you need to hear your surroundings, look for an ambient or transparency mode." },
        { h: "Battery life", p: "Check both the playback time of the earbuds and how many extra charges the case holds. Together they decide how often you'll charge each week." },
        { h: "Comfort and fit", p: "The most comfortable pair is the one you'll actually wear. Silicone tips in several sizes keep earbuds in place and improve isolation." },
        { h: "Calls", p: "If you take a lot of calls, choose a pair with dedicated call microphones so people hear you clearly." },
      ],
    },
  },
  {
    slug: "small-touches-to-refresh-your-home",
    date: "2026-11-28",
    image: "/images/hero/home.jpg",
    minutes: 3,
    products: ["modern-table-lamp", "ceramic-vase-set", "portable-blender"],
    title: { ar: "لمسات بسيطة تجدد بيتك بدون تكلفة كبيرة", en: "Small touches that refresh your home on a budget" },
    excerpt: {
      ar: "إضاءة دافئة، قطع ديكور قليلة ومختارة، وترتيب ذكي: أفكار سهلة تغير إحساس الغرفة في يوم واحد.",
      en: "Warm lighting, a few well-chosen pieces and smart tidying: easy ideas that change how a room feels in a day.",
    },
    body: {
      ar: [
        { h: "ابدأ بالإضاءة", p: "مصباح طاولة بضوء دافئ في زاوية الصالون أو بجانب السرير يغير جو الغرفة في المساء أكثر من أي قطعة أخرى. الضوء الأصفر الدافئ يعطي إحساسًا بالراحة." },
        { h: "قليل من الديكور يكفي", p: "بدل ملء الرفوف، اختر قطعتين أو ثلاثًا بألوان متناسقة، مثل مزهريات سيراميك بأحجام مختلفة، وضعها معًا في مكان واحد." },
        { h: "أضف لمسة نباتية", p: "أغصان جافة أو نبتة صغيرة في مزهرية تضيف حياة للمكان، ولا تحتاج عناية كبيرة." },
        { h: "رتب قبل أن تشتري", p: "أحيانًا يكفي إخلاء سطح الطاولة وإعادة ترتيب الأثاث لتشعر أن الغرفة جديدة. بعدها ستعرف بالضبط ما ينقصها." },
      ],
      en: [
        { h: "Start with lighting", p: "A warm table lamp in a living-room corner or by the bed changes a room's evening mood more than any other piece. Warm yellow light feels relaxing." },
        { h: "A little decor goes a long way", p: "Instead of filling every shelf, choose two or three pieces in matching tones, like ceramic vases in different sizes, and group them together." },
        { h: "Add something green", p: "Dried branches or a small plant in a vase bring a room to life and need very little care." },
        { h: "Tidy before you buy", p: "Sometimes clearing a tabletop and moving furniture is enough to make a room feel new. Then you'll know exactly what it is missing." },
      ],
    },
  },
];

export function getPosts(): BlogPost[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** "10 Dec 2026" / "10 ديسمبر 2026", deterministic on server and client. */
export function formatDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = {
    ar: ["يناير", "فبراير", "مارس", "أبريل", "ماي", "يونيو", "يوليوز", "غشت", "شتنبر", "أكتوبر", "نونبر", "دجنبر"],
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  };
  return `${d} ${months[locale][m - 1]} ${y}`;
}
