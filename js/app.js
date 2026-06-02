/* ==============================================
   ENDRA - Handmade Boho Jewelry
   Shared JavaScript (Vanilla JS)
   ============================================== */

// ─── Language System ───
let currentLang = localStorage.getItem('endra_lang') || 'en';

// ─── Full Content Keys ───
const CONTENT_KEYS = [
  // Hero
  'heroTitle','heroSubtitle',
  // Featured
  'featuredLabel','featuredTitle','featuredDesc','featuredViewAll',
  // Story
  'storyLabel','storyTitle','storyDesc','storyCta',
  // Custom CTA
  'customLabel','customTitle','customDesc','customCta',
  // Why
  'whyLabel','whyTitle','whyDesc','whyHandcraftedTitle','whyHandcraftedDesc','whyEthicalTitle','whyEthicalDesc','whyLastingTitle','whyLastingDesc',
  // Catalog
  'catalogLabel','catalogTitle','catalogDesc','catalogFilter','catalogAll','catalogPieces','catalogCtaTitle','catalogCtaDesc','catalogCtaBtn',
  // Product Detail
  'productBreadcrumbHome','productBreadcrumbCatalog','productStatusInstock','productStatusOutstock','productStatusRedesign','productDetails','productMaterials','productSize','productGuaranteeTitle','productGuaranteeDesc','productContactBtn','productCustomizeBtn','productRelatedLabel','productRelatedTitle','productViewdetails',
  // Custom Design Page
  'customPageLabel','customPageTitle','customPageSubtitle','customProcessLabel','customProcessTitle','customStepsLabel','customStepsTitle','customStep1Title','customStep1Desc','customStep2Title','customStep2Desc','customStep3Title','customStep3Desc','customStep4Title','customStep4Desc','customFormLabel','customFormTitle','customFormDesc','customFormName','customFormEmail','customFormPhone','customFormType','customFormTypeSelect','customFormRing','customFormBracelet','customFormNecklace','customFormEarrings','customFormAnklet','customFormPendant','customFormSet','customFormOther','customFormStory','customFormStyle','customFormBudget','customFormBudgetSelect','customFormBudget1','customFormBudget2','customFormBudget3','customFormBudget4','customFormNotes','customFormSubmit','customFormNoblig','customThanksTitle','customThanksDesc',
  // About Page
  'aboutLabel','aboutTitle','aboutSubtitle','aboutBeginningLabel','aboutBeginningTitle','aboutBeginningDesc','aboutValuesLabel','aboutValuesTitle','aboutIntentionTitle','aboutIntentionDesc','aboutEarthTitle','aboutEarthDesc','aboutCommunityTitle','aboutCommunityDesc','aboutProcessLabel','aboutProcessTitle','aboutStep1Title','aboutStep1Desc','aboutStep2Title','aboutStep2Desc','aboutStep3Title','aboutStep3Desc','aboutStep4Title','aboutStep4Desc','aboutCtaLabel','aboutCtaTitle','aboutCtaBtn1','aboutCtaBtn2',
  // Contact Page
  'contactLabel','contactTitle','contactDesc','contactConnectTitle','contactConnectDesc','contactEmailLabel','contactPhoneLabel','contactAddressLabel','contactStudio','contactAppt','contactGiftTitle','contactGiftDesc','contactFormName','contactFormEmail','contactFormSubject','contactFormMessage','contactFormSubmit','contactFormRespond','contactThanksTitle','contactThanksDesc',
  // FAQ
  'faqLabel','faqTitle','faqShippingQ','faqShippingA','faqResizingQ','faqResizingA','faqReturnsQ','faqReturnsA','faqGemstonesQ','faqGemstonesA','faqCareQ','faqCareA',
  // Social
  'socialLabel','socialTitle','socialDesc','socialCta',
  // Navigation
  'navCollection','navStory','navCustom','navContact',
  // Footer
  'footerTagline','footerText','footerExplore','footerSupport','footerContact','footerAdmin','footerPrivacy','footerTerms',
  // Cart
  'cartTitle','cartEmpty','cartTotal','cartCheckout',
  // Admin
  'adminTitle','adminLoginDesc','adminLoginBtn','adminLoginDefault','adminNavDashboard','adminNavProducts','adminNavBrand','adminNavImages','adminNavContent','adminNavInquiries','adminNavAdvanced','adminLogout','adminViewsite','adminSave','adminCancel','adminEdit','adminDelete','adminAdd',
  // Misc
  'scrollText','sinceText',
];

// ─── Default Content (EN / RU / AZ) ───
function makeDefaultContent() {
  const en = {};
  const ru = {};
  const az = {};

  // Helper to set all three
  function set(key, e, r, a) { en[key] = e; ru[key] = r; az[key] = a; }

  // Hero
  set('heroTitle','Wear the <em>Story</em> You Carry','Носите <em>Историю</em>, Которую Вы Несёте','Daşıdığınız <em>Hekayəni</em> Geyin');
  set('heroSubtitle','Handcrafted jewelry born from ancient traditions, natural gemstones, and the belief that every piece should hold meaning beyond its beauty.','Ювелирные изделия ручной работы, рождённые из древних традиций, природных драгоценных камней и веры в то, что каждое украшение должно нести смысл.','Qədim ənənələrdən, təbii qiymətli daşlardan və hər bir parçanın gözəlliyinə çox daşımalı olduğuna inamdan doğan əl işi zinət əşyaları.');

  // Featured
  set('featuredLabel','Curated For You','Подборка Для Вас','Sizin Üçün Seçilmiş');
  set('featuredTitle','Featured <em>Collection</em>','Избранная <em>Коллекция</em>','Seçilmiş <em>Kolleksiya</em>');
  set('featuredDesc','Each piece in our curated collection has been chosen for its unique character and the story it carries.','Каждое изделие в нашей коллекции было выбрано за его уникальный характер и историю.','Kolleksiyamızdakı hər bir parça öz unikal xarakteri və daşıdığı hekayəyə görə seçilib.');
  set('featuredViewAll','View Full Collection','Смотреть Всю Коллекцию','Bütün Kolleksiyanı Gör');

  // Story
  set('storyLabel','The Beginning','Начало','Başlanğıc');
  set('storyTitle','Our <em>Story</em>','Наша <em>История</em>','Bizim <em>Hekayəmiz</em>');
  set('storyDesc','From a small studio in the heart of Sedona, we create jewelry that bridges ancient wisdom and modern elegance.','В небольшой студии в сердце Седоны мы создаём украшения, соединяющие древнюю мудрость и современную элегантность.','Sedonanın ürəyindəki kiçik studiyamızda qədim biliklərlə müasir zərafəti birləşdirən zinət əşyaları yaradırıq.');
  set('storyCta','Read Our Full Story','Читать Нашу Историю','Tam Hekayəmizi Oxu');

  // Custom CTA
  set('customLabel','Bespoke Creations','Эксклюзивные Создания','Eksklüziv Yaradıcılıq');
  set('customTitle','Create Your <em>Unique</em> Piece','Создайте Свой <em>Уникальный</em> Шедевр','Özünəxas <em>Əl işin</em> Yarat');
  set('customDesc','Have a story you want to wear? A memory you want to hold close? We would love to create a custom piece just for you.','Есть история, которую хотите носить с собой? Мы с радостью создадим для вас индивидуальное украшение.','Daşımaq istədiyiniz bir hekayə var? Sizin üçün xüsusi bir parça yaratmaqdan məmnun olarıq.');
  set('customCta','Start Your Design','Начать Дизайn','Dizayna Başla');

  // Why
  set('whyLabel','Our Promise','Наше Обещание','Bizim Sözümüz');
  set('whyTitle','Why Choose <em>Endra</em>','Почему <em>Endra</em>','Niyə <em>Endra</em>');
  set('whyDesc','Every piece of Endra jewelry is created with intention, crafted with care, and designed to last a lifetime.','Каждое украшение Endra создаётся с намерением, изготавливается с заботой и рассчитано на всю жизнь.','Endra-nın hər bir zinət əşyası niyyət ilə yaradılır, qayğı ilə hazırlanır və ömür boyu davam edəcək şəkildə dizayn edilir.');
  set('whyHandcraftedTitle','Handcrafted','Ручная Работа','Əl işi');
  set('whyHandcraftedDesc','Every piece is made by hand in our Sedona studio. No mass production — just skilled hands and passionate hearts.','Каждое украшение создано вручную в нашей студии в Седоне. Никакого массового производства.','Hər bir parça Sedonadakı studiyamızda əl ilə hazırlanır. Kütləvi istehsal yoxdur.');
  set('whyEthicalTitle','Ethical Stones','Этичные Камни','Etik Daşlar');
  set('whyEthicalDesc','We source our gemstones directly from ethical miners. Every stone has a known origin and a story of responsible stewardship.','Мы закупаем драгоценные камни напрямую у этичных шахтёров. Каждый камень имеет известное происхождение.','Qiymətli daşlarımızı birbaşa etik mədənçilərdən alırıq. Hər daşın bilinən mənşəyi var.');
  set('whyLastingTitle','Made to Last','Создано Навеки','Əbədi Qurulub');
  set('whyLastingDesc','Using solid sterling silver, gold plating, and natural gemstones, our pieces are built to become heirlooms.','Используя стерлинговое серебро, позолоту и природные драгоценные камни, наши украшения созданы стать семейными реликвиями.','Sterlinq gümüşü, qızıl örtük və təbii qiymətli daşlardan istifadə edərək, parçalarımız ailə yadigarları olmaq üçün yaradılıb.');

  // Catalog
  set('catalogLabel','Discover','Откройте','Kəşf Et');
  set('catalogTitle','Our <em>Collection</em>','Наша <em>Коллекция</em>','Bizim <em>Kolleksiyamız</em>');
  set('catalogDesc','Explore our handcrafted pieces, each with its own story and soul.','Исследуйте наши изделия ручной работы, каждое со своей историей и душой.','Öz hekayəsi və ruhu olan əl işi parçalarımızı kəşf edin.');
  set('catalogFilter','Filter:','Фильтр:','Filtr:');
  set('catalogAll','All','Все','Hamısı');
  set('catalogPieces','Pieces','Изделий','Parça');
  set('catalogCtaTitle','Cannot Find What You Seek?','Не Нашли То, Что Искали?','Axtardığın Şeyi Tapmadın?');
  set('catalogCtaDesc','Every great piece begins with a whisper of an idea. Share your vision with us, and together we will create something extraordinary.','Каждый великий шедевр начинается с тихого шёпота идеи. Поделитесь с нами своим видением.','Hər böyük şedevr bir ideyanın pıçıltısı ilə başlayır. Bizimlə vizyonunu bölüş.');
  set('catalogCtaBtn','Create Custom Piece','Создать Индивидуальный Шедевр','Fərdi Əşya Yarat');

  // Product Detail
  set('productBreadcrumbHome','Home','Главная','Əsas');
  set('productBreadcrumbCatalog','Collection','Коллекция','Kolleksiya');
  set('productStatusInstock','In Stock','В Наличии','Stokda Var');
  set('productStatusOutstock','Out of Stock','Нет в Наличии','Stokda Yoxdur');
  set('productStatusRedesign','Can Be Redesigned','Можно Переделать','Yenidən Dizayn Oluna Bilər');
  set('productDetails','Details','Детали','Təfərrüatlar');
  set('productMaterials','Materials','Материалы','Materiallar');
  set('productSize','Size','Размер','Ölçü');
  set('productGuaranteeTitle','Quality Guarantee','Гарантия Качества','Keyfiyyət Zəmanəti');
  set('productGuaranteeDesc','Each piece comes with a certificate of authenticity and our lifetime craftsmanship guarantee. Free resizing within 30 days.','Каждое изделие поставляется с сертификатом подлинности и пожизненной гарантией качества. Бесплатная корректировка размера в течение 30 дней.','Hər parça autentliklik sertifikatı və ömürlük sənətkarlıq zəmanətimizlə birlikdə gəlir. 30 gün ərzində ölçünü pulsuz dəyişdirmə.');
  set('productContactBtn','Contact to Order','Связаться для Заказа','Sifariş üçün Əlaqə');
  set('productCustomizeBtn','Customize This Design','Изменить Этот Дизайн','Bu Dizaynı Fərdiləşdir');
  set('productRelatedLabel','You May Also Love','Вам Также Может Понравиться','Sənə də Xoşuna Gələ Bilər');
  set('productRelatedTitle','Similar Treasures','Похожие Сокровища','Oxşar Xəzinələr');
  set('productViewdetails','View Details','Подробнее','Ətraflı Bax');

  // Custom Design Page
  set('customPageLabel','Bespoke','Эксклюзив','Eksklüziv');
  set('customPageTitle','Custom Design','Индивидуальный Дизайн','Fərdi Dizayn');
  set('customPageSubtitle','Your story, your vision, your unique piece of wearable art.','Ваша история, ваше видение, ваше уникальное произведение wearable искусства.','Sənin hekayən, sənin vizyonun, sənin unikal geyilə bilən incəsənət əsərin.');
  set('customProcessLabel','The Process','Процесс','Proses');
  set('customProcessTitle','A Piece of Your Story','Часть Вашей Истории','Sənin Hekayənin Bir Hissəsi');
  set('customStepsLabel','Journey','Путь','Səyahət');
  set('customStepsTitle','How It Works','Как Это Работает','Bu Necə İşləyir');
  set('customStep1Title','Share Your Vision','Поделитесь Видением','Vizyonunu Bölüş');
  set('customStep1Desc','Tell us about the piece you imagine. What story does it tell? What feelings should it evoke?','Расскажите нам об украшении, которое вы представляете.','Təsəvvür etdiyin parça haqqında danış.');
  set('customStep2Title','Design Together','Дизайн Вместе','Birlikdə Dizayn Et');
  set('customStep2Desc','We create sketches and source stones. You review, we refine. A true collaboration.','Мы создаём эскизы и подбираем камни. Вы смотрите, мы дорабатываем.','Eskizlər yaradır və daşlar seçirik. Sən baxırsan, biz təkmilləşdiririk.');
  set('customStep3Title','Handcrafted With Love','Ручная Работа с Любовью','Sevgi ilə Əl işi');
  set('customStep3Desc','Our artisans bring the design to life using traditional techniques. We share progress photos.','Наши мастера оживляют дизайн, используя традиционные техники.','Ustalarımız ənənəvi texnikalar istifadə edərək dizaynı həyata keçirirlər.');
  set('customStep4Title','Blessing & Delivery','Благословение и Доставка','Xeyir-Dua və Çatdırma');
  set('customStep4Desc','Your piece is cleansed with sage and delivered in eco-friendly packaging with a certificate of authenticity.','Перед упаковкой каждое изделие очищается шалфеем и лунным светом.','Parça adaçayı ilə təmizlənir və eko-paketlə autentliklik sertifikatı ilə çatdırılır.');
  set('customFormLabel','Begin','Начните','Başla');
  set('customFormTitle','Tell Us Your Story','Расскажите Нам Вашу Историю','Hekayəni Danış');
  set('customFormDesc','Fill out the form below and we will get back to you within 48 hours.','Заполните форму ниже, и мы свяжемся с вами в течение 48 часов.','Aşağıdakı formu doldur və 48 saat ərzində səninlə əlaqə saxlayacağıq.');
  set('customFormName','Your Name *','Ваше Имя *','Adın *');
  set('customFormEmail','Email Address *','Email Адрес *','Email Ünvanı *');
  set('customFormPhone','Phone Number','Номер Телефона','Telefon Nömrəsi');
  set('customFormType','Type of Accessory *','Тип Украшения *','Zinət Əşyası Növü *');
  set('customFormTypeSelect','Select type','Выберите тип','Növ seç');
  set('customFormRing','Ring','Кольцо','Üzük');
  set('customFormBracelet','Bracelet','Браслет','Qolbaq');
  set('customFormNecklace','Necklace','Ожерелье','Boyunbağı');
  set('customFormEarrings','Earrings','Серьги','Sırğa');
  set('customFormAnklet','Anklet','Браслет на ногу','Ayaq bilərzik');
  set('customFormPendant','Pendant','Подвеска','Asqı');
  set('customFormSet','Set','Комплект','Dəst');
  set('customFormOther','Other','Другое','Digər');
  set('customFormStory','Your Story, Memory, or Idea *','Ваша История или Идея *','Sənin Hekayən *');
  set('customFormStyle','Preferred Style & Colors','Предпочитаемый Стиль и Цвета','Üstünlük Verilən Üslub');
  set('customFormBudget','Budget Range','Бюджет','Büdcə');
  set('customFormBudgetSelect','Select range','Выберите диапазон','Aralıq seç');
  set('customFormBudget1','$100 - $200','$100 - $200','$100 - $200');
  set('customFormBudget2','$200 - $400','$200 - $400','$200 - $400');
  set('customFormBudget3','$400 - $600','$400 - $600','$400 - $600');
  set('customFormBudget4','$600+','$600+','$600+');
  set('customFormNotes','Additional Notes','Дополнительные Примечания','Əlavə Qeydlər');
  set('customFormSubmit','Submit Custom Request','Отправить Запрос','Sorğu Göndər');
  set('customFormNoblig','No obligation until design is approved.','Без обязательств до утверждения дизайна.','Dizayn təsdiqlənənə qədər öhdəlik yoxdur.');
  set('customThanksTitle','Thank You!','Спасибо!','Təşəkkürlər!');
  set('customThanksDesc','We have received your request and will contact you within 48 hours.','Мы получили ваш запрос и свяжемся с вами в течение 48 часов.','Sorğunuzu aldıq və 48 saat ərzində sizinlə əlaqə saxlayacağıq.');

  // About
  set('aboutLabel','Since 2019','С 2019 года','2019-cu ildən');
  set('aboutTitle','Our Story','Наша История','Bizim Hekayəmiz');
  set('aboutSubtitle','Where ancient craft meets modern soul.','Где древнее ремесло встречает современную душу.','Qədim sənətkarlığın müasir ruhla görüşdüyü yer.');
  set('aboutBeginningLabel','The Beginning','Начало','Başlanğıc');
  set('aboutBeginningTitle','Rooted in Tradition','Укоренены в Традиции','Ənənəyə Bağlı');
  set('aboutBeginningDesc','Every piece begins as a sketch inspired by the landscapes around us — the red rocks at sunset, the desert wildflowers, the endless starlit skies. Our artisans then bring these visions to life using time-honored techniques.','Каждое изделие начинается с эскиза, вдохновлённого окружающими нас пейзажами.','Hər bir parça ətrafımızdakı mənzərələrdən ilhamlanan eskizlə başlayır.');
  set('aboutValuesLabel','Principles','Принципы','Prinsiplər');
  set('aboutValuesTitle','What We Believe','Во Что Мы Верим','Nəyə İnanırıq');
  set('aboutIntentionTitle','Made With Intention','Создано с Намерением','Niyyətlə Yaradılıb');
  set('aboutIntentionDesc','We never create without purpose. Every curve, every stone placement, every texture supports the story.','Мы никогда не создаём без цели. Каждая кривая, каждый камень, каждая текстура поддерживают историю.','Biz heç vaxt məqsədsiz yaratmırıq. Hər əyri, hər daş yerləşdirmə, hər tekstur hekayəni dəstəkləyir.');
  set('aboutEarthTitle','Earth Conscious','Эко-Сознательность','Yer Kürəsinə Sayğı');
  set('aboutEarthDesc','From recycled metals to ethically sourced stones, we tread lightly. Our packaging is plastic-free.','От переработанных металлов до этично добытых камней — мы ступаем легко. Наша упаковка без пластика.','Təkrar emal edilmiş metallardan etik mənşəli daşlara qədər — biz yüngül addımlayırıq. Paketləməmiz plastiksizdir.');
  set('aboutCommunityTitle','Community First','Сообщество Прежде Всего','Cəmiyyət Əvvəlcə');
  set('aboutCommunityDesc','We partner with artisan communities worldwide, ensuring fair wages and preserving traditional crafts.','Мы сотрудничаем с мастерскими сообществами по всему миру, обеспечивая справедливую оплату.','Dünya üzrə sənətkar icmaları ilə əməkdaşlıq edirik, ədalətli əmək haqqı təmin edirik.');
  set('aboutProcessLabel','Craft','Ремесло','Sənətkarlıq');
  set('aboutProcessTitle','Our Process','Наш Процесс','Bizim Prosesimiz');
  set('aboutStep1Title','Inspiration','Вдохновение','İlham');
  set('aboutStep1Desc','Every piece begins with a spark — a desert sunset, a poem, a conversation, a dream. We sketch, research, and let the idea evolve.','Каждое изделие начинается с искры — пустынный закат, стихотворение, разговор, мечта.','Hər bir parça bir qığılcımla başlayır — səhra günəşi, bir şeir, bir söhbət, bir yuxu.');
  set('aboutStep2Title','Stone Selection','Выбор Камней','Daş Seçimi');
  set('aboutStep2Desc','We hand-select each gemstone, looking beyond perfection to find character.','Мы вручную отбираем каждый драгоценный камень, ища не безупречность, а характер.','Hər bir qiymətli daşı əl ilə seçirik, mükəmməllik yox, xarakter axtarırıq.');
  set('aboutStep3Title','Handcrafting','Ручная Работа','Əl ilə Sənətkarlıq');
  set('aboutStep3Desc','Using traditional metalsmithing — soldering, forging, stone setting, finishing — each piece is built by hand in our Sedona studio.','Используя традиционные ювелирные техники — пайку, ковку, закрепку камней, отделку.','Qədim metallar emalı texnikalarından — lehimləmə, döymə, daş quraşdırma, son tamamlama.');
  set('aboutStep4Title','Blessing & Delivery','Благословение и Доставка','Xeyir-Dua və Çatdırma');
  set('aboutStep4Desc','Before packaging, each piece is cleansed with sage and moonlight. Then it travels to you in our signature eco-friendly packaging.','Перед упаковкой каждое изделие очищается шалфеем и лунным светом.','Paketləmədən əvvəl hər parça adaçayı və ay işığı ilə təmizlənir.');
  set('aboutCtaLabel','Join Us','Присоединяйтесь','Qoşul');
  set('aboutCtaTitle','Be Part of the Story','Станьте Частью Истории','Hekayənin Bir Hissəsi Ol');
  set('aboutCtaBtn1','Explore Collection','Смотреть Коллекцию','Kolleksiyanı Kəşf Et');
  set('aboutCtaBtn2','Create Custom Piece','Создать Индивидуальный Шедевр','Fərdi Əşya Yarat');

  // Contact
  set('contactLabel','Hello','Привет','Salam');
  set('contactTitle','Get in <em>Touch</em>','Свяжитесь <em>С Нами</em>','Əlaqə <em>Saxla</em>');
  set('contactDesc','We would love to hear from you. Whether you have a question about a piece or want to discuss a custom design.','Мы будем рады услышать вас. Независимо от того, есть ли у вас вопрос или вы хотите обсудить индивидуальный дизайн.','Sizdən xəbər almaq istərdik. İstər bir parça haqqında sualınız olsun, istərsə də fərdi dizayn müzakirə etmək istəyin.');
  set('contactConnectTitle','Let Us Connect','Давайте Общаться','Gəlin Əlaqə Saxlayaq');
  set('contactConnectDesc','Whether you are interested in a piece from our collection, want to discuss a custom design, or simply have a question, we are here to listen.','Независимо от того, интересует ли вас изделие из нашей коллекции, вы хотите обсудить индивидуальный дизайн или у вас просто есть вопрос — мы здесь.','Kolleksiyamızdakı bir parça sizi maraqlandırır, fərdi dizayn müzakirə etmək istəyirsiniz və ya sadəcə bir sualınız var — biz buradayıq.');
  set('contactEmailLabel','Email','Email','Email');
  set('contactPhoneLabel','Phone','Телефон','Telefon');
  set('contactAddressLabel','Studio','Студия','Studiya');
  set('contactStudio','Sedona, Arizona','Седона, Аризона','Sedona, Arizona');
  set('contactAppt','Visits by appointment only','Визиты по предварительной записи','Yalnız öncədən razılaşdırılmış görüşlər');
  set('contactGiftTitle','Gift Cards Available','Подарочные Карты','Hədiyyə Kartları Mövcuddur');
  set('contactGiftDesc','Give the gift of choice with an Endra gift card. Available in any amount, never expires.','Подарите выбор с подарочной картой Endra. Доступна в любой сумме.','Endra hədiyyə kartı ilə seçim hədiyyə edin. İstənilən məbləğdə, son istifadə tarixi yoxdur.');
  set('contactFormName','Your Name *','Ваше Имя *','Adın *');
  set('contactFormEmail','Email Address *','Email Адрес *','Email Ünvanı *');
  set('contactFormSubject','Subject','Тема','Mövzu');
  set('contactFormMessage','Message *','Сообщение *','Mesaj *');
  set('contactFormSubmit','Send Message','Отправить Сообщение','Mesaj Göndər');
  set('contactFormRespond','We typically respond within 24 hours during business days.','Мы обычно отвечаем в течение 24 часов в рабочие дни.','Adətən iş günləri ərzində 24 saat ərzində cavab veririk.');
  set('contactThanksTitle','Thank You!','Спасибо!','Təşəkkürlər!');
  set('contactThanksDesc','We have received your message and will get back to you within 24 hours.','Мы получили ваше сообщение и ответим вам в течение 24 часов.','Mesajınızı aldıq və 24 saat ərzində sizə cavab verəcəyik.');

  // FAQ
  set('faqLabel','Help','Помощь','Kömək');
  set('faqTitle','Frequently Asked','Часто Задаваемые Вопросы','Tez-tez Verilən Suallar');
  set('faqShippingQ','How long does shipping take?','Как долго идёт доставка?','Çatdırılma nə qədər çəkir?');
  set('faqShippingA','Domestic orders typically arrive within 3-5 business days. International shipping takes 7-14 business days. Each piece is carefully packaged with tracking and insurance.','Внутренние заказы обычно прибывают в течение 3-5 рабочих дней. Международная доставка занимает 7-14 рабочих дней.','Daxili sifarişlər adətən 3-5 iş günü ərzində çatdırılır. Beynəlxalq çatdırılma 7-14 iş günü çəkir.');
  set('faqResizingQ','Do you offer resizing?','Предлагаете ли вы изменение размера?','Ölçü dəyişdirilməsi təklif edirsinizmi?');
  set('faqResizingA','Yes! We offer one complimentary resizing within 30 days of purchase. After that, resizing is available for a nominal fee.','Да! Мы предлагаем одно бесплатное изменение размера в течение 30 дней после покупки.','Bəli! Alışdan sonra 30 gün ərzində bir pulsuz ölçü dəyişikliyi təklif edirik.');
  set('faqReturnsQ','What is your return policy?','Какова ваша политика возврата?','Qaytarma siyasətiniz necədir?');
  set('faqReturnsA','We accept returns within 14 days of delivery for a full refund or exchange. Custom pieces are non-refundable but we work with you until you love it.','Мы принимаем возвраты в течение 14 дней после доставки для полного возврата средств или обмена.','Çatdırılmadan sonra 14 gün ərzində tam geri ödəmə və ya dəyişmə üçün qaytarma qəbul edirik.');
  set('faqGemstonesQ','Are your gemstones natural?','Ваши драгоценные камни натуральные?','Qiymətli daşlarınız təbii midir?');
  set('faqGemstonesA','All our gemstones are 100% natural and ethically sourced. We work directly with small-scale miners. Each stone comes with origin information.','Все наши драгоценные камни на 100% натуральные и этично добытные.','Bütün qiymətli daşlarımız 100% təbii və etik mənşəlidir.');
  set('faqCareQ','How do I care for my jewelry?','Как ухаживать за моими украшениями?','Zinət əşyalarıma qayğı göstərməliyəm?');
  set('faqCareA','Store pieces separately, clean gently with a soft cloth, avoid harsh chemicals and prolonged water contact. A detailed care guide is included with every purchase.','Храните изделия отдельно, аккуратно протирайте мягкой тканью, избегайте агрессивных химикатов.','Parçaları ayrı-ayrı saxlayın, yumşaq parça ilə təmizləyin, kəskin kimyəvilərdən qaçının.');

  // Social
  set('socialLabel','Stay Connected','Будьте на Связи','Əlaqədə Qal');
  set('socialTitle','Follow Our Journey','Следите за Нашим Путём','Səyahətimizi İzlə');
  set('socialDesc','Join our community for new collections, behind-the-scenes stories, and exclusive offers.','Присоединяйтесь к нашему сообществу для новых коллекций, эксклюзивных историй.','Yeni kolleksiyalar, arxa plan hekayələri və eksklüziv təkliflər üçün icmamıza qoşul.');
  set('socialCta','Get in Touch','Связаться','Əlaqə Saxla');

  // Nav
  set('navCollection','Collection','Коллекция','Kolleksiya');
  set('navStory','Our Story','Наша История','Bizim Hekayəmiz');
  set('navCustom','Custom Design','Индивидуальный Дизайн','Fərdi Dizayn');
  set('navContact','Contact','Контакты','Əlaqə');

  // Footer
  set('footerTagline','Handcrafted boho jewelry made with natural gemstones and ancient wisdom. Each piece tells a story.','Украшения бохо ручной работы из натуральных драгоценных камней и древней мудрости.','Təbii qiymətli daşlardan və qədim biliklərdən əl ilə hazırlanmış boho zinət əşyaları.');
  set('footerText','Handcrafted with love in Sedona, Arizona','Сделано с любовью в Седоне, Аризона','Sedonada, Arizonada sevgi ilə hazırlanmışdır');
  set('footerExplore','Explore','Навигация','Naviqasiya');
  set('footerSupport','Support','Поддержка','Dəstək');
  set('footerContact','Contact','Контакты','Əlaqə');
  set('footerAdmin','Admin','Админ','Admin');
  set('footerPrivacy','Privacy','Конфиденциальность','Məxfilik');
  set('footerTerms','Terms','Условия','Şərtlər');

  // Cart
  set('cartTitle','Your Cart','Ваша Корзина','Səbətiniz');
  set('cartEmpty','Your cart is empty','Ваша корзина пуста','Səbətiniz boşdur');
  set('cartTotal','Total','Итого','Cəmi');
  set('cartCheckout','Checkout','Оформить Заказ','Sifariş Et');

  // Admin
  set('adminTitle','Admin Panel','Панель Администратора','İdarə Paneli');
  set('adminLoginDesc','Enter your password to access the dashboard.','Введите пароль для доступа к панели управления.','Panelə giriş üçün şifrənizi daxil edin.');
  set('adminLoginBtn','Access Dashboard','Войти','Giriş');
  set('adminLoginDefault','Default:','По умолчанию:','Standart:');
  set('adminNavDashboard','Dashboard','Панель','Panel');
  set('adminNavProducts','Products','Товары','Məhsullar');
  set('adminNavBrand','Brand & Logo','Бренд и Логотип','Brend və Loqo');
  set('adminNavImages','Images','Изображения','Şəkillər');
  set('adminNavContent','Content','Контент','Məzmun');
  set('adminNavInquiries','Inquiries','Запросы','Sorğular');
  set('adminNavAdvanced','Advanced','Дополнительно','Əlavə');
  set('adminLogout','Logout','Выйти','Çıxış');
  set('adminViewsite','View Website','Смотреть Сайт','Sayta Bax');
  set('adminSave','Save','Сохранить','Yadda Saxla');
  set('adminCancel','Cancel','Отмена','Ləğv Et');
  set('adminEdit','Edit','Редактировать','Redaktə Et');
  set('adminDelete','Delete','Удалить','Sil');
  set('adminAdd','Add','Добавить','Əlavə Et');

  // Misc
  set('scrollText','Scroll','Вниз','Aşağı');
  set('sinceText','Since 2019','С 2019 года','2019-cu ildən');

  return { en, ru, az };
}

const DEFAULT_CONTENT = makeDefaultContent();

// ─── Category Labels ───
const CATEGORY_LABELS = {
  rings: 'Rings', bracelets: 'Bracelets', earrings: 'Earrings', necklaces: 'Necklaces',
  anklets: 'Anklets', pendants: 'Pendants', sets: 'Sets', other: 'Other'
};

// ─── Default Products ───
const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Desert Moon Ring', price: 189, category: 'rings', material: 'Sterling Silver & Moonstone', availability: 'in-stock', image: 'images/product-1.jpg', story: 'Inspired by the luminous desert moon over Sedona red rocks.', description: 'A handcrafted sterling silver ring featuring a natural moonstone centerpiece. The organic band texture mimics the rippled surface of desert sand dunes under moonlight.', size: 'Adjustable 6-9', details: 'Sterling silver (.925), natural rainbow moonstone, oxidized finish. Each stone is unique.' },
  { id: 2, name: 'Turquoise Journey Bracelet', price: 245, category: 'bracelets', material: 'Sterling Silver & Turquoise', availability: 'in-stock', image: 'images/product-2.jpg', story: 'A journey through the Southwest, captured in silver and stone.', description: 'Five hand-selected turquoise cabochons set in sterling silver bezels, connected by hand-forged chain links.', size: '7.5 inch', details: 'Sterling silver, genuine Sleeping Beauty turquoise, toggle clasp.' },
  { id: 3, name: 'Bohemian Leaf Earrings', price: 128, category: 'earrings', material: 'Gold-plated Brass', availability: 'in-stock', image: 'images/product-3.jpg', story: 'Delicate leaves dancing in the warm canyon breeze.', description: 'Intricately textured leaf-shaped earrings with a warm gold finish. Lightweight and perfect for everyday wear.', size: '2.5 inch drop', details: '18k gold-plated brass, surgical steel posts, handcrafted texture.' },
  { id: 4, name: 'Amethyst Spirit Necklace', price: 320, category: 'necklaces', material: 'Sterling Silver & Amethyst', availability: 'in-stock', image: 'images/product-4.jpg', story: 'The stone of spiritual wisdom, cradled in silver.', description: 'A raw amethyst crystal pendant suspended from a hand-woven sterling silver chain.', size: '18 inch chain', details: 'Sterling silver, raw Brazilian amethyst, lobster clasp.' },
  { id: 5, name: 'Sedona Sunset Ring', price: 165, category: 'rings', material: 'Copper & Carnelian', availability: 'in-stock', image: 'images/product-5.jpg', story: 'The fiery colors of a Sedona sunset, captured forever.', description: 'A warm copper band featuring a faceted carnelian stone that glows like the desert sun.', size: 'Sizes 6-10', details: 'Pure copper, faceted carnelian, sealed finish.' },
  { id: 6, name: 'Woven Earth Anklet', price: 85, category: 'anklets', material: 'Waxed Cord & Beads', availability: 'in-stock', image: 'images/product-6.jpg', story: 'Barefoot dances under the stars.', description: 'Hand-woven adjustable anklet with natural wooden beads and brass accents.', size: 'Adjustable 8-10 inch', details: 'Waxed cotton cord, natural wood beads, brass findings.' },
  { id: 7, name: 'Golden Horizon Necklace', price: 295, category: 'necklaces', material: 'Gold Vermeil & Citrine', availability: 'redesign', image: 'images/product-7.jpg', story: 'Where the golden desert meets the endless sky.', description: 'A stunning gold vermeil pendant featuring a pear-shaped citrine gemstone.', size: '20 inch chain', details: '18k gold vermeil over sterling silver, natural citrine, adjustable chain.' },
  { id: 8, name: 'Midnight Garden Pendant', price: 210, category: 'pendants', material: 'Sterling Silver & Onyx', availability: 'out-of-stock', image: 'images/product-8.jpg', story: 'A secret garden blooming under the midnight stars.', description: 'An ornate sterling silver pendant with black onyx center stone and intricate botanical engravings.', size: 'Pendant 1.5 inch', details: 'Sterling silver, natural black onyx, oxidized details, includes chain.' },
];

// ─── Brand Name settings ───
function getBrandSettings() {
  const stored = localStorage.getItem('endra_brand');
  return stored ? JSON.parse(stored) : { name: 'Endra', showName: true };
}
function saveBrandSettings(s) { localStorage.setItem('endra_brand', JSON.stringify(s)); }

// ─── Data Management ───
function getProducts() {
  const stored = localStorage.getItem('endra_products');
  return stored ? JSON.parse(stored) : [...DEFAULT_PRODUCTS];
}
function saveProducts(products) { localStorage.setItem('endra_products', JSON.stringify(products)); }

function getContent(lang) {
  const stored = localStorage.getItem('endra_content_' + lang);
  if (stored) { const c = JSON.parse(stored); const defs = DEFAULT_CONTENT[lang]; for (let k in defs) { if (!(k in c)) c[k] = defs[k]; } return c; }
  return { ...DEFAULT_CONTENT[lang] };
}
function saveContent(lang, content) { localStorage.setItem('endra_content_' + lang, JSON.stringify(content)); }

function getCart() { const s = localStorage.getItem('endra_cart'); return s ? JSON.parse(s) : []; }
function saveCart(cart) { localStorage.setItem('endra_cart', JSON.stringify(cart)); updateCartCount(); }
function addToCart(product) { const cart = getCart(); cart.push(product); saveCart(cart); }
function removeFromCart(index) { const cart = getCart(); cart.splice(index, 1); saveCart(cart); renderCart(); }

function getInquiries() { const s = localStorage.getItem('endra_inquiries'); return s ? JSON.parse(s) : []; }
function saveInquiry(inquiry) { const inquiries = getInquiries(); inquiries.push({ ...inquiry, date: new Date().toISOString() }); localStorage.setItem('endra_inquiries', JSON.stringify(inquiries)); }

function getCustomRequests() { const s = localStorage.getItem('endra_custom_requests'); return s ? JSON.parse(s) : []; }
function saveCustomRequest(req) { const reqs = getCustomRequests(); reqs.push({ ...req, date: new Date().toISOString() }); localStorage.setItem('endra_custom_requests', JSON.stringify(reqs)); }

function getLogo() { return localStorage.getItem('endra_logo') || 'images/endra-logo.png'; }
function saveLogo(dataUrl) { localStorage.setItem('endra_logo', dataUrl); }

function getSiteImages() {
  const stored = localStorage.getItem('endra_images');
  return stored ? JSON.parse(stored) : { hero: 'images/hero.jpg', about: 'images/about.jpg', custom: 'images/custom.jpg' };
}
function saveSiteImage(key, dataUrl) { const images = getSiteImages(); images[key] = dataUrl; localStorage.setItem('endra_images', JSON.stringify(images)); }

// ─── Content Translation ───
function t(key) {
  const content = getContent(currentLang);
  return content[key] || content[key] || key;
}

// ─── Set Language ───
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('endra_lang', lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  applyContent();
}

// ─── Apply all dynamic content ───
function applyContent() {
  const content = getContent(currentLang);
  document.querySelectorAll('[data-content]').forEach(el => {
    const key = el.dataset.content;
    if (content[key] !== undefined) {
      if (el.dataset.html === 'true' || el.tagName === 'TEXTAREA') {
        el.innerHTML = content[key];
      } else {
        el.textContent = content[key];
      }
    }
  });
  // Apply brand name to header if enabled
  const brand = getBrandSettings();
  document.querySelectorAll('.header-brand-name').forEach(el => {
    el.style.display = brand.showName ? 'inline' : 'none';
    el.textContent = brand.name;
  });
}

// ─── Header Scroll ───
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ─── Mobile Menu ───
function toggleMobileMenu() { document.querySelector('.mobile-menu').classList.toggle('open'); }

// ─── Scroll Reveal ───
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── Parallax ───
function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) heroBg.style.transform = `translateY(${y * 0.4}px) scale(1.1)`;
  });
}

// ─── Cart UI ───
function toggleCart() { document.querySelector('.cart-overlay').classList.toggle('open'); document.querySelector('.cart-sidebar').classList.toggle('open'); }
function updateCartCount() {
  const count = getCart().length;
  const badge = document.querySelector('.cart-count');
  if (badge) badge.textContent = count;
}
function renderCart() {
  const cart = getCart();
  const body = document.querySelector('.cart-body');
  const totalEl = document.querySelector('.cart-total-price');
  if (!body) return;
  if (cart.length === 0) { body.innerHTML = '<div class="cart-empty" data-content="cartEmpty">' + t('cartEmpty') + '</div>'; }
  else {
    body.innerHTML = cart.map((item, i) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <button class="cart-item-remove" onclick="removeFromCart(${i})">Remove</button>
        </div>
      </div>`).join('');
  }
  if (totalEl) totalEl.textContent = '$' + cart.reduce((s, i) => s + i.price, 0).toFixed(2);
  updateCartCount();
}

// ─── Render Product Card ───
function renderProductCard(p) {
  const statusClass = p.availability === 'in-stock' ? 'badge-instock' : p.availability === 'out-of-stock' ? 'badge-outstock' : 'badge-redesign';
  const statusKey = p.availability === 'in-stock' ? 'productStatusInstock' : p.availability === 'out-of-stock' ? 'productStatusOutstock' : 'productStatusRedesign';
  const statusText = t(statusKey);
  return `
    <div class="product-card reveal">
      <div class="product-card-img-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-card-img">
        <span class="product-card-badge ${statusClass}">${statusText}</span>
      </div>
      <div class="product-card-body">
        <div class="product-card-name">${p.name}</div>
        <div class="product-card-material">${p.material}</div>
        <div class="product-card-bottom">
          <span class="product-card-price">$${p.price.toFixed(2)}</span>
          <a href="product.html?id=${p.id}" class="product-card-link" data-content="productViewdetails">${t('productViewdetails')}</a>
        </div>
      </div>
    </div>`;
}

// ─── Render Featured Card ───
function renderFeaturedCard(p) {
  return `
    <div class="featured-card reveal">
      <a href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}" class="featured-card-img">
      </a>
      <div class="featured-card-body">
        <div class="featured-card-name">${p.name}</div>
        <div class="featured-card-price">$${p.price.toFixed(2)}</div>
      </div>
    </div>`;
}

// ─── Initialize on DOM ready ───
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initScrollReveal();
  initParallax();
  updateCartCount();
  renderCart();
  applyContent();

  // Set active nav link
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === page) link.classList.add('active');
  });

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  // Cart toggle
  document.querySelector('.cart-btn')?.addEventListener('click', toggleCart);
  document.querySelector('.cart-overlay')?.addEventListener('click', toggleCart);
  document.querySelector('.cart-close')?.addEventListener('click', toggleCart);

  // Mobile menu
  document.querySelector('.mobile-menu-btn')?.addEventListener('click', toggleMobileMenu);

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => { q.classList.toggle('open'); q.nextElementSibling.classList.toggle('open'); });
  });
});
