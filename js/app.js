/* ============================================================
   RAED TRADING — Store Logic
   ⚠️  IMPORTANT: ضع رقم الواتساب الحقيقي مكان الرقم التجريبي
   ============================================================ */
const CONFIG = {
  WHATSAPP: '96170000000', // ← رقم واتساب الرائد للتجارة (بصيغة دولية بدون +)
  INSTAGRAM: 'https://www.instagram.com/al.raed.trading',
};

/* ---------------- Brands & Categories ---------------- */
const BRANDS = [
  { name: 'TOPS',       ar: 'توبس',      c1: '#4a2408', c2: '#c9a24b' },
  { name: 'BONO',       ar: 'بونو',      c1: '#6b3410', c2: '#e0a458' },
  { name: 'MIXY',       ar: 'ميكسي',     c1: '#c75b12', c2: '#ffb347' },
  { name: 'MARSHZONE',  ar: 'مارش زون',  c1: '#b04a78', c2: '#f4a9c8' },
  { name: 'DIPPO',      ar: 'ديبو',      c1: '#1c1c3a', c2: '#5b5bd6' },
];
const CATS = [
  { id: 'chocolate',   ar: 'شوكولا',    en: 'Chocolate' },
  { id: 'pretzel',     ar: 'بريتزل',    en: 'Pretzels' },
  { id: 'marshmallow', ar: 'مارشميلو',  en: 'Marshmallow' },
  { id: 'candy',       ar: 'حلويات وهدايا', en: 'Candy & Gifts' },
];
const brandOf = n => BRANDS.find(b => b.name === n);
const catName = id => (CATS.find(c => c.id === id) || {})[state.lang] || id;

/* ---------------- Products (Wholesale Catalog) ---------------- */
const PRODUCTS = [
  { id:1,  brand:'TOPS', cat:'chocolate', price:18.50, old:22.00, unit:'كرتونة 24 × 100غ', unitEn:'Carton 24 × 100g', moq:2, weight:'100g', stock:true, rating:4.9, reviews:212, badge:'best',
    nameAr:'شوكولا داكنة بدون سكر مضاف', nameEn:'Dark Chocolate — No Added Sugar',
    descAr:'شوكولا داكنة فاخرة بدون سكر مضاف — الطعم الغني نفسه، مثالية للدايت وللزبائن الواعيين صحياً.', descEn:'Premium dark chocolate with no added sugar — the same rich taste, perfect for diet-conscious customers.' },
  { id:2,  brand:'TOPS', cat:'chocolate', price:16.00, old:null, unit:'كرتونة 24 × 100غ', unitEn:'Carton 24 × 100g', moq:2, weight:'100g', stock:true, rating:4.8, reviews:167, badge:'new',
    nameAr:'شوكولا بالحليب الفاخرة', nameEn:'Premium Milk Chocolate',
    descAr:'شوكولا بالحليب كريمية القوام بطعم متوازن — من أكثر الأصناف طلباً في السوبرماركتات.', descEn:'Creamy milk chocolate with a balanced taste — one of the best-selling items in supermarkets.' },
  { id:3,  brand:'TOPS', cat:'chocolate', price:24.00, old:null, unit:'كيس 5 كغ', unitEn:'Bag 5 kg', moq:1, weight:'5kg', stock:true, rating:4.7, reviews:98, badge:null,
    nameAr:'قطع شوكولا للوصفات والحلويات', nameEn:'Baking Chocolate Chunks',
    descAr:'قطع شوكولا احترافية للوصفات والحلويات والكيك — تذوب بسلاسة وتعطي طعماً غنياً.', descEn:'Professional chocolate chunks for recipes, desserts and cakes — melts smoothly with a rich taste.' },
  { id:4,  brand:'TOPS', cat:'candy', price:32.00, old:38.00, unit:'علبة هدايا 12 قطعة', unitEn:'Gift box 12 pcs', moq:1, weight:'450g', stock:true, rating:4.9, reviews:143, badge:'offer', seasonal:true,
    nameAr:'علبة هدايا شوكولا مشكّلة', nameEn:'Assorted Chocolate Gift Box',
    descAr:'علبة هدايا أنيقة بتشكيلة شوكولا فاخرة — مثالية للأعياد والمناسبات والهدايا الراقية.', descEn:'Elegant gift box with assorted premium chocolates — perfect for holidays and special occasions.' },
  { id:5,  brand:'BONO', cat:'chocolate', price:15.50, old:null, unit:'كرتونة 24 × 100غ', unitEn:'Carton 24 × 100g', moq:2, weight:'100g', stock:true, rating:4.8, reviews:189, badge:'best',
    nameAr:'شوكولا بالبندق المحمّص', nameEn:'Chocolate with Roasted Hazelnut',
    descAr:'جودة بتستاهل! شوكولا بالبندق المحمّص بطعم غني وقوام مثالي — اختيار الزبائن الأول.', descEn:'Quality worth it! Chocolate with roasted hazelnut — rich taste and perfect texture, customers\u2019 first choice.' },
  { id:6,  brand:'BONO', cat:'chocolate', price:16.50, old:null, unit:'كرتونة 24 × 100غ', unitEn:'Carton 24 × 100g', moq:2, weight:'100g', stock:true, rating:4.7, reviews:121, badge:null,
    nameAr:'شوكولا باللوز الكامل', nameEn:'Chocolate with Whole Almond',
    descAr:'ألواح شوكولا باللوز الكامل — قرمشة وطعم فاخر في كل قضمة.', descEn:'Chocolate bars with whole almond — crunch and luxury in every bite.' },
  { id:7,  brand:'BONO', cat:'chocolate', price:19.00, old:null, unit:'كرتونة 20 × 100غ', unitEn:'Carton 20 × 100g', moq:2, weight:'100g', stock:true, rating:4.6, reviews:87, badge:'new',
    nameAr:'ألواح شوكولا فاخرة — تشكيلة', nameEn:'Premium Chocolate Bars — Assorted',
    descAr:'تشكيلة ألواح فاخرة بنكهات متنوعة — جودة بتغنيك عن التفكير بالسعر.', descEn:'Assorted premium bars in varied flavors — quality that makes price irrelevant.' },
  { id:8,  brand:'MIXY', cat:'pretzel', price:12.00, old:null, unit:'كرتونة 36 × 120غ', unitEn:'Carton 36 × 120g', moq:3, weight:'120g', stock:true, rating:4.9, reviews:256, badge:'best',
    nameAr:'بريتزل مغطّى بالشوكولا', nameEn:'Chocolate-Covered Pretzels',
    descAr:'القضمة الأكبر صارت أكبر! بريتزل مقرمش مغطّى بشوكولا غنية — سناك لا يُقاوَم.', descEn:'The bigger bite got bigger! Crunchy pretzels covered in rich chocolate — an irresistible snack.' },
  { id:9,  brand:'MIXY', cat:'pretzel', price:11.50, old:null, unit:'كرتونة 36 × 120غ', unitEn:'Carton 36 × 120g', moq:3, weight:'120g', stock:true, rating:4.7, reviews:134, badge:null,
    nameAr:'بريتزل بالكراميل المملّح', nameEn:'Salted Caramel Pretzels',
    descAr:'توازن مثالي بين الحلو والمالح — بريتزل بالكراميل المملّح لمحبي النكهات الجريئة.', descEn:'The perfect sweet-salty balance — salted caramel pretzels for bold flavor lovers.' },
  { id:10, brand:'MIXY', cat:'pretzel', price:10.50, old:null, unit:'كرتونة 36 × 120غ', unitEn:'Carton 36 × 120g', moq:3, weight:'120g', stock:false, rating:4.5, reviews:76, badge:null,
    nameAr:'بريتزل بالجبنة', nameEn:'Cheese Pretzels',
    descAr:'بريتزل بطعم الجبنة الغني — خيار ممتاز لقسم السناكس المالحة. (قريباً — نفدت الكمية)', descEn:'Rich cheese-flavored pretzels — great for the savory snack aisle. (Coming soon — out of stock)' },
  { id:11, brand:'MARSHZONE', cat:'marshmallow', price:9.00, old:null, unit:'كرتونة 24 × 200غ', unitEn:'Carton 24 × 200g', moq:4, weight:'200g', stock:true, rating:4.8, reviews:198, badge:'best',
    nameAr:'مارشميلو كلاسيك', nameEn:'Classic Marshmallow',
    descAr:'مارشميلو طري وهش بقوام مثالي — للشوكولا الساخنة والحلويات والمناسبات.', descEn:'Soft, fluffy marshmallow with perfect texture — for hot chocolate, desserts and occasions.' },
  { id:12, brand:'MARSHZONE', cat:'marshmallow', price:10.00, old:null, unit:'كرتونة 24 × 200غ', unitEn:'Carton 24 × 200g', moq:4, weight:'200g', stock:true, rating:4.7, reviews:112, badge:'new', seasonal:true,
    nameAr:'مارشميلو بنكهات مشكّلة', nameEn:'Assorted Flavor Marshmallow',
    descAr:'تشكيلة نكهات ملوّنة وممتعة — الأطفال والكبار بيحبوها، مثالية للهدايا والحفلات.', descEn:'Colorful assorted flavors — loved by kids and adults, perfect for gifts and parties.' },
  { id:13, brand:'MARSHZONE', cat:'marshmallow', price:9.50, old:null, unit:'كرتونة 24 × 250غ', unitEn:'Carton 24 × 250g', moq:4, weight:'250g', stock:true, rating:4.6, reviews:64, badge:null, seasonal:true,
    nameAr:'مارشميلو للشواء والشوكولا الساخنة', nameEn:'Marshmallow for BBQ & Hot Chocolate',
    descAr:'حجم كبير يتحمّل الشواء ويذوب بشكل مثالي في الشوكولا الساخنة — رفيق السهرات.', descEn:'Large size that handles grilling and melts perfectly in hot chocolate — the party companion.' },
  { id:14, brand:'DIPPO', cat:'chocolate', price:14.00, old:null, unit:'كرتونة 24 × 100غ', unitEn:'Carton 24 × 100g', moq:2, weight:'100g', stock:true, rating:4.6, reviews:93, badge:null,
    nameAr:'شوكولا DIPPO الفاخرة', nameEn:'Dippo Premium Chocolate',
    descAr:'شوكولا DIPPO بطابعها المميز — طعم غني وجودة ثابتة يثق بها الزبائن.', descEn:'Dippo chocolate with its distinctive character — rich taste and consistent quality customers trust.' },
  { id:15, brand:'DIPPO', cat:'candy', price:15.00, old:17.50, unit:'كرتونة 20 × 100غ', unitEn:'Carton 20 × 100g', moq:2, weight:'100g', stock:true, rating:4.7, reviews:58, badge:'offer',
    nameAr:'شوكولا بالفواكه المجففة', nameEn:'Chocolate with Dried Fruits',
    descAr:'مزيج الشوكولا الغنية مع الفواكه المجففة — توازن صحي وطعم لا يُنسى.', descEn:'Rich chocolate blended with dried fruits — a healthy balance and unforgettable taste.' },
];

/* ---------------- i18n ---------------- */
const I18N = {
  ar: {
    top_wholesale:'جملة فقط — Wholesale Only', top_loc:'لبنان — توصيل لكل المناطق', brand_sub:'الرائد للتجارة — جملة وتقسيط',
    nav_home:'الرئيسية', nav_brands:'علاماتنا', nav_catalog:'الكتالوج', nav_why:'لماذا الرائد', nav_how:'طريقة الطلب', nav_contact:'تواصل معنا',
    hero_badge:'مستورد وموزّع مواد غذائية — لبنان', hero_t1:'نستورد الأفضل…', hero_t2:'نوزّع الأسرع…', hero_t3:'ونُحلّي رفوفكم',
    hero_sub:'وكيل معتمد لعلامات عالمية: BONO • MIXY PRETZELS • MARSHZONE • TOPS • DIPPO — كتالوج جملة احترافي بأسعار المنافسين وتوصيل سريع لكل لبنان.',
    hero_cta1:'تصفّح الكتالوج', hero_cta2:'اطلب عبر واتساب',
    stat_brands:'علامات عالمية', stat_points:'نقطة بيع نخدمها', stat_h:'ساعة', stat_delivery:'توصيل سريع', stat_followers:'متابع على إنستغرام',
    hc1:'شوكولا بدون سكر مضاف', hc2:'جودة بتستاهل', hc3:'بريتزل مغطّى بالشوكولا', hc4:'مارشميلو لكل المناسبات',
    brands_badge:'علاماتنا التجارية', brands_title:'علامات عالمية… <em>بيدٍ لبنانية</em>', brands_sub:'نستورد مباشرة من المصدر ونوزّع على أكبر السوبرماركتات والمحلات في لبنان.',
    about_badge:'من نحن', about_title:'الرائد للتجارة — شريككم في عالم <em>المواد الغذائية</em>',
    about_p1:'شركة لبنانية متخصصة في استيراد وتوزيع المواد الغذائية الفاخرة، نمثل علامات عالمية رائدة ونوصلها إلى رفوف السوبرماركتات والمحلات في كل لبنان — من بيروت إلى أقصى المناطق.',
    about_p2:'من شوكولا TOPS بدون سكر مضاف، إلى بريتزل MIXY ومارشميلو MARSHZONE — نختار لكم الأفضل دائماً، بجودة مضمونة وأسعار جملة منافسة.',
    about_li1:'استيراد مباشر من المصدر — بدون وسطاء', about_li2:'توزيع على +500 نقطة بيع في لبنان', about_li3:'مصادر موثوقة من مصر وأوروبا', about_li4:'أسعار جملة خاصة للتجار والسوبرماركتات',
    about_cta:'اكتشف منتجاتنا', about_chip:'منذ اليوم الأول: الجودة أولاً',
    why_badge:'لماذا الرائد؟', why_title:'أسباب تجعل التجار <em>يختاروننا</em>', why_sub:'علاقة تجارية مبنية على الثقة والجودة والالتزام.',
    why1_t:'جودة مضمونة', why1_d:'منتجات أصلية 100% من علامات عالمية معتمدة، مع فحص كامل قبل التوزيع.',
    why2_t:'توصيل سريع', why2_d:'أسطول توزيع يغطي كل لبنان — طلبك يصلك خلال 24–48 ساعة.',
    why3_t:'أسعار الجملة', why3_d:'أسعار خاصة للتجار والسوبرماركتات مع عروض موسمية وخصومات كميات.',
    why4_t:'دعم دائم', why4_d:'فريق مبيعات يرد عليكم بسرعة عبر واتساب وإنستغرام — قبل البيع وبعده.',
    feat_badge:'منتجات مميزة', feat_title:'الأكثر مبيعاً… <em>مختاراتنا لكم</em>', feat_sub:'أفضل المنتجات طلباً من تجارنا في كل لبنان — والكتالوج الكامل بانتظارك.', view_all:'عرض الكتالوج الكامل', view_all_sub:'15 منتجاً • فلترة متقدمة • أسعار الجملة', back_home:'العودة للرئيسية',
    cat_badge:'كتالوج الجملة', cat_title:'تصفّح المنتجات… <em>واطلب بضغطة زر</em>', cat_sub:'فلترة متقدمة حسب العلامة والفئة والسعر — أضف ما يعجبك إلى سلة الاستفسار وأرسلها واتساب.',
    filters_title:'الفلاتر', f_clear:'مسح الكل', f_brand:'العلامة التجارية', f_cat:'الفئة', f_price:'نطاق السعر (USD)', f_stock:'المتوفر فقط',
    search_ph:'ابحث عن منتج… (مثال: شوكولا، TOPS)',
    sort_featured:'الأكثر تميزاً', sort_price_asc:'السعر: من الأقل', sort_price_desc:'السعر: من الأعلى', sort_rating:'الأعلى تقييماً', sort_name:'الاسم أ–ي',
    results:n=>`عرض ${n} منتج`, empty_title:'لا توجد نتائج مطابقة', empty_sub:'جرّب تعديل الفلاتر أو كلمة البحث.', empty_reset:'إعادة تعيين الفلاتر',
    add_inquiry:'أضف للاستفسار', quick_view:'عرض سريع', in_stock:'متوفر', out_stock:'نفدت الكمية', moq:'الحد الأدنى', per_unit:'للـ',
    badge_new:'جديد', badge_best:'الأكثر مبيعاً', badge_offer:'عرض خاص', seasonal:'موسمي',
    season_badge:'تشكيلة موسمية', season_title:'حلويات الأعياد والمناسبات… <em>جاهزة لرفوفكم</em>', season_sub:'تشكيلات خاصة للعيد والكريسماس والمناسبات — كميات محدودة، احجز طلبك مبكراً.', season_cta:'اكتشف التشكيلة',
    how_badge:'طريقة الطلب', how_title:'اطلب في <em>4 خطوات</em>',
    how1_t:'تصفّح الكتالوج', how1_d:'استخدم الفلاتر للوصول للمنتج المناسب لمتجرك.',
    how2_t:'أضف للاستفسار', how2_d:'اجمع المنتجات والكميات في سلة الاستفسار.',
    how3_t:'أرسل عبر واتساب', how3_d:'بنقرة واحدة تصلنا قائمة طلبك كاملة على واتساب.',
    how4_t:'استلم وتألّق', how4_d:'توصيل سريع لباب متجرك — والدفع عند الاستلام.',
    testi_badge:'آراء شركائنا', testi_title:'ماذا يقول <em>تجارنا؟</em>',
    t1_q:'«شوكولا TOPS بدون سكر مضاف صارت من أكثر المنتجات مبيعاً عندنا — الزبائن بيسألوا عنها بالاسم!»', t1_n:'صاحب سوبرماركت — بيروت',
    t2_q:'«تعامل راقٍ وتوصيل سريع. بريتزل MIXY والجودة تبعه غيّروا قسم السناكس عندنا بالكامل.»', t2_n:'مدير محل حلويات — طرابلس',
    t3_q:'«أسعار الجملة ممتازة والمنتجات أصلية. صرنا نعتمد على الرائد للتجارة بكل موسم.»', t3_n:'تاجر جملة — البقاع',
    insta_badge:'تابعنا على إنستغرام', insta_title:'@al.raed.trading — <em>جديدنا أول بأول</em>', insta_sub:'عروض، وصولات جديدة، وآراء الزبائن — كلها على حسابنا.', insta_follow:'تابعنا على إنستغرام',
    contact_badge:'تواصل معنا', contact_title:'جاهزون نخدم <em>متجرك؟</em>', contact_sub:'أرسل استفسارك وسنرد عليك بأسرع وقت — أو راسلنا مباشرة عبر واتساب وإنستغرام.',
    c_wa:'واتساب / هاتف:', c_ig:'إنستغرام:', c_loc:'الموقع:', c_loc_v:'لبنان — توصيل لكل المناطق', c_hours:'دوام العمل:', c_hours_v:'الإثنين – السبت: 8 صباحاً – 6 مساءً',
    form_name:'الاسم الكامل', form_phone:'رقم الهاتف', form_msg:'رسالتك… (المنتجات التي تهمك، الكميات، منطقتك)', form_send:'إرسال عبر واتساب',
    footer_about:'الرائد للتجارة — مستورد وموزّع مواد غذائية في لبنان. جودة عالمية، توزيع سريع، وشريك تجاري تثق به.',
    footer_links:'روابط سريعة', footer_brands:'علاماتنا', footer_contact:'تواصل', rights:'جميع الحقوق محفوظة', wholesale_note:'جملة فقط — Wholesale Only 🇱🇧',
    wa_tip:'اطلب الآن عبر واتساب',
    cart_title:'سلة الاستفسار', cart_empty:'سلتك فارغة', cart_empty_sub:'تصفّح الكتالوج وأضف منتجاتك هنا.', cart_total:'الإجمالي التقريبي', cart_send:'إرسال الطلب عبر واتساب', cart_clear:'تفريغ السلة',
    cart_note:'سيتم إرسال الطلب كاملاً عبر واتساب — سنؤكد الأسعار والتوفر قبل التوصيل.',
    spec_brand:'العلامة', spec_cat:'الفئة', spec_weight:'الوزن', spec_unit:'التعبئة', spec_moq:'الحد الأدنى للطلب', spec_price:'سعر الجملة', spec_stock:'التوفر',
    toast_added:'تمت الإضافة إلى سلة الاستفسار', toast_removed:'تمت إزالة المنتج', toast_cleared:'تم تفريغ السلة',
    wa_greeting:'مرحباً الرائد للتجارة 👋', wa_product:p=>`مرحباً الرائد للتجارة 👋\nأرغب بالاستفسار عن هذا المنتج:\n• ${p}\nشكراً لكم.`,
    wa_cart:(lines,total)=>`مرحباً الرائد للتجارة 👋\nأرغب بتقديم طلب جملة:\n\n${lines}\n\nالإجمالي التقريبي: $${total}\n\nبانتظار تأكيدكم. شكراً!`,
    wa_form:(n,ph,m)=>`مرحباً الرائد للتجارة 👋\nالاسم: ${n}\nالهاتف: ${ph}\nالرسالة: ${m||'—'}`,
    wa_generic:'مرحباً الرائد للتجارة 👋\nأرغب بالاستفسار عن منتجاتكم بالجملة.',
  },
  en: {
    top_wholesale:'Wholesale Only', top_loc:'Lebanon — Delivery to all regions', brand_sub:'Al Raed Trading — Wholesale & Retail',
    nav_home:'Home', nav_brands:'Our Brands', nav_catalog:'Catalog', nav_why:'Why Al Raed', nav_how:'How to Order', nav_contact:'Contact',
    hero_badge:'F&B Importer & Distributor — Lebanon', hero_t1:'We import the best…', hero_t2:'We deliver fastest…', hero_t3:'We sweeten your shelves',
    hero_sub:'Authorized agent for world brands: BONO • MIXY PRETZELS • MARSHZONE • TOPS • DIPPO — a professional wholesale catalog with competitive prices and fast delivery across Lebanon.',
    hero_cta1:'Browse the Catalog', hero_cta2:'Order on WhatsApp',
    stat_brands:'World Brands', stat_points:'Points of sale served', stat_h:'hrs', stat_delivery:'Fast delivery', stat_followers:'Instagram followers',
    hc1:'Chocolate, no added sugar', hc2:'Quality worth it', hc3:'Chocolate-covered pretzels', hc4:'Marshmallow for every occasion',
    brands_badge:'Our Brands', brands_title:'World brands… <em>Lebanese hands</em>', brands_sub:'We import directly from source and distribute to the largest supermarkets and shops in Lebanon.',
    about_badge:'About Us', about_title:'Al Raed Trading — your partner in <em>the F&B world</em>',
    about_p1:'A Lebanese company specialized in importing and distributing premium food products. We represent leading world brands and bring them to supermarket and shop shelves across Lebanon — from Beirut to the farthest regions.',
    about_p2:'From TOPS chocolate with no added sugar, to MIXY pretzels and MARSHZONE marshmallow — we always pick the best for you, with guaranteed quality and competitive wholesale prices.',
    about_li1:'Direct import from source — no middlemen', about_li2:'Distribution to 500+ points of sale in Lebanon', about_li3:'Trusted sourcing from Egypt & Europe', about_li4:'Special wholesale prices for traders & supermarkets',
    about_cta:'Discover Our Products', about_chip:'Since day one: Quality first',
    why_badge:'Why Al Raed?', why_title:'Why traders <em>choose us</em>', why_sub:'A business relationship built on trust, quality and commitment.',
    why1_t:'Guaranteed Quality', why1_d:'100% original products from certified world brands, fully inspected before distribution.',
    why2_t:'Fast Delivery', why2_d:'A distribution fleet covering all of Lebanon — your order arrives within 24–48 hours.',
    why3_t:'Wholesale Prices', why3_d:'Special prices for traders and supermarkets with seasonal offers and quantity discounts.',
    why4_t:'Always-on Support', why4_d:'A sales team that replies fast on WhatsApp and Instagram — before and after the sale.',
    feat_badge:'Featured Products', feat_title:'Best sellers… <em>our picks for you</em>', feat_sub:'Our retailers’ most requested products across Lebanon — explore the full catalog.', view_all:'Explore the Full Catalog', view_all_sub:'15 products • Advanced filters • Wholesale prices', back_home:'Back to Home',
    cat_badge:'Wholesale Catalog', cat_title:'Browse products… <em>order in one click</em>', cat_sub:'Advanced filtering by brand, category and price — add what you like to the inquiry cart and send it via WhatsApp.',
    filters_title:'Filters', f_clear:'Clear all', f_brand:'Brand', f_cat:'Category', f_price:'Price range (USD)', f_stock:'In stock only',
    search_ph:'Search a product… (e.g. chocolate, TOPS)',
    sort_featured:'Featured', sort_price_asc:'Price: Low to High', sort_price_desc:'Price: High to Low', sort_rating:'Top Rated', sort_name:'Name A–Z',
    results:n=>`Showing ${n} products`, empty_title:'No matching results', empty_sub:'Try adjusting the filters or your search.', empty_reset:'Reset filters',
    add_inquiry:'Add to Inquiry', quick_view:'Quick View', in_stock:'In Stock', out_stock:'Out of Stock', moq:'MOQ', per_unit:'per',
    badge_new:'New', badge_best:'Best Seller', badge_offer:'Special Offer', seasonal:'Seasonal',
    season_badge:'Seasonal Collection', season_title:'Holiday & occasion treats… <em>ready for your shelves</em>', season_sub:'Special collections for Eid, Christmas and occasions — limited quantities, book your order early.', season_cta:'Discover the Collection',
    how_badge:'How to Order', how_title:'Order in <em>4 steps</em>',
    how1_t:'Browse the Catalog', how1_d:'Use the filters to find the perfect product for your store.',
    how2_t:'Add to Inquiry', how2_d:'Collect products and quantities in your inquiry cart.',
    how3_t:'Send via WhatsApp', how3_d:'With one click, your full order list reaches us on WhatsApp.',
    how4_t:'Receive & Shine', how4_d:'Fast delivery to your doorstep — cash on delivery.',
    testi_badge:'Partner Voices', testi_title:'What our <em>traders say</em>',
    t1_q:'"TOPS chocolate with no added sugar became one of our best sellers — customers ask for it by name!"', t1_n:'Supermarket Owner — Beirut',
    t2_q:'"Classy service and fast delivery. MIXY pretzels completely changed our snack aisle."', t2_n:'Sweets Shop Manager — Tripoli',
    t3_q:'"Excellent wholesale prices and original products. We now rely on Al Raed Trading every season."', t3_n:'Wholesaler — Bekaa',
    insta_badge:'Follow Us on Instagram', insta_title:'@al.raed.trading — <em>our latest, first</em>', insta_sub:'Offers, new arrivals and customer reviews — all on our account.', insta_follow:'Follow on Instagram',
    contact_badge:'Contact Us', contact_title:'Ready to serve <em>your store?</em>', contact_sub:'Send your inquiry and we will reply ASAP — or message us directly on WhatsApp and Instagram.',
    c_wa:'WhatsApp / Phone:', c_ig:'Instagram:', c_loc:'Location:', c_loc_v:'Lebanon — delivery to all regions', c_hours:'Working Hours:', c_hours_v:'Mon – Sat: 8 AM – 6 PM',
    form_name:'Full name', form_phone:'Phone number', form_msg:'Your message… (products of interest, quantities, your area)', form_send:'Send via WhatsApp',
    footer_about:'Al Raed Trading — F&B importer & distributor in Lebanon. World quality, fast distribution, and a business partner you can trust.',
    footer_links:'Quick Links', footer_brands:'Our Brands', footer_contact:'Contact', rights:'All rights reserved', wholesale_note:'Wholesale Only 🇱🇧',
    wa_tip:'Order now on WhatsApp',
    cart_title:'Inquiry Cart', cart_empty:'Your cart is empty', cart_empty_sub:'Browse the catalog and add your products here.', cart_total:'Estimated Total', cart_send:'Send Order via WhatsApp', cart_clear:'Clear Cart',
    cart_note:'Your order will be sent via WhatsApp — we will confirm prices and availability before delivery.',
    spec_brand:'Brand', spec_cat:'Category', spec_weight:'Weight', spec_unit:'Packing', spec_moq:'Minimum Order', spec_price:'Wholesale Price', spec_stock:'Availability',
    toast_added:'Added to inquiry cart', toast_removed:'Product removed', toast_cleared:'Cart cleared',
    wa_greeting:'Hello Al Raed Trading 👋', wa_product:p=>`Hello Al Raed Trading 👋\nI would like to inquire about this product:\n• ${p}\nThank you.`,
    wa_cart:(lines,total)=>`Hello Al Raed Trading 👋\nI would like to place a wholesale order:\n\n${lines}\n\nEstimated total: $${total}\n\nAwaiting your confirmation. Thank you!`,
    wa_form:(n,ph,m)=>`Hello Al Raed Trading 👋\nName: ${n}\nPhone: ${ph}\nMessage: ${m||'—'}`,
    wa_generic:'Hello Al Raed Trading 👋\nI would like to inquire about your wholesale products.',
  }
};

/* ---------------- Page mode: 'home' (featured 6) or 'catalog' (full + filters) ---------------- */
const PAGE = document.body.dataset.page || 'home';

/* ---------------- State ---------------- */
const state = {
  lang: 'ar',
  search: '', brands: new Set(), cats: new Set(),
  min: 0, max: 60, stockOnly: false, seasonalOnly: PAGE === 'catalog' && new URLSearchParams(location.search).get('seasonal') === '1',
  sort: 'featured', view: 'grid',
  cart: new Map(JSON.parse(localStorage.getItem('raed_cart') || '[]')),
};
const t = k => I18N[state.lang][k];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => '$' + n.toFixed(2);
const waLink = msg => `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(msg)}`;

/* ---------------- Product pack SVG ---------------- */
function packSVG(p, big) {
  const b = brandOf(p.brand), gid = 'g' + p.id + (big ? 'b' : '');
  let body = '';
  if (p.cat === 'chocolate') {
    body = `<rect x="32" y="16" width="136" height="168" rx="14" fill="url(#${gid})"/>
      <rect x="32" y="16" width="136" height="168" rx="14" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2"/>
      ${[0,1,2].map(i=>`<line x1="${66+i*34}" y1="28" x2="${66+i*34}" y2="172" stroke="rgba(0,0,0,.28)" stroke-width="3"/>`).join('')}
      ${[0,1,2,3].map(i=>`<line x1="44" y1="${52+i*34}" x2="156" y2="${52+i*34}" stroke="rgba(0,0,0,.28)" stroke-width="3"/>`).join('')}
      <rect x="32" y="84" width="136" height="36" fill="rgba(255,255,255,.94)"/>
      <text x="100" y="108" text-anchor="middle" font-family="Playfair Display,serif" font-weight="800" font-size="16" letter-spacing="2" fill="#141414">${p.brand}</text>`;
  } else if (p.cat === 'pretzel') {
    body = `<circle cx="100" cy="92" r="66" fill="url(#${gid})"/>
      <circle cx="100" cy="92" r="66" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2"/>
      <circle cx="100" cy="92" r="30" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="11"/>
      <path d="M56 56 Q100 92 144 128 M144 56 Q100 92 56 128" stroke="rgba(255,255,255,.9)" stroke-width="11" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="92" r="52" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="2"/>
      <text x="100" y="188" text-anchor="middle" font-family="Playfair Display,serif" font-weight="800" font-size="17" letter-spacing="3" fill="${b.c1}">${p.brand}</text>`;
  } else if (p.cat === 'marshmallow') {
    body = `<g transform="rotate(-8 100 100)"><rect x="38" y="52" width="124" height="40" rx="20" fill="url(#${gid})"/></g>
      <g transform="rotate(6 100 100)"><rect x="38" y="84" width="124" height="40" rx="20" fill="${b.c2}"/></g>
      <g transform="rotate(-4 100 100)"><rect x="38" y="116" width="124" height="40" rx="20" fill="url(#${gid})"/></g>
      <rect x="38" y="52" width="124" height="104" rx="20" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
      <text x="100" y="188" text-anchor="middle" font-family="Playfair Display,serif" font-weight="800" font-size="15" letter-spacing="2" fill="${b.c1}">${p.brand}</text>`;
  } else {
    body = `<rect x="42" y="70" width="116" height="96" rx="10" fill="url(#${gid})"/>
      <rect x="34" y="52" width="132" height="26" rx="8" fill="${b.c2}"/>
      <rect x="92" y="52" width="16" height="114" fill="rgba(255,255,255,.85)"/>
      <path d="M100 52 C84 30 62 34 66 46 C69 56 88 54 100 52 C112 54 131 56 134 46 C138 34 116 30 100 52Z" fill="rgba(255,255,255,.85)"/>
      <rect x="42" y="70" width="116" height="96" rx="10" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2"/>
      <text x="100" y="140" text-anchor="middle" font-family="Playfair Display,serif" font-weight="800" font-size="15" letter-spacing="2" fill="#fff">${p.brand}</text>`;
  }
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.brand}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b.c1}"/><stop offset="1" stop-color="${b.c2}"/></linearGradient></defs>${body}</svg>`;
}
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const badgeHTML = p => p.badge ? `<span class="p-badge ${p.badge}">${t('badge_' + p.badge)}</span>` : (p.seasonal ? `<span class="p-badge new">${t('seasonal')}</span>` : '');

/* ---------------- Render: Marquee ---------------- */
function renderMarquee() {
  const track = $('#marqueeTrack');
  if (!track) return;
  const items = BRANDS.map(b => `<span class="mq-item"><i></i>${b.name}<small>${b.ar}</small></span>`).join('');
  track.innerHTML = items + items;
}

/* ---------------- Render: Filters ---------------- */
function renderFilters() {
  if (!$('#brandFilters')) return; // home page has no filter panel
  $('#brandFilters').innerHTML = BRANDS.map(b => {
    const n = PRODUCTS.filter(p => p.brand === b.name).length;
    return `<button class="chip ${state.brands.has(b.name) ? 'active' : ''}" data-brand="${b.name}"><span class="dot" style="background:${b.c1}"></span>${b.name}<span class="cnt">${n}</span></button>`;
  }).join('');
  $('#catFilters').innerHTML = CATS.map(c => {
    const n = PRODUCTS.filter(p => p.cat === c.id).length;
    return `<button class="chip ${state.cats.has(c.id) ? 'active' : ''}" data-cat="${c.id}">${c[state.lang]}<span class="cnt">${n}</span></button>`;
  }).join('');
  $$('#brandFilters .chip').forEach(ch => ch.onclick = () => { const v = ch.dataset.brand; state.brands.has(v) ? state.brands.delete(v) : state.brands.add(v); renderFilters(); renderProducts(); });
  $$('#catFilters .chip').forEach(ch => ch.onclick = () => { const v = ch.dataset.cat; state.cats.has(v) ? state.cats.delete(v) : state.cats.add(v); renderFilters(); renderProducts(); });
}

/* ---------------- Filtering & Sorting ---------------- */
function getFiltered() {
  let list = PRODUCTS.filter(p => {
    if (state.brands.size && !state.brands.has(p.brand)) return false;
    if (state.cats.size && !state.cats.has(p.cat)) return false;
    if (p.price < state.min || p.price > state.max) return false;
    if (state.stockOnly && !p.stock) return false;
    if (state.seasonalOnly && !p.seasonal) return false;
    if (state.search) {
      const q = state.search.toLowerCase();
      const hay = `${p.nameAr} ${p.nameEn} ${p.brand} ${catName(p.cat)}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const by = {
    'price-asc': (a,b) => a.price - b.price,
    'price-desc': (a,b) => b.price - a.price,
    'rating': (a,b) => b.rating - a.rating,
    'name': (a,b) => (state.lang === 'ar' ? a.nameAr : a.nameEn).localeCompare(state.lang === 'ar' ? b.nameAr : b.nameEn, state.lang === 'ar' ? 'ar' : 'en'),
  }[state.sort];
  if (by) list = [...list].sort(by);
  return list;
}

function renderProducts() {
  // Home page: show only the 6 best-rated featured products. Catalog page: full filtered list.
  const list = PAGE === 'home'
    ? [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 6)
    : getFiltered();
  const grid = $('#productsGrid');
  if (!grid) return;
  grid.className = 'products-grid' + (state.view === 'list' ? ' list' : '');
  grid.innerHTML = list.map((p, i) => {
    const b = brandOf(p.brand);
    const name = state.lang === 'ar' ? p.nameAr : p.nameEn;
    const desc = state.lang === 'ar' ? p.descAr : p.descEn;
    const unit = state.lang === 'ar' ? p.unit : p.unitEn;
    return `<article class="p-card ${p.stock ? '' : 'out'}" data-id="${p.id}" style="animation-delay:${i * 0.05}s">
      <div class="p-pack" style="background:linear-gradient(150deg,${b.c1}26,${b.c2}45)">${badgeHTML(p)}<span class="p-stock ${p.stock ? 'in' : 'out'}">${p.stock ? t('in_stock') : t('out_stock')}</span>${packSVG(p)}</div>
      <div class="p-body">
        <span class="p-brand">${p.brand}</span>
        <h3 class="p-name">${name}</h3>
        <p class="p-desc">${desc}</p>
        <div class="p-meta"><span class="p-stars">${stars(p.rating)}</span><span>${p.rating} (${p.reviews})</span><span>${unit}</span></div>
        <div class="p-price"><strong>${money(p.price)}</strong>${p.old ? `<s>${money(p.old)}</s>` : ''}<small>${t('per_unit')} ${unit}</small></div>
        <div class="p-actions">
          <button class="add" data-add="${p.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7L5 3H2"/><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg>${t('add_inquiry')}</button>
          <a class="wa-mini" href="${waLink(t('wa_product')(`${name} — ${p.brand} — ${money(p.price)}`))}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1z"/></svg></a>
          <button class="qv" data-qv="${p.id}" aria-label="${t('quick_view')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg></button>
        </div>
      </div>
    </article>`;
  }).join('');
  if ($('#emptyState')) $('#emptyState').hidden = list.length > 0;
  if ($('#resultsCount')) $('#resultsCount').textContent = t('results')(list.length);
  renderChips();
  $$('#productsGrid [data-add]').forEach(btn => btn.onclick = () => addToCart(+btn.dataset.add, 1));
  $$('#productsGrid [data-qv]').forEach(btn => btn.onclick = () => openModal(+btn.dataset.qv));
  attachTilt($$('#productsGrid .p-card'));
}

function renderChips() {
  if (!$('#activeChips')) return;
  const chips = [];
  state.brands.forEach(v => chips.push({ label: v, clear: () => state.brands.delete(v) }));
  state.cats.forEach(v => chips.push({ label: catName(v), clear: () => state.cats.delete(v) }));
  if (state.search) chips.push({ label: `“${state.search}”`, clear: () => { state.search = ''; $('#searchInput').value = ''; } });
  if (state.min > 0 || state.max < 60) chips.push({ label: `$${state.min} – $${state.max}`, clear: () => resetPrice() });
  if (state.stockOnly) chips.push({ label: t('f_stock'), clear: () => { state.stockOnly = false; $('#stockOnly').checked = false; } });
  if (state.seasonalOnly) chips.push({ label: t('seasonal'), clear: () => state.seasonalOnly = false });
  $('#activeChips').innerHTML = chips.map((c, i) => `<span class="a-chip">${c.label}<button data-chip="${i}" aria-label="remove">✕</button></span>`).join('');
  $$('#activeChips [data-chip]').forEach(btn => btn.onclick = () => { chips[+btn.dataset.chip].clear(); renderFilters(); renderProducts(); });
}

function resetFilters() {
  state.search = ''; state.brands.clear(); state.cats.clear();
  state.stockOnly = false; state.seasonalOnly = false;
  $('#searchInput').value = ''; $('#stockOnly').checked = false;
  resetPrice(); renderFilters(); renderProducts();
}
function resetPrice() {
  state.min = 0; state.max = 60;
  $('#priceMin').value = 0; $('#priceMax').value = 60;
  syncRangeUI();
}

/* ---------------- Price range ---------------- */
function syncRangeUI() {
  if (!$('#priceMin') || !$('#priceMax')) return;
  const lo = +$('#priceMin').value, hi = +$('#priceMax').value;
  state.min = lo; state.max = hi;
  $('#priceMinVal').textContent = '$' + lo; $('#priceMaxVal').textContent = '$' + hi;
  const fill = $('#rangeFill');
  fill.style.insetInlineStart = (lo / 60 * 100) + '%';
  fill.style.insetInlineEnd = (100 - hi / 60 * 100) + '%';
}
function initRange() {
  const lo = $('#priceMin'), hi = $('#priceMax');
  const onChange = () => {
    let a = +lo.value, b = +hi.value;
    if (a > b - 1) { if (document.activeElement === lo) { a = b - 1; lo.value = a; } else { b = a + 1; hi.value = b; } }
    syncRangeUI(); renderProducts();
  };
  lo.addEventListener('input', onChange); hi.addEventListener('input', onChange);
  syncRangeUI();
}

/* ---------------- Cart ---------------- */
function saveCart() { localStorage.setItem('raed_cart', JSON.stringify([...state.cart])); }
function cartTotal() { let s = 0; state.cart.forEach((q, id) => { const p = PRODUCTS.find(x => x.id === id); if (p) s += p.price * q; }); return s; }
function addToCart(id, qty) {
  state.cart.set(id, (state.cart.get(id) || 0) + qty);
  saveCart(); renderCart();
  const badge = $('#cartCount'); badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
  toast(t('toast_added'));
}
function renderCart() {
  const count = [...state.cart.values()].reduce((a, b) => a + b, 0);
  $('#cartCount').textContent = count;
  const box = $('#cartItems');
  if (!state.cart.size) {
    box.innerHTML = `<div class="cart-empty"><span class="big">🛒</span><strong>${t('cart_empty')}</strong><p>${t('cart_empty_sub')}</p></div>`;
  } else {
    box.innerHTML = [...state.cart.entries()].map(([id, q]) => {
      const p = PRODUCTS.find(x => x.id === id); if (!p) return '';
      const b = brandOf(p.brand);
      const name = state.lang === 'ar' ? p.nameAr : p.nameEn;
      return `<div class="ci">
        <div class="ci-pack" style="background:linear-gradient(150deg,${b.c1}26,${b.c2}45)">${packSVG(p)}</div>
        <div class="ci-info">
          <strong>${name}</strong><small>${p.brand} • ${money(p.price)} ${t('per_unit')}</small>
          <div class="ci-row">
            <span class="qty"><button data-dec="${id}">−</button><b>${q}</b><button data-inc="${id}">+</button></span>
            <span class="ci-price">${money(p.price * q)}</span>
          </div>
          <button class="ci-remove" data-rem="${id}">${t('toast_removed')}</button>
        </div>
      </div>`;
    }).join('');
    $$('#cartItems [data-inc]').forEach(b => b.onclick = () => { state.cart.set(+b.dataset.inc, state.cart.get(+b.dataset.inc) + 1); saveCart(); renderCart(); });
    $$('#cartItems [data-dec]').forEach(b => b.onclick = () => { const id = +b.dataset.dec, q = state.cart.get(id) - 1; q <= 0 ? state.cart.delete(id) : state.cart.set(id, q); saveCart(); renderCart(); });
    $$('#cartItems [data-rem]').forEach(b => b.onclick = () => { state.cart.delete(+b.dataset.rem); saveCart(); renderCart(); toast(t('toast_removed')); });
  }
  $('#cartTotal').textContent = money(cartTotal());
}
function sendCartWhatsApp() {
  if (!state.cart.size) { toast(t('cart_empty')); return; }
  const lines = [...state.cart.entries()].map(([id, q]) => {
    const p = PRODUCTS.find(x => x.id === id);
    const name = state.lang === 'ar' ? p.nameAr : p.nameEn;
    return `• ${name} (${p.brand}) × ${q} = ${money(p.price * q)}`;
  }).join('\n');
  window.open(waLink(t('wa_cart')(lines, cartTotal().toFixed(2))), '_blank');
}

/* ---------------- Quick view modal ---------------- */
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  const b = brandOf(p.brand);
  const name = state.lang === 'ar' ? p.nameAr : p.nameEn;
  const desc = state.lang === 'ar' ? p.descAr : p.descEn;
  const unit = state.lang === 'ar' ? p.unit : p.unitEn;
  $('#modalContent').innerHTML = `
    <div class="modal-pack" style="background:linear-gradient(150deg,${b.c1},${b.c2})">${packSVG(p, true)}</div>
    <div class="modal-info">
      <span class="p-brand">${p.brand}</span>
      <h3>${name}</h3>
      <div class="p-meta"><span class="p-stars">${stars(p.rating)}</span><span>${p.rating} (${p.reviews})</span><span class="p-stock ${p.stock ? 'in' : 'out'}" style="position:static">${p.stock ? t('in_stock') : t('out_stock')}</span></div>
      <p class="p-desc">${desc}</p>
      <table class="spec-table">
        <tr><td>${t('spec_brand')}</td><td>${p.brand}</td></tr>
        <tr><td>${t('spec_cat')}</td><td>${catName(p.cat)}</td></tr>
        <tr><td>${t('spec_weight')}</td><td>${p.weight}</td></tr>
        <tr><td>${t('spec_unit')}</td><td>${unit}</td></tr>
        <tr><td>${t('spec_moq')}</td><td>${p.moq}</td></tr>
        <tr><td>${t('spec_price')}</td><td>${money(p.price)}${p.old ? ` <s style="color:#b0a892">${money(p.old)}</s>` : ''}</td></tr>
      </table>
      <div class="modal-actions">
        <span class="qty"><button id="mDec">−</button><b id="mQty">1</b><button id="mInc">+</button></span>
        <button class="btn btn-dark" id="mAdd">${t('add_inquiry')}</button>
        <a class="btn btn-wa" style="width:auto" href="${waLink(t('wa_product')(`${name} — ${p.brand} — ${money(p.price)}`))}" target="_blank" rel="noopener">${t('hero_cta2')}</a>
      </div>
    </div>`;
  let qty = 1;
  $('#mInc').onclick = () => { qty++; $('#mQty').textContent = qty; };
  $('#mDec').onclick = () => { if (qty > 1) qty--; $('#mQty').textContent = qty; };
  $('#mAdd').onclick = () => { addToCart(id, qty); closeModal(); };
  $('#modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() { $('#modalOverlay').classList.remove('open'); document.body.style.overflow = ''; }

/* ---------------- Instagram grid ---------------- */
const INSTA_POSTS = [
  { url: 'https://instagram.com/p/DhFRiPEzvN9', brand: 'TOPS', capAr: 'لما الجودة بتحكي عن حالها… جرّبوا شوكولا Tops 🍫', capEn: 'When quality speaks for itself… try TOPS chocolate 🍫', likes: '18' },
  { url: 'https://instagram.com/p/DhCt7kEvbDA', brand: 'RAED', capAr: 'وجهتنا مصر، والهدف دايمًا واحد… نختارلكن الأفضل ❤️', capEn: 'Our destination is Egypt, the goal is always one… we pick the best for you ❤️', likes: '39' },
  { url: 'https://instagram.com/p/DgzP-jPzVIE', brand: 'MARSHZONE', capAr: 'مش كل شي بالسوبرماركت بيقدر يلفت انتباهكن… بس Marshzone قصة تانية! 🔥', capEn: 'Not everything in the supermarket catches your eye… but Marshzone is another story! 🔥', likes: '28' },
  { url: 'https://instagram.com/p/DguGbGfTj9Y', brand: 'BONO', capAr: 'الجودة إلها قيمتها، ولما تختاروا Bono بتكونوا عم تختاروا جودة بتستاهل! 🍫', capEn: 'Quality has its value — when you choose Bono, you choose quality worth it! 🍫', likes: '35' },
];
function renderInsta() {
  if (!$('#instaGrid')) return;
  $('#instaGrid').innerHTML = INSTA_POSTS.map(p => `
    <a class="ig-card reveal" href="${p.url}" target="_blank" rel="noopener">
      <div class="ig-fallback">${p.brand}</div>
      <div class="ig-overlay"><p>${state.lang === 'ar' ? p.capAr : p.capEn}</p><span>♥ ${p.likes} · @al.raed.trading</span></div>
    </a>`).join('');
  observeReveals($('#instaGrid'));
}

/* ---------------- Toasts ---------------- */
function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 380); }, 2600);
}

/* ---------------- 3D Tilt ---------------- */
function attachTilt(els) {
  els.forEach(el => {
    if (el.dataset.tiltBound) return; el.dataset.tiltBound = 1;
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`;
      el.style.setProperty('--mx', ((x + .5) * 100) + '%');
      el.style.setProperty('--my', ((y + .5) * 100) + '%');
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ---------------- Reveal & Counters ---------------- */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
}, { threshold: .12 });
function observeReveals(root = document) { root.querySelectorAll('.reveal:not(.in)').forEach(el => revealIO.observe(el)); }

const countIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, t0 = performance.now();
    const tick = now => {
      const k = Math.min((now - t0) / 1500, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US');
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick); countIO.unobserve(el);
  });
}, { threshold: .5 });

/* ---------------- Parallax ---------------- */
function initParallax() {
  const hero = $('.hero');
  if (hero) {
    hero.addEventListener('mousemove', e => {
      const cx = (e.clientX / innerWidth - .5), cy = (e.clientY / innerHeight - .5);
      hero.querySelectorAll('[data-depth]').forEach(el => {
        const d = +el.dataset.depth;
        el.style.translate = `${-cx * d}px ${-cy * d}px`;
      });
    });
  }
  const seasonBg = $('.season-bg');
  const season = $('.season');
  if (seasonBg && season) {
    addEventListener('scroll', () => {
      const r = season.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) seasonBg.style.transform = `translateY(${r.top * .12}px)`;
    }, { passive: true });
  }
}

/* ---------------- Magnetic buttons ---------------- */
function initMagnetic() {
  $$('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });
}

/* ---------------- Language ---------------- */
function applyLang() {
  const L = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { const v = L[el.dataset.i18n]; if (typeof v === 'string') el.innerHTML = v; });
  $$('[data-i18n-ph]').forEach(el => { const v = L[el.dataset.i18nPh]; if (typeof v === 'string') el.placeholder = v; });
  $('#langBtn').textContent = state.lang === 'ar' ? 'EN' : 'عربي';
  $$('.wa-link').forEach(a => a.href = waLink(t('wa_generic')));
  renderFilters(); renderProducts(); renderCart(); renderInsta();
}
$('#langBtn').onclick = () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; applyLang(); };

/* ---------------- Init ---------------- */
function init() {
  renderMarquee();
  renderFilters();
  renderProducts();
  renderCart();
  renderInsta();
  if (PAGE === 'catalog') initRange();
  attachTilt($$('.tilt'));
  observeReveals();
  $$('.count').forEach(el => countIO.observe(el));
  initParallax();
  initMagnetic();

  // stagger reveal delays inside grids
  $$('.why-grid .reveal, .testi-grid .reveal, .how-grid .reveal').forEach((el, i) => el.style.transitionDelay = (i % 4) * .1 + 's');

  // Full-catalog controls are only rendered on catalog.html.
  if (PAGE === 'catalog') {
    $('#searchInput').addEventListener('input', e => { state.search = e.target.value.trim(); renderProducts(); });
    $('#sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderProducts(); });
    $('#viewGrid').onclick = () => { state.view = 'grid'; $('#viewGrid').classList.add('active'); $('#viewList').classList.remove('active'); renderProducts(); };
    $('#viewList').onclick = () => { state.view = 'list'; $('#viewList').classList.add('active'); $('#viewGrid').classList.remove('active'); renderProducts(); };
    $('#stockOnly').addEventListener('change', e => { state.stockOnly = e.target.checked; renderProducts(); });
    $('#clearFilters').onclick = resetFilters;
    $('#emptyReset').onclick = resetFilters;
    $('#filtersToggle').onclick = () => { $('#filters').classList.add('open'); $('#drawerOverlay').classList.add('open'); document.body.style.overflow = 'hidden'; };
    $('#filtersClose').onclick = () => { $('#filters').classList.remove('open'); $('#drawerOverlay').classList.remove('open'); document.body.style.overflow = ''; };
  }

  // seasonal CTA
  $$('[data-filter-season]').forEach(a => a.addEventListener('click', () => { state.seasonalOnly = true; renderProducts(); }));

  // cart drawer
  const openDrawer = () => { $('#cartDrawer').classList.add('open'); $('#drawerOverlay').classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeDrawer = () => { $('#cartDrawer').classList.remove('open'); $('#drawerOverlay').classList.remove('open'); if ($('#filters')) $('#filters').classList.remove('open'); $('#navLinks').classList.remove('open'); $('#burger').classList.remove('open'); document.body.style.overflow = ''; };
  $('#cartOpen').onclick = openDrawer;
  $('#cartClose').onclick = closeDrawer;
  $('#drawerOverlay').onclick = closeDrawer;
  $('#cartSend').onclick = sendCartWhatsApp;
  $('#cartClear').onclick = () => { state.cart.clear(); saveCart(); renderCart(); toast(t('toast_cleared')); };

  // modal
  $('#modalClose').onclick = closeModal;
  $('#modalOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeDrawer(); } });

  // mobile nav
  $('#burger').onclick = () => { $('#navLinks').classList.toggle('open'); $('#burger').classList.toggle('open'); };
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => { $('#navLinks').classList.remove('open'); $('#burger').classList.remove('open'); }));

  // header & to-top on scroll
  addEventListener('scroll', () => {
    $('#navbar').classList.toggle('scrolled', scrollY > 30);
    $('#toTop').classList.toggle('show', scrollY > 600);
  }, { passive: true });
  $('#toTop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

  // generic WhatsApp links
  $$('.wa-link').forEach(a => a.href = waLink(t('wa_generic')));

  // contact form → WhatsApp
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#cfName').value.trim(), ph = $('#cfPhone').value.trim(), m = $('#cfMsg').value.trim();
    window.open(waLink(t('wa_form')(n, ph, m)), '_blank');
  });

  // preloader
  let p = 0;
  const iv = setInterval(() => { p = Math.min(p + 18, 100); $('#preBarFill').style.width = p + '%'; if (p >= 100) clearInterval(iv); }, 120);
  const hide = () => setTimeout(() => $('#preloader').classList.add('done'), 500);
  document.readyState === 'complete' ? hide() : addEventListener('load', hide);
  setTimeout(() => $('#preloader').classList.add('done'), 2800); // safety
}
document.addEventListener('DOMContentLoaded', init);
