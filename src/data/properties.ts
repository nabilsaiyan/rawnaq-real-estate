import type { Locale } from "@/i18n/config";

/** A bilingual string. Every piece of user-facing data carries both scripts. */
export type Bi = { en: string; ar: string };

export const t = (value: Bi, locale: Locale) => value[locale];

export type AssetClassId = "office" | "mixed" | "industrial" | "retail";
export type MarketId = "riyadh" | "jeddah" | "eastern" | "dubai" | "abudhabi";
export type StatusId = "available" | "under-offer" | "leased" | "development";
export type PriceBandId = "band-1" | "band-2" | "band-3" | "band-4";

export const assetClasses: { id: AssetClassId; label: Bi; long: Bi }[] = [
  {
    id: "office",
    label: { en: "Office", ar: "مكاتب" },
    long: { en: "Office & Business Districts", ar: "مكاتب ومراكز أعمال" },
  },
  {
    id: "mixed",
    label: { en: "Mixed-use", ar: "متعدد الاستخدامات" },
    long: { en: "Mixed-Use Developments", ar: "مشاريع متعددة الاستخدامات" },
  },
  {
    id: "industrial",
    label: { en: "Industrial", ar: "صناعي" },
    long: { en: "Industrial & Logistics", ar: "أصول صناعية ولوجستية" },
  },
  {
    id: "retail",
    label: { en: "Retail", ar: "تجزئة" },
    long: { en: "Retail & Hospitality", ar: "تجزئة وضيافة" },
  },
];

export const markets: { id: MarketId; label: Bi }[] = [
  { id: "riyadh", label: { en: "Riyadh", ar: "الرياض" } },
  { id: "jeddah", label: { en: "Jeddah", ar: "جدة" } },
  { id: "eastern", label: { en: "Eastern Province", ar: "المنطقة الشرقية" } },
  { id: "dubai", label: { en: "Dubai", ar: "دبي" } },
  { id: "abudhabi", label: { en: "Abu Dhabi", ar: "أبوظبي" } },
];

export const statuses: { id: StatusId; label: Bi }[] = [
  { id: "available", label: { en: "Available", ar: "متاح" } },
  { id: "under-offer", label: { en: "Under offer", ar: "قيد التفاوض" } },
  { id: "leased", label: { en: "Fully leased", ar: "مؤجَّر بالكامل" } },
  { id: "development", label: { en: "Under development", ar: "قيد التطوير" } },
];

/** Guide-price bands, normalised to SAR so AED assets sort alongside. */
export const priceBands: { id: PriceBandId; min: number; max: number }[] = [
  { id: "band-1", min: 0, max: 50_000_000 },
  { id: "band-2", min: 50_000_000, max: 150_000_000 },
  { id: "band-3", min: 150_000_000, max: 400_000_000 },
  { id: "band-4", min: 400_000_000, max: Number.POSITIVE_INFINITY },
];

export interface PropertyImage {
  src: string;
  alt: Bi;
  /** The prompt used to generate this frame — kept beside the asset it feeds. */
  prompt: string;
}

export interface Property {
  slug: string;
  ref: string;
  name: Bi;
  district: Bi;
  assetClass: AssetClassId;
  market: MarketId;
  status: StatusId;
  featured: boolean;
  currency: "SAR" | "AED";
  /** null renders as "price on application". */
  price: number | null;
  /** SAR-normalised value used only for band filtering. */
  priceSar: number | null;
  gla: number;
  landArea?: number;
  floors?: number;
  completed: Bi;
  yieldPct?: string;
  occupancy?: string;
  wault?: Bi;
  tenure: Bi;
  parking?: number;
  serviceCharge?: Bi;
  ejar: Bi;
  certification?: Bi;
  summary: Bi;
  description: Bi[];
  specification: { label: Bi; value: Bi }[];
  connectivity: Bi[];
  documentation: Bi[];
  images: PropertyImage[];
}

const img = (slug: string, n: number, alt: Bi, prompt: string): PropertyImage => ({
  src: `/images/assets/${slug}-0${n}.webp`,
  alt,
  prompt,
});

export const properties: Property[] = [
  {
    slug: "olaya-financial-tower",
    ref: "RWQ-RUH-0114",
    name: {
      en: "Olaya Financial Tower",
      ar: "برج العليا المالي",
    },
    district: { en: "Al Olaya, King Fahd Road", ar: "حي العليا، طريق الملك فهد" },
    assetClass: "office",
    market: "riyadh",
    status: "available",
    featured: true,
    currency: "SAR",
    price: 486_000_000,
    priceSar: 486_000_000,
    gla: 41_800,
    floors: 34,
    completed: { en: "2021", ar: "2021" },
    yieldPct: "7.1%",
    occupancy: "94%",
    wault: { en: "6.4 years", ar: "6.4 سنوات" },
    tenure: { en: "Freehold", ar: "ملكية حرة" },
    parking: 620,
    serviceCharge: { en: "SAR 210 / m² / year", ar: "210 ريال / م² / سنويًا" },
    ejar: {
      en: "All 27 tenancies registered — Ejar",
      ar: "جميع العقود الـ27 مسجّلة عبر إيجار",
    },
    certification: { en: "LEED Gold · Mostadam", ar: "LEED الذهبية · مستدام" },
    summary: {
      en: "A 34-storey Grade A tower on King Fahd Road, let to a covenant-weighted mix of banking, professional services and government-related tenants.",
      ar: "برج من الفئة (أ) بارتفاع 34 دورًا على طريق الملك فهد، مؤجَّر لمزيج متوازن من البنوك وشركات الخدمات المهنية والجهات المرتبطة بالحكومة.",
    },
    description: [
      {
        en: "Olaya Financial Tower occupies a corner plot on King Fahd Road with dual frontage and direct access to the Riyadh Metro Blue Line. Floorplates of 1,240 m² are column-free to the core, which has allowed the asset to absorb both large single-tenant floors and sub-divided professional services suites without capital works.",
        ar: "يشغل برج العليا المالي قطعة ركنية على طريق الملك فهد بواجهتين ومدخل مباشر إلى المسار الأزرق لقطار الرياض. تبلغ مساحة الدور 1,240 م² خالية من الأعمدة حتى النواة، ما أتاح للأصل استيعاب أدوار كاملة لمستأجر واحد وأجنحة مقسّمة لشركات الخدمات المهنية دون أعمال رأسمالية.",
      },
      {
        en: "Rawnaq has administered the asset since 2019. The rent roll was rebased in 2023 on five- and seven-year terms with indexed uplifts, lifting WAULT from 3.1 to 6.4 years and reducing service charge leakage by 18% through a re-tendered facilities contract.",
        ar: "تدير رونق هذا الأصل منذ 2019. أُعيد تسعير كشف الإيجارات في 2023 على مدد من خمس وسبع سنوات مع زيادات مفهرسة، فارتفع متوسط مدة العقود المرجّح من 3.1 إلى 6.4 سنوات، وانخفض تسرّب رسوم الخدمة بنسبة 18% عبر إعادة طرح عقد إدارة المرافق.",
      },
    ],
    specification: [
      {
        label: { en: "Typical floorplate", ar: "مساحة الدور النموذجي" },
        value: { en: "1,240 m² column-free", ar: "1,240 م² خالية من الأعمدة" },
      },
      {
        label: { en: "Core & risers", ar: "النواة والمناور" },
        value: { en: "Central core, 12 lifts", ar: "نواة مركزية، 12 مصعدًا" },
      },
      {
        label: { en: "Power", ar: "التغذية الكهربائية" },
        value: {
          en: "Dual feed + N+1 generation",
          ar: "تغذية مزدوجة + مولدات N+1",
        },
      },
      {
        label: { en: "Facade", ar: "الواجهة" },
        value: {
          en: "Unitised glazing, vertical limestone fins",
          ar: "زجاج وحداتي مع زعانف حجرية رأسية",
        },
      },
      {
        label: { en: "Fit-out condition", ar: "حالة التشطيب" },
        value: { en: "Shell & core / Cat A", ar: "هيكل ونواة / تشطيب فئة (أ)" },
      },
      {
        label: { en: "Metering", ar: "العدادات" },
        value: {
          en: "Sub-metered per demise",
          ar: "عدادات فرعية لكل وحدة مؤجَّرة",
        },
      },
    ],
    connectivity: [
      {
        en: "Direct pedestrian link to the Riyadh Metro Blue Line (Al Olaya station).",
        ar: "ممر مشاة مباشر إلى المسار الأزرق لقطار الرياض (محطة العليا).",
      },
      {
        en: "9 minutes to King Abdullah Financial District via King Fahd Road.",
        ar: "9 دقائق إلى مركز الملك عبدالله المالي عبر طريق الملك فهد.",
      },
      {
        en: "26 minutes to King Khalid International Airport.",
        ar: "26 دقيقة إلى مطار الملك خالد الدولي.",
      },
    ],
    documentation: [
      {
        en: "Title deed clear; no encumbrances registered.",
        ar: "صك ملكية خالٍ من الرهون والقيود.",
      },
      {
        en: "All tenancies registered and indexed through Ejar.",
        ar: "جميع العقود مسجّلة ومفهرسة عبر إيجار.",
      },
      {
        en: "Red Book valuation dated Q1 2026 by a Taqeem-accredited valuer.",
        ar: "تقييم وفق الكتاب الأحمر بتاريخ الربع الأول 2026 من مقيّم معتمد لدى «تقييم».",
      },
    ],
    images: [
      img(
        "olaya-financial-tower",
        1,
        {
          en: "Olaya Financial Tower exterior at dusk with vertical limestone fins",
          ar: "واجهة برج العليا المالي عند الغروب بزعانف حجرية رأسية",
        },
        "Editorial architectural photograph of a 34-storey Grade A office tower in Riyadh at blue-hour dusk, shot from a low three-quarter angle across a wide boulevard. Facade of unitised bronze-tinted glazing framed by deep vertical limestone fins in warm bone tones; interior floors glowing warm. Overall colour grade: deep pine-green sky, burnt clay reflections, bone-coloured stone. Calm, institutional, no people, no visible branding, ultra-sharp, 35mm, high dynamic range.",
      ),
      img(
        "olaya-financial-tower",
        2,
        {
          en: "Double-height lobby in limestone and dark timber",
          ar: "بهو مزدوج الارتفاع بالحجر الجيري والخشب الداكن",
        },
        "Premium double-height office lobby interior, limestone floor and walls, deep pine-green lacquered reception volume, burnt-clay leather bench seating, dark oiled timber slats, indirect warm lighting, a single large abstract textile artwork. Wide symmetrical view, no people, architectural digest quality, warm bone and clay palette, no navy, no gold.",
      ),
      img(
        "olaya-financial-tower",
        3,
        {
          en: "Open-plan office floorplate with city view",
          ar: "دور مكتبي مفتوح بإطلالة على المدينة",
        },
        "Empty Grade A open-plan office floorplate, floor-to-ceiling glazing overlooking a hazy Riyadh skyline at golden hour, exposed raised-access floor edge, bone-coloured carpet, matte clay-orange accent column, linear recessed lighting. Wide angle, no people, crisp, editorial, warm earth palette.",
      ),
    ],
  },

  {
    slug: "rawdah-mixed-use-quarter",
    ref: "RWQ-JED-0087",
    name: { en: "Rawdah Mixed-Use Quarter", ar: "حي الروضة متعدد الاستخدامات" },
    district: { en: "Al Rawdah, Prince Sultan Road", ar: "حي الروضة، طريق الأمير سلطان" },
    assetClass: "mixed",
    market: "jeddah",
    status: "available",
    featured: true,
    currency: "SAR",
    price: 268_000_000,
    priceSar: 268_000_000,
    gla: 33_400,
    landArea: 18_900,
    floors: 12,
    completed: { en: "2023", ar: "2023" },
    yieldPct: "7.6%",
    occupancy: "89%",
    wault: { en: "5.2 years", ar: "5.2 سنوات" },
    tenure: { en: "Freehold", ar: "ملكية حرة" },
    parking: 410,
    serviceCharge: { en: "SAR 165 / m² / year", ar: "165 ريال / م² / سنويًا" },
    ejar: {
      en: "Registered — Ejar (retail and office demises)",
      ar: "مسجَّل عبر إيجار (وحدات التجزئة والمكاتب)",
    },
    certification: { en: "Mostadam · Silver", ar: "مستدام · فضية" },
    summary: {
      en: "Two retail decks beneath eight floors of serviced office and residential, underwritten as a single income stream on a consolidated service charge.",
      ar: "طابقان تجاريان أسفل ثمانية أدوار من المكاتب المخدومة والوحدات السكنية، تُدرَس كتدفق دخل واحد برسوم خدمة موحّدة.",
    },
    description: [
      {
        en: "The quarter was completed in 2023 around a shaded internal courtyard that carries footfall from Prince Sultan Road through to the residential entrance. Retail is anchored by a regional food and beverage operator on a 10-year term; the office decks are let to three professional services firms.",
        ar: "اكتمل المشروع عام 2023 حول فناء داخلي مظلّل ينقل حركة المشاة من طريق الأمير سلطان إلى مدخل الوحدات السكنية. تتصدر التجزئة علامة إقليمية للأغذية والمشروبات بعقد لعشر سنوات، فيما تُؤجَّر الأدوار المكتبية لثلاث شركات خدمات مهنية.",
      },
      {
        en: "The consolidated service charge is the asset's defining feature: retail, office and residential occupiers sit on one apportionment schedule audited annually, which has kept recovery above 94% since handover.",
        ar: "السمة المميزة للأصل هي رسوم الخدمة الموحّدة: يخضع مستأجرو التجزئة والمكاتب والسكن لجدول توزيع واحد يُراجَع سنويًا، ما أبقى نسبة التحصيل فوق 94% منذ التسليم.",
      },
    ],
    specification: [
      {
        label: { en: "Retail units", ar: "الوحدات التجارية" },
        value: { en: "34 units, 60–1,100 m²", ar: "34 وحدة، 60–1,100 م²" },
      },
      {
        label: { en: "Office decks", ar: "الأدوار المكتبية" },
        value: { en: "Levels 3–8", ar: "الأدوار 3–8" },
      },
      {
        label: { en: "Residential", ar: "الوحدات السكنية" },
        value: { en: "64 serviced apartments", ar: "64 شقة مخدومة" },
      },
      {
        label: { en: "Courtyard", ar: "الفناء" },
        value: {
          en: "1,800 m² shaded public realm",
          ar: "1,800 م² نطاق عام مظلّل",
        },
      },
      {
        label: { en: "Facade", ar: "الواجهة" },
        value: {
          en: "Precast stone with mashrabiya screening",
          ar: "حجر مسبق الصب مع مشربيات",
        },
      },
      {
        label: { en: "Loading", ar: "التحميل" },
        value: { en: "Segregated basement service", ar: "خدمة قبو منفصلة" },
      },
    ],
    connectivity: [
      {
        en: "Frontage to Prince Sultan Road with two signalised access points.",
        ar: "واجهة على طريق الأمير سلطان بمدخلين بإشارات مرورية.",
      },
      {
        en: "12 minutes to the Jeddah Corniche.",
        ar: "12 دقيقة إلى كورنيش جدة.",
      },
      {
        en: "31 minutes to King Abdulaziz International Airport.",
        ar: "31 دقيقة إلى مطار الملك عبدالعزيز الدولي.",
      },
    ],
    documentation: [
      {
        en: "Single title covering the whole plot; strata not created.",
        ar: "صك واحد يغطي كامل القطعة دون تجزئة ملكية.",
      },
      {
        en: "Retail and office tenancies registered through Ejar.",
        ar: "عقود التجزئة والمكاتب مسجّلة عبر إيجار.",
      },
      {
        en: "Audited service charge apportionment schedule available.",
        ar: "جدول توزيع رسوم الخدمة المدقّق متاح للاطلاع.",
      },
    ],
    images: [
      img(
        "rawdah-mixed-use-quarter",
        1,
        {
          en: "Mixed-use quarter courtyard with stone colonnade",
          ar: "فناء المشروع متعدد الاستخدامات برواق حجري",
        },
        "Editorial architectural photograph of a contemporary Saudi mixed-use development courtyard at golden hour: precast bone-limestone facade with deep geometric mashrabiya screens casting long shadows, ground-floor retail glazing, planted date palms, warm clay-toned paving. Twelve storeys stepping back above. No people, no branding, wide 24mm view, warm earth palette of bone, clay and deep green, premium and calm.",
      ),
      img(
        "rawdah-mixed-use-quarter",
        2,
        {
          en: "Retail arcade beneath the residential decks",
          ar: "ممر التجزئة أسفل الأدوار السكنية",
        },
        "Interior retail arcade of a premium mixed-use building, double-height, bone limestone floors, deep pine-green steel shopfront frames, warm clay fabric awnings, indirect cove lighting, a slatted timber ceiling. Empty of people, early morning light, editorial architectural photography, warm earth palette, no gold, no navy.",
      ),
      img(
        "rawdah-mixed-use-quarter",
        3,
        {
          en: "Serviced apartment interior with courtyard view",
          ar: "شقة مخدومة بإطلالة على الفناء",
        },
        "Premium serviced apartment living room interior overlooking a planted courtyard, bone plaster walls, deep pine-green upholstered sofa, burnt-clay ceramic accents, oiled oak floors, linen curtains diffusing strong daylight, minimal styling. No people, architectural digest quality, warm earth palette.",
      ),
    ],
  },

  {
    slug: "sudair-logistics-park",
    ref: "RWQ-RUH-0203",
    name: { en: "Sudair Logistics Park", ar: "مجمّع سدير اللوجستي" },
    district: { en: "Sudair City for Industry", ar: "مدينة سدير للصناعة والأعمال" },
    assetClass: "industrial",
    market: "riyadh",
    status: "leased",
    featured: true,
    currency: "SAR",
    price: 198_000_000,
    priceSar: 198_000_000,
    gla: 96_500,
    landArea: 142_000,
    floors: 1,
    completed: { en: "2022", ar: "2022" },
    yieldPct: "8.4%",
    occupancy: "100%",
    wault: { en: "9.1 years", ar: "9.1 سنوات" },
    tenure: { en: "Industrial usufruct — 32 years remaining", ar: "حق انتفاع صناعي — 32 عامًا متبقية" },
    parking: 240,
    serviceCharge: { en: "Triple net — tenant borne", ar: "صافي ثلاثي — على المستأجر" },
    ejar: {
      en: "Registered — Ejar (commercial lease, 10-year term)",
      ar: "مسجَّل عبر إيجار (عقد تجاري لمدة 10 سنوات)",
    },
    summary: {
      en: "Six cross-docked warehouse units on a 32-year industrial usufruct, single-let to a national 3PL operator on a triple net lease.",
      ar: "ستة مستودعات بنظام العبور المزدوج على حق انتفاع صناعي لـ32 عامًا، مؤجَّرة بالكامل لمشغّل لوجستي وطني بعقد صافٍ ثلاثي.",
    },
    description: [
      {
        en: "The park sits on the Riyadh–Qassim corridor with direct access to the Sudair interchange. Six units of 14,000–19,000 m² are configured for cross-docking, with 12 m clear internal height, 45 dock levellers and a 6,000 m² temperature-controlled chamber.",
        ar: "يقع المجمّع على ممر الرياض–القصيم بمدخل مباشر من تقاطع سدير. تتوزع ستة مستودعات بمساحات 14,000–19,000 م² مهيأة للعبور المزدوج، بارتفاع داخلي صافٍ 12 مترًا و45 رصيف تحميل وغرفة مبرّدة بمساحة 6,000 م².",
      },
      {
        en: "The asset is single-let on a triple net basis to a national third-party logistics operator with 9.1 years unexpired and fixed 3% annual uplifts. Rawnaq administers the lease, the usufruct compliance file and the annual dilapidations survey.",
        ar: "الأصل مؤجَّر بالكامل بعقد صافٍ ثلاثي لمشغّل لوجستي وطني، بمدة متبقية 9.1 سنوات وزيادة سنوية ثابتة 3%. تدير رونق العقد وملف الامتثال لحق الانتفاع والمسح السنوي لحالة المبنى.",
      },
    ],
    specification: [
      {
        label: { en: "Clear internal height", ar: "الارتفاع الداخلي الصافي" },
        value: { en: "12 m", ar: "12 مترًا" },
      },
      {
        label: { en: "Dock levellers", ar: "أرصفة التحميل" },
        value: { en: "45, plus 8 drive-in", ar: "45 رصيفًا و8 مداخل مباشرة" },
      },
      {
        label: { en: "Floor loading", ar: "تحمّل الأرضية" },
        value: { en: "5 t / m²", ar: "5 أطنان / م²" },
      },
      {
        label: { en: "Cold chamber", ar: "الغرفة المبرّدة" },
        value: { en: "6,000 m² at +2 to +8 °C", ar: "6,000 م² من +2 إلى +8 °م" },
      },
      {
        label: { en: "Fire", ar: "أنظمة الحريق" },
        value: { en: "ESFR sprinkler throughout", ar: "رشاشات ESFR في كامل المبنى" },
      },
      {
        label: { en: "Yard depth", ar: "عمق الساحة" },
        value: { en: "42 m", ar: "42 مترًا" },
      },
    ],
    connectivity: [
      {
        en: "Direct access to Highway 65, the Riyadh–Qassim freight corridor.",
        ar: "مدخل مباشر على الطريق 65، ممر الشحن بين الرياض والقصيم.",
      },
      {
        en: "78 km to central Riyadh; 51 km to the dry port.",
        ar: "78 كم إلى وسط الرياض، و51 كم إلى الميناء الجاف.",
      },
      {
        en: "Rail spur reservation retained within the plot boundary.",
        ar: "حجز مسار سكة حديد فرعي داخل حدود القطعة.",
      },
    ],
    documentation: [
      {
        en: "Usufruct instrument registered; 32 years unexpired.",
        ar: "صك حق الانتفاع مسجَّل، والمتبقي 32 عامًا.",
      },
      {
        en: "Ejar-registered commercial lease with indexed uplifts.",
        ar: "عقد تجاري مسجَّل عبر إيجار بزيادات مفهرسة.",
      },
      {
        en: "Civil Defence and MODON compliance certificates current.",
        ar: "شهادات الدفاع المدني و«مدن» سارية.",
      },
    ],
    images: [
      img(
        "sudair-logistics-park",
        1,
        {
          en: "Logistics park exterior with loading docks at dawn",
          ar: "واجهة المجمّع اللوجستي وأرصفة التحميل عند الفجر",
        },
        "Editorial wide photograph of a modern Saudi logistics warehouse park at dawn: long horizontal metal-clad facade in bone and warm grey, a rhythmic row of loading dock doors painted deep pine green, one clay-orange accent door, vast clean concrete yard, low desert horizon and pale sky. No people, no logos, high detail, 35mm, cinematic but restrained, warm earth palette.",
      ),
      img(
        "sudair-logistics-park",
        2,
        {
          en: "Warehouse interior with 12-metre clear height",
          ar: "داخل المستودع بارتفاع صافٍ 12 مترًا",
        },
        "Interior of an empty modern high-bay distribution warehouse, 12 metre clear height, white steel portal frame, polished concrete floor with clay-orange line marking, ESFR sprinkler pipework, daylight from roof lights forming soft pools. Deep one-point perspective, no people, no pallets, crisp architectural photography.",
      ),
      img(
        "sudair-logistics-park",
        3,
        {
          en: "Aerial view of the park and freight corridor",
          ar: "منظر جوي للمجمّع وممر الشحن",
        },
        "High aerial drone photograph of a rectangular logistics park in the Saudi desert at golden hour: six warehouse units with pine-green roofs, wide concrete yards, trailer bays, a highway corridor along one edge, ochre desert ground. Clean geometric composition, long shadows, warm earth palette, no text.",
      ),
    ],
  },

  {
    slug: "khobar-waterfront-retail",
    ref: "RWQ-EPR-0061",
    name: { en: "Khobar Waterfront Parade", ar: "واجهة الخبر التجارية" },
    district: { en: "Al Khobar Corniche", ar: "كورنيش الخبر" },
    assetClass: "retail",
    market: "eastern",
    status: "under-offer",
    featured: false,
    currency: "SAR",
    price: 92_000_000,
    priceSar: 92_000_000,
    gla: 11_600,
    landArea: 9_200,
    floors: 3,
    completed: { en: "2019", ar: "2019" },
    yieldPct: "7.9%",
    occupancy: "97%",
    wault: { en: "4.6 years", ar: "4.6 سنوات" },
    tenure: { en: "Freehold", ar: "ملكية حرة" },
    parking: 180,
    serviceCharge: { en: "SAR 190 / m² / year", ar: "190 ريال / م² / سنويًا" },
    ejar: { en: "Registered — Ejar", ar: "مسجَّل عبر إيجار" },
    summary: {
      en: "A three-level waterfront parade of food, beverage and lifestyle units with a 97% occupancy record across seven trading years.",
      ar: "واجهة تجارية من ثلاثة مستويات على البحر تضم وحدات أغذية ومشروبات ونمط حياة، بسجل إشغال 97% على مدى سبع سنوات تشغيلية.",
    },
    description: [
      {
        en: "The parade fronts the Khobar Corniche with uninterrupted terrace seating along the water. Turnover rents apply to the food and beverage units above a base, which has captured the uplift in evening footfall since the Corniche upgrade.",
        ar: "تطل الواجهة على كورنيش الخبر بمصاطب جلوس متصلة على البحر. تُطبَّق إيجارات مرتبطة بالمبيعات على وحدات الأغذية والمشروبات فوق حد أساسي، ما مكّن من التقاط النمو في حركة الزوار المسائية بعد تطوير الكورنيش.",
      },
      {
        en: "Rawnaq has managed the tenant mix since 2020, replacing three underperforming units with regional operators and lifting base rent per square metre by 22% at re-letting.",
        ar: "تدير رونق مزيج المستأجرين منذ 2020، إذ استُبدلت ثلاث وحدات ضعيفة الأداء بمشغّلين إقليميين، فارتفع الإيجار الأساسي للمتر المربع بنسبة 22% عند إعادة التأجير.",
      },
    ],
    specification: [
      {
        label: { en: "Units", ar: "الوحدات" },
        value: { en: "26 units, 45–620 m²", ar: "26 وحدة، 45–620 م²" },
      },
      {
        label: { en: "Terrace", ar: "المصاطب" },
        value: { en: "1,400 m² licensed seating", ar: "1,400 م² جلوس مرخّص" },
      },
      {
        label: { en: "Kitchen extract", ar: "شفط المطابخ" },
        value: { en: "Central riser to roof", ar: "منور مركزي حتى السطح" },
      },
      {
        label: { en: "Rent structure", ar: "هيكل الإيجار" },
        value: { en: "Base plus turnover", ar: "أساسي زائد نسبة من المبيعات" },
      },
      {
        label: { en: "Facade", ar: "الواجهة" },
        value: {
          en: "Coral-toned stone with timber soffits",
          ar: "حجر بلون مرجاني مع أسقف خشبية",
        },
      },
      {
        label: { en: "Footfall counting", ar: "عدّ الزوار" },
        value: { en: "Installed at four entries", ar: "مركّب عند أربعة مداخل" },
      },
    ],
    connectivity: [
      {
        en: "Direct frontage to the Corniche promenade.",
        ar: "واجهة مباشرة على ممشى الكورنيش.",
      },
      {
        en: "14 minutes to the King Fahd Causeway approach.",
        ar: "14 دقيقة إلى مدخل جسر الملك فهد.",
      },
      {
        en: "38 minutes to King Fahd International Airport.",
        ar: "38 دقيقة إلى مطار الملك فهد الدولي.",
      },
    ],
    documentation: [
      {
        en: "Municipal terrace licence transferable on sale.",
        ar: "رخصة المصاطب البلدية قابلة للنقل عند البيع.",
      },
      {
        en: "All tenancies Ejar-registered with turnover certificates on file.",
        ar: "جميع العقود مسجّلة عبر إيجار مع شهادات المبيعات محفوظة.",
      },
      {
        en: "Three years of audited turnover data available under NDA.",
        ar: "بيانات مبيعات مدقّقة لثلاث سنوات متاحة باتفاقية عدم إفصاح.",
      },
    ],
    images: [
      img(
        "khobar-waterfront-retail",
        1,
        {
          en: "Waterfront retail parade at blue hour",
          ar: "الواجهة التجارية على البحر في الساعة الزرقاء",
        },
        "Editorial photograph of a three-storey waterfront retail parade on the Arabian Gulf at blue hour: warm coral-bone stone facade, deep timber soffits, glowing shopfronts with pine-green frames, a wide promenade and calm water reflecting warm light. No people, no legible branding, wide 28mm, premium and restrained, warm earth palette.",
      ),
      img(
        "khobar-waterfront-retail",
        2,
        {
          en: "Terrace seating overlooking the water",
          ar: "مصاطب الجلوس المطلّة على الماء",
        },
        "Empty premium restaurant terrace overlooking the sea at sunset, bone stone paving, clay-orange fabric parasols, deep green planters with olive trees, dark timber slatted screens, warm low sunlight. No people, editorial hospitality photography, warm earth palette, no gold.",
      ),
      img(
        "khobar-waterfront-retail",
        3,
        {
          en: "Retail unit interior shell with sea view",
          ar: "وحدة تجارية بهيكل جاهز وإطلالة بحرية",
        },
        "Interior of an empty premium retail unit ready for fit-out, polished concrete floor, exposed services painted deep pine green, full-height glazing framing a sea view, warm afternoon light, bone-coloured walls, one clay-orange painted end wall. No people, clean architectural photograph.",
      ),
    ],
  },

  {
    slug: "difc-gate-annexe",
    ref: "RWQ-DXB-0042",
    name: { en: "DIFC Gate Annexe", ar: "ملحق بوابة مركز دبي المالي" },
    district: { en: "Dubai International Financial Centre", ar: "مركز دبي المالي العالمي" },
    assetClass: "office",
    market: "dubai",
    status: "available",
    featured: true,
    currency: "AED",
    price: 324_000_000,
    priceSar: 330_000_000,
    gla: 18_700,
    floors: 11,
    completed: { en: "2020", ar: "2020" },
    yieldPct: "6.4%",
    occupancy: "98%",
    wault: { en: "5.8 years", ar: "5.8 سنوات" },
    tenure: { en: "DIFC freehold", ar: "ملكية حرة داخل مركز دبي المالي" },
    parking: 260,
    serviceCharge: { en: "AED 95 / ft² / year", ar: "95 درهمًا / قدم² / سنويًا" },
    ejar: { en: "Registered — Ejari (DIFC schedule)", ar: "مسجَّل عبر إيجاري (جدول مركز دبي المالي)" },
    certification: { en: "LEED Platinum", ar: "LEED البلاتينية" },
    summary: {
      en: "An eleven-storey office building inside the DIFC free zone, let to financial services and legal tenants under DIFC-jurisdiction leases.",
      ar: "مبنى مكتبي من أحد عشر دورًا داخل المنطقة الحرة لمركز دبي المالي، مؤجَّر لشركات مالية وقانونية بعقود خاضعة لاختصاص المركز.",
    },
    description: [
      {
        en: "The annexe sits one block from the Gate building with covered pedestrian access to the DIFC podium network. Tenants are regulated financial services firms and two international law practices, all on DIFC-jurisdiction leases with English-law drafting.",
        ar: "يقع الملحق على بعد مبنى واحد من بوابة المركز مع ممر مشاة مغطى إلى شبكة المنصات. مستأجروه شركات خدمات مالية خاضعة للرقابة ومكتبان دوليان للمحاماة، جميعهم بعقود ضمن اختصاص مركز دبي المالي وصياغة وفق القانون الإنجليزي.",
      },
      {
        en: "Rawnaq acts for a Riyadh-based fund holding the asset, coordinating Ejari registration, DIFC Registrar filings and quarterly reporting into the fund's Saudi accounting cycle.",
        ar: "تعمل رونق لصالح صندوق مقره الرياض يملك الأصل، وتتولى التسجيل عبر إيجاري والإيداعات لدى مسجّل مركز دبي المالي والتقارير الربعية ضمن الدورة المحاسبية السعودية للصندوق.",
      },
    ],
    specification: [
      {
        label: { en: "Typical floorplate", ar: "مساحة الدور النموذجي" },
        value: { en: "1,690 m²", ar: "1,690 م²" },
      },
      {
        label: { en: "Fit-out", ar: "التشطيب" },
        value: { en: "Cat A throughout", ar: "تشطيب فئة (أ) بالكامل" },
      },
      {
        label: { en: "Resilience", ar: "الجاهزية التشغيلية" },
        value: { en: "N+1 cooling and power", ar: "تبريد وطاقة بنظام N+1" },
      },
      {
        label: { en: "Connectivity", ar: "الاتصالات" },
        value: { en: "Dual carrier diverse entry", ar: "دخول مزدوج من مشغّلين مختلفين" },
      },
      {
        label: { en: "Facade", ar: "الواجهة" },
        value: {
          en: "Stone-clad with bronze reveals",
          ar: "كسوة حجرية بفواصل برونزية",
        },
      },
      {
        label: { en: "End-of-trip", ar: "مرافق الموظفين" },
        value: { en: "Showers and cycle store", ar: "دورات استحمام ومواقف دراجات" },
      },
    ],
    connectivity: [
      {
        en: "Covered link to the DIFC podium and Gate Avenue.",
        ar: "ممر مغطى إلى منصة المركز وجادة البوابة.",
      },
      {
        en: "6 minutes' walk to Financial Centre Metro station.",
        ar: "6 دقائق سيرًا إلى محطة مترو المركز المالي.",
      },
      {
        en: "17 minutes to Dubai International Airport.",
        ar: "17 دقيقة إلى مطار دبي الدولي.",
      },
    ],
    documentation: [
      {
        en: "DIFC freehold title registered with the DIFC Registrar of Real Property.",
        ar: "ملكية حرة مسجّلة لدى مسجّل العقارات في مركز دبي المالي.",
      },
      {
        en: "All tenancies registered through Ejari.",
        ar: "جميع العقود مسجّلة عبر نظام إيجاري.",
      },
      {
        en: "Owners' association budget and reserve fund study current.",
        ar: "ميزانية اتحاد الملاك ودراسة صندوق الاحتياطي محدّثتان.",
      },
    ],
    images: [
      img(
        "difc-gate-annexe",
        1,
        {
          en: "DIFC office building exterior with bronze reveals",
          ar: "واجهة المبنى المكتبي بفواصل برونزية",
        },
        "Editorial architectural photograph of an eleven-storey stone-clad office building in a financial district at dusk, warm bone limestone cladding with deep recessed window reveals, glowing interiors, a paved plaza with mature ghaf trees in foreground. Deep green-grey sky, clay-toned uplighting. No people, no branding, 35mm, institutional and restrained.",
      ),
      img(
        "difc-gate-annexe",
        2,
        {
          en: "Executive meeting suite overlooking the district",
          ar: "جناح اجتماعات تنفيذي يطل على المنطقة",
        },
        "Premium executive boardroom interior, long solid oak table, deep pine-green leather chairs, bone plaster walls, one burnt-clay textile panel, floor-to-ceiling glazing overlooking a financial district skyline in haze. Warm afternoon light, no people, architectural digest quality, no gold, no navy.",
      ),
      img(
        "difc-gate-annexe",
        3,
        {
          en: "Reception with stone counter and slatted screen",
          ar: "الاستقبال بمنضدة حجرية وحاجز مشرّح",
        },
        "Office building reception area, monolithic bone limestone counter, dark oiled timber slatted wall, deep pine-green rug, burnt-clay accent stool, recessed linear lighting, polished terrazzo floor. Empty, symmetrical wide shot, editorial architectural photography, warm earth palette.",
      ),
    ],
  },

  {
    slug: "dhahran-techno-campus",
    ref: "RWQ-EPR-0119",
    name: { en: "Dhahran Techno Campus", ar: "مجمّع الظهران التقني" },
    district: { en: "Dhahran Techno Valley", ar: "وادي الظهران للتقنية" },
    assetClass: "office",
    market: "eastern",
    status: "leased",
    featured: false,
    currency: "SAR",
    price: 146_000_000,
    priceSar: 146_000_000,
    gla: 24_300,
    landArea: 31_000,
    floors: 5,
    completed: { en: "2018", ar: "2018" },
    yieldPct: "7.8%",
    occupancy: "100%",
    wault: { en: "7.9 years", ar: "7.9 سنوات" },
    tenure: { en: "Freehold", ar: "ملكية حرة" },
    parking: 390,
    serviceCharge: { en: "SAR 150 / m² / year", ar: "150 ريال / م² / سنويًا" },
    ejar: { en: "Registered — Ejar (two corporate leases)", ar: "مسجَّل عبر إيجار (عقدان مؤسسيان)" },
    certification: { en: "Mostadam · Gold", ar: "مستدام · ذهبية" },
    summary: {
      en: "A low-rise campus of four linked buildings around a shaded court, let entirely to two energy-sector corporates on long institutional terms.",
      ar: "مجمّع منخفض الارتفاع من أربعة مبانٍ مترابطة حول فناء مظلّل، مؤجَّر بالكامل لشركتين في قطاع الطاقة بعقود مؤسسية طويلة.",
    },
    description: [
      {
        en: "The campus was purpose-built for research and back-office functions serving the energy sector, with deep floorplates, high floor-to-ceiling heights and a dedicated laboratory wing rated for wet services.",
        ar: "بُني المجمّع خصيصًا لوظائف البحث والدعم الخلفي لقطاع الطاقة، بأدوار عميقة وارتفاعات داخلية عالية وجناح مختبرات مجهّز للخدمات الرطبة.",
      },
      {
        en: "Both tenants exercised renewal options in 2024, taking the weighted unexpired term to 7.9 years with CPI-linked reviews. The asset is held for income and is not currently offered for redevelopment.",
        ar: "مارس المستأجران خياري التجديد في 2024، فبلغ متوسط المدة المتبقية المرجّح 7.9 سنوات مع مراجعات مرتبطة بمؤشر أسعار المستهلك. يُحتفَظ بالأصل لغرض الدخل ولا يُطرح حاليًا لإعادة التطوير.",
      },
    ],
    specification: [
      {
        label: { en: "Buildings", ar: "المباني" },
        value: { en: "Four, linked at podium", ar: "أربعة مترابطة عند المنصة" },
      },
      {
        label: { en: "Floor to ceiling", ar: "الارتفاع الصافي" },
        value: { en: "3.1 m", ar: "3.1 أمتار" },
      },
      {
        label: { en: "Laboratory wing", ar: "جناح المختبرات" },
        value: { en: "2,800 m², wet-rated", ar: "2,800 م² مجهّزة للخدمات الرطبة" },
      },
      {
        label: { en: "Shading", ar: "التظليل" },
        value: {
          en: "Perforated screen to south elevation",
          ar: "حاجز مثقّب على الواجهة الجنوبية",
        },
      },
      {
        label: { en: "Backup power", ar: "الطاقة الاحتياطية" },
        value: { en: "100% standby generation", ar: "طاقة احتياطية بنسبة 100%" },
      },
      {
        label: { en: "Site cover", ar: "نسبة البناء" },
        value: { en: "38%", ar: "38%" },
      },
    ],
    connectivity: [
      {
        en: "Within Dhahran Techno Valley, adjacent to KFUPM.",
        ar: "داخل وادي الظهران للتقنية، بمحاذاة جامعة الملك فهد للبترول والمعادن.",
      },
      {
        en: "18 minutes to Al Khobar city centre.",
        ar: "18 دقيقة إلى وسط مدينة الخبر.",
      },
      {
        en: "34 minutes to King Fahd International Airport.",
        ar: "34 دقيقة إلى مطار الملك فهد الدولي.",
      },
    ],
    documentation: [
      {
        en: "Single title; no strata subdivision.",
        ar: "صك واحد دون تجزئة ملكية.",
      },
      {
        en: "Two corporate leases registered through Ejar with renewal options exercised.",
        ar: "عقدان مؤسسيان مسجّلان عبر إيجار مع ممارسة خيارات التجديد.",
      },
      {
        en: "Mostadam Gold certificate issued 2019, revalidated 2024.",
        ar: "شهادة مستدام الذهبية صادرة 2019 ومجدّدة 2024.",
      },
    ],
    images: [
      img(
        "dhahran-techno-campus",
        1,
        {
          en: "Low-rise campus exterior with perforated shading screen",
          ar: "واجهة المجمّع المنخفض بحاجز تظليل مثقّب",
        },
        "Editorial architectural photograph of a low-rise five-storey corporate research campus in the Saudi Eastern Province, late afternoon: horizontal bone limestone volumes with a perforated bronze-clay shading screen casting geometric shadows, reflecting pool, mature palms, deep green landscaping. No people, no branding, wide 24mm, warm earth palette, institutional calm.",
      ),
      img(
        "dhahran-techno-campus",
        2,
        {
          en: "Shaded internal courtyard between buildings",
          ar: "الفناء الداخلي المظلّل بين المباني",
        },
        "Shaded internal courtyard of a corporate campus, bone stone paving, a deep pine-green pergola of steel and timber, water channel, olive and date palms, strong midday shadows. Empty of people, architectural photography, warm earth palette, restrained and premium.",
      ),
      img(
        "dhahran-techno-campus",
        3,
        {
          en: "Laboratory wing interior",
          ar: "داخل جناح المختبرات",
        },
        "Clean modern corporate laboratory interior, white benching, stainless fittings, exposed services painted deep pine green, polished resin floor, one clay-orange accent door, daylight from clerestory windows. No people, crisp architectural photograph, warm neutral palette.",
      ),
    ],
  },

  {
    slug: "jeddah-cold-chain-terminal",
    ref: "RWQ-JED-0155",
    name: { en: "Jeddah Cold Chain Terminal", ar: "محطة جدة لسلاسل التبريد" },
    district: { en: "Jeddah Islamic Port Industrial Zone", ar: "المنطقة الصناعية بميناء جدة الإسلامي" },
    assetClass: "industrial",
    market: "jeddah",
    status: "available",
    featured: false,
    currency: "SAR",
    price: 76_000_000,
    priceSar: 76_000_000,
    gla: 28_400,
    landArea: 41_000,
    floors: 1,
    completed: { en: "2024", ar: "2024" },
    yieldPct: "8.9%",
    occupancy: "76%",
    wault: { en: "6.2 years", ar: "6.2 سنوات" },
    tenure: { en: "Industrial usufruct — 24 years remaining", ar: "حق انتفاع صناعي — 24 عامًا متبقية" },
    parking: 90,
    serviceCharge: { en: "Triple net — tenant borne", ar: "صافي ثلاثي — على المستأجر" },
    ejar: { en: "Registered — Ejar (three commercial leases)", ar: "مسجَّل عبر إيجار (ثلاثة عقود تجارية)" },
    summary: {
      en: "A purpose-built temperature-controlled terminal minutes from the Jeddah Islamic Port, with 24% of capacity available for immediate occupation.",
      ar: "محطة مبرّدة مبنية خصيصًا على بعد دقائق من ميناء جدة الإسلامي، مع توفّر 24% من الطاقة الاستيعابية للإشغال الفوري.",
    },
    description: [
      {
        en: "Three temperature regimes are served from a single dispatch corridor: ambient, chilled at +2 to +8 °C and frozen at −22 °C. The building was commissioned in 2024 and is currently 76% let to two food importers and a pharmaceutical distributor.",
        ar: "تُخدَم ثلاثة نطاقات حرارية من ممر إرسال واحد: محيطي، ومبرّد من +2 إلى +8 °م، ومجمّد عند −22 °م. شُغّل المبنى في 2024 وهو مؤجَّر حاليًا بنسبة 76% لمستوردَي أغذية وموزّع أدوية.",
      },
      {
        en: "The remaining 6,800 m² frozen chamber is available for immediate occupation. Rawnaq holds the leasing mandate and administers the GDP-compliance documentation required by the pharmaceutical tenant.",
        ar: "تتوفر الغرفة المجمّدة المتبقية بمساحة 6,800 م² للإشغال الفوري. تتولى رونق تكليف التأجير وإدارة وثائق الامتثال لممارسات التوزيع الجيدة التي يشترطها المستأجر الدوائي.",
      },
    ],
    specification: [
      {
        label: { en: "Ambient", ar: "المنطقة المحيطية" },
        value: { en: "11,200 m²", ar: "11,200 م²" },
      },
      {
        label: { en: "Chilled", ar: "المنطقة المبرّدة" },
        value: { en: "10,400 m² at +2 to +8 °C", ar: "10,400 م² من +2 إلى +8 °م" },
      },
      {
        label: { en: "Frozen", ar: "المنطقة المجمّدة" },
        value: { en: "6,800 m² at −22 °C", ar: "6,800 م² عند −22 °م" },
      },
      {
        label: { en: "Dock doors", ar: "أبواب التحميل" },
        value: { en: "22 sealed, temperature-locked", ar: "22 بابًا محكمًا بعزل حراري" },
      },
      {
        label: { en: "Redundancy", ar: "الاحتياطية" },
        value: { en: "N+1 refrigeration plant", ar: "منظومة تبريد بنظام N+1" },
      },
      {
        label: { en: "Monitoring", ar: "المراقبة" },
        value: {
          en: "Continuous, GDP-compliant logging",
          ar: "تسجيل مستمر متوافق مع ممارسات التوزيع الجيدة",
        },
      },
    ],
    connectivity: [
      {
        en: "7 km to the Jeddah Islamic Port container terminal.",
        ar: "7 كم إلى محطة الحاويات في ميناء جدة الإسلامي.",
      },
      {
        en: "Direct access to the Haramain corridor service road.",
        ar: "مدخل مباشر على طريق خدمة ممر الحرمين.",
      },
      {
        en: "22 minutes to King Abdulaziz International Airport cargo village.",
        ar: "22 دقيقة إلى قرية الشحن في مطار الملك عبدالعزيز الدولي.",
      },
    ],
    documentation: [
      {
        en: "Usufruct instrument registered; 24 years unexpired.",
        ar: "صك حق الانتفاع مسجَّل، والمتبقي 24 عامًا.",
      },
      {
        en: "SFDA storage licence in place for the pharmaceutical demise.",
        ar: "رخصة تخزين من هيئة الغذاء والدواء للوحدة الدوائية.",
      },
      {
        en: "Ejar-registered leases with temperature-compliance annexes.",
        ar: "عقود مسجّلة عبر إيجار مع ملاحق الامتثال الحراري.",
      },
    ],
    images: [
      img(
        "jeddah-cold-chain-terminal",
        1,
        {
          en: "Cold chain terminal exterior with sealed dock doors",
          ar: "واجهة محطة التبريد بأبواب تحميل محكمة",
        },
        "Editorial photograph of a modern cold-storage logistics terminal exterior at early morning: long insulated metal facade in bone white with a deep pine-green plinth, 22 sealed dock doors with clay-orange bumpers, refrigerated trailers absent, wide concrete apron, hazy coastal light. No people, no logos, wide 35mm, warm earth palette, crisp and industrial.",
      ),
      img(
        "jeddah-cold-chain-terminal",
        2,
        {
          en: "Frozen chamber interior with racking",
          ar: "داخل الغرفة المجمّدة مع الرفوف",
        },
        "Interior of an empty modern frozen storage chamber, tall clay-orange steel racking, white insulated panel walls and ceiling, polished concrete floor, cold blue-white LED lighting balanced against warm accents, faint mist. No people, deep perspective, crisp industrial architectural photography.",
      ),
      img(
        "jeddah-cold-chain-terminal",
        3,
        {
          en: "Dispatch corridor and control room",
          ar: "ممر الإرسال وغرفة التحكم",
        },
        "Cold-chain dispatch corridor with a glazed control room, deep pine-green painted steel structure, bone insulated panels, clay-orange floor line marking, monitoring screens showing temperature graphs, warm interior light. No people, editorial industrial photography.",
      ),
    ],
  },

  {
    slug: "malqa-boulevard-retail",
    ref: "RWQ-RUH-0231",
    name: { en: "Al Malqa Boulevard", ar: "بوليفارد الملقا" },
    district: { en: "Al Malqa, North Riyadh", ar: "حي الملقا، شمال الرياض" },
    assetClass: "retail",
    market: "riyadh",
    status: "available",
    featured: false,
    currency: "SAR",
    price: 47_500_000,
    priceSar: 47_500_000,
    gla: 6_900,
    landArea: 7_400,
    floors: 2,
    completed: { en: "2022", ar: "2022" },
    yieldPct: "7.4%",
    occupancy: "91%",
    wault: { en: "3.8 years", ar: "3.8 سنوات" },
    tenure: { en: "Freehold", ar: "ملكية حرة" },
    parking: 120,
    serviceCharge: { en: "SAR 175 / m² / year", ar: "175 ريال / م² / سنويًا" },
    ejar: { en: "Registered — Ejar", ar: "مسجَّل عبر إيجار" },
    summary: {
      en: "A neighbourhood retail strip serving one of Riyadh's highest-income catchments, anchored by a speciality grocer and two clinics.",
      ar: "شريط تجاري للأحياء يخدم واحدة من أعلى المناطق دخلًا في الرياض، تتصدره بقالة متخصصة وعيادتان.",
    },
    description: [
      {
        en: "The asset trades on convenience rather than destination footfall: a speciality grocer, two clinics, a pharmacy and eleven food and beverage units serving a residential catchment of roughly 46,000 households within a ten-minute drive.",
        ar: "يعتمد الأصل على تجارة الاحتياج اليومي لا على الوجهة: بقالة متخصصة وعيادتان وصيدلية وإحدى عشرة وحدة أغذية ومشروبات تخدم نطاقًا سكنيًا يقارب 46,000 أسرة ضمن عشر دقائق بالسيارة.",
      },
      {
        en: "Two units totalling 620 m² are available. The short WAULT reflects a deliberate three-year cycle on the food and beverage terrace, which Rawnaq re-tenders to keep the mix current.",
        ar: "تتوفر وحدتان بمساحة إجمالية 620 م². ويعكس قِصَر متوسط مدة العقود دورة ثلاثية متعمّدة على مصطبة الأغذية والمشروبات تعيد رونق طرحها للحفاظ على حداثة المزيج.",
      },
    ],
    specification: [
      {
        label: { en: "Units", ar: "الوحدات" },
        value: { en: "19 units, 55–840 m²", ar: "19 وحدة، 55–840 م²" },
      },
      {
        label: { en: "Anchor", ar: "المستأجر الرئيسي" },
        value: { en: "Speciality grocer, 840 m²", ar: "بقالة متخصصة، 840 م²" },
      },
      {
        label: { en: "Terrace", ar: "المصطبة" },
        value: { en: "620 m² covered", ar: "620 م² مغطاة" },
      },
      {
        label: { en: "Parking ratio", ar: "نسبة المواقف" },
        value: { en: "1 : 57 m²", ar: "1 : 57 م²" },
      },
      {
        label: { en: "Facade", ar: "الواجهة" },
        value: {
          en: "Bush-hammered limestone, timber louvres",
          ar: "حجر جيري مطروق مع مصدّات خشبية",
        },
      },
      {
        label: { en: "Signage zone", ar: "نطاق اللوحات" },
        value: { en: "Unified band, municipality approved", ar: "شريط موحّد معتمد من الأمانة" },
      },
    ],
    connectivity: [
      {
        en: "Frontage to Anas Ibn Malik Road.",
        ar: "واجهة على طريق أنس بن مالك.",
      },
      {
        en: "7 minutes to King Abdullah Financial District.",
        ar: "7 دقائق إلى مركز الملك عبدالله المالي.",
      },
      {
        en: "Catchment of ~46,000 households within a 10-minute drive.",
        ar: "نطاق خدمة يقارب 46,000 أسرة ضمن عشر دقائق بالسيارة.",
      },
    ],
    documentation: [
      {
        en: "Freehold title; municipality signage consent in place.",
        ar: "صك ملكية حرة مع موافقة الأمانة على اللوحات.",
      },
      {
        en: "All tenancies Ejar-registered.",
        ar: "جميع العقود مسجّلة عبر إيجار.",
      },
      {
        en: "Clinic demises hold current MoH facility licences.",
        ar: "وحدات العيادات تحمل تراخيص منشآت سارية من وزارة الصحة.",
      },
    ],
    images: [
      img(
        "malqa-boulevard-retail",
        1,
        {
          en: "Neighbourhood retail strip at dusk",
          ar: "الشريط التجاري للحي عند الغروب",
        },
        "Editorial photograph of a premium two-storey neighbourhood retail strip in north Riyadh at dusk: bush-hammered bone limestone facade, deep pine-green steel canopy, warm-lit shopfronts, timber louvres, clay-orange planters with olive trees, clean paved forecourt. No people, no legible signage, wide 28mm, warm earth palette, calm and upscale.",
      ),
      img(
        "malqa-boulevard-retail",
        2,
        {
          en: "Covered food and beverage terrace",
          ar: "مصطبة الأغذية والمشروبات المغطاة",
        },
        "Empty covered outdoor dining terrace of a premium retail strip in the evening, bone stone paving, deep pine-green steel pergola with timber slats, warm string-free recessed lighting, clay-orange upholstered banquettes, planted olive trees. No people, editorial hospitality photography, warm earth palette.",
      ),
      img(
        "malqa-boulevard-retail",
        3,
        {
          en: "Vacant retail unit ready for fit-out",
          ar: "وحدة تجارية شاغرة جاهزة للتشطيب",
        },
        "Interior of an empty retail unit ready for tenant fit-out, bone-painted walls, polished concrete floor, exposed ceiling services painted deep pine green, full-height shopfront glazing with a view to a planted forecourt, warm daylight. No people, clean architectural photograph.",
      ),
    ],
  },

  {
    slug: "yas-commercial-pavilion",
    ref: "RWQ-AUH-0028",
    name: { en: "Yas Commercial Pavilion", ar: "جناح ياس التجاري" },
    district: { en: "Yas Island", ar: "جزيرة ياس" },
    assetClass: "mixed",
    market: "abudhabi",
    status: "development",
    featured: false,
    currency: "AED",
    price: null,
    priceSar: null,
    gla: 21_700,
    landArea: 15_400,
    floors: 6,
    completed: { en: "Q3 2027 (forecast)", ar: "الربع الثالث 2027 (متوقع)" },
    tenure: { en: "Abu Dhabi freehold (investment zone)", ar: "ملكية حرة في أبوظبي (منطقة استثمارية)" },
    parking: 300,
    ejar: { en: "Pre-leasing — Tawtheeq registration on handover", ar: "تأجير مسبق — التسجيل عبر توثيق عند التسليم" },
    certification: { en: "Estidama 2 Pearl (targeted)", ar: "استدامة لؤلؤتان (مستهدف)" },
    summary: {
      en: "A six-storey leisure-led mixed-use pavilion under construction on Yas Island, released for pre-leasing to anchor operators.",
      ar: "جناح متعدد الاستخدامات من ستة أدوار بطابع ترفيهي قيد الإنشاء في جزيرة ياس، مطروح للتأجير المسبق للمشغّلين الرئيسيين.",
    },
    description: [
      {
        en: "The pavilion combines two levels of experiential retail and food and beverage with four floors of flexible commercial space aimed at operators serving the island's visitor economy. Structure tops out in Q4 2026.",
        ar: "يجمع الجناح بين مستويين من تجزئة تجريبية وأغذية ومشروبات وأربعة أدوار من مساحات تجارية مرنة موجّهة للمشغّلين الذين يخدمون اقتصاد الزوار في الجزيرة. يكتمل الهيكل في الربع الرابع 2026.",
      },
      {
        en: "Rawnaq holds the pre-leasing mandate on behalf of the developer, with anchor terms available for units above 900 m². Guide pricing is released on application following covenant review.",
        ar: "تتولى رونق تكليف التأجير المسبق نيابة عن المطوّر، مع إتاحة شروط المستأجر الرئيسي للوحدات التي تتجاوز 900 م². يُفصح عن الأسعار الاسترشادية عند الطلب بعد مراجعة الملاءة الائتمانية.",
      },
    ],
    specification: [
      {
        label: { en: "Retail levels", ar: "مستويات التجزئة" },
        value: { en: "Ground and first", ar: "الأرضي والأول" },
      },
      {
        label: { en: "Commercial levels", ar: "المستويات التجارية" },
        value: { en: "Levels 2–5, flexible", ar: "المستويات 2–5، مرنة" },
      },
      {
        label: { en: "Anchor availability", ar: "توفر الوحدات الرئيسية" },
        value: { en: "Units above 900 m²", ar: "وحدات تتجاوز 900 م²" },
      },
      {
        label: { en: "Structure top-out", ar: "اكتمال الهيكل" },
        value: { en: "Q4 2026", ar: "الربع الرابع 2026" },
      },
      {
        label: { en: "Sustainability target", ar: "الهدف البيئي" },
        value: { en: "Estidama 2 Pearl", ar: "استدامة لؤلؤتان" },
      },
      {
        label: { en: "Handover condition", ar: "حالة التسليم" },
        value: { en: "Shell with capped services", ar: "هيكل مع خدمات مُنهاة عند نقاط الربط" },
      },
    ],
    connectivity: [
      {
        en: "Within the Yas Island leisure cluster.",
        ar: "ضمن مجموعة ياس الترفيهية.",
      },
      {
        en: "9 minutes to Zayed International Airport.",
        ar: "9 دقائق إلى مطار زايد الدولي.",
      },
      {
        en: "28 minutes to central Abu Dhabi.",
        ar: "28 دقيقة إلى وسط أبوظبي.",
      },
    ],
    documentation: [
      {
        en: "Investment-zone freehold title issued to the developer.",
        ar: "صك ملكية حرة في منطقة استثمارية صادر للمطوّر.",
      },
      {
        en: "Pre-lease agreements to be registered via Tawtheeq on handover.",
        ar: "اتفاقيات التأجير المسبق تُسجَّل عبر «توثيق» عند التسليم.",
      },
      {
        en: "Escrow account operated under ADRA supervision.",
        ar: "حساب ضمان يُدار تحت إشراف دائرة البلديات والنقل.",
      },
    ],
    images: [
      img(
        "yas-commercial-pavilion",
        1,
        {
          en: "Architectural render of the pavilion exterior",
          ar: "منظور معماري لواجهة الجناح",
        },
        "Premium architectural visualisation of a six-storey leisure-led mixed-use pavilion under a warm evening sky: sculpted bone-concrete volumes, deep pine-green metal fins, burnt-clay soffits, generous glazed retail base, planted terraces, reflective water feature. No people, no branding, three-quarter wide view, photoreal render quality, warm earth palette.",
      ),
      img(
        "yas-commercial-pavilion",
        2,
        {
          en: "Construction progress on the pavilion structure",
          ar: "تقدّم الأعمال الإنشائية في هيكل الجناح",
        },
        "Editorial construction photograph of a concrete-frame commercial building under construction at golden hour, tower crane, clean formwork, exposed slab edges, orange safety netting reading as burnt clay, desert dust haze, no workers visible. Restrained documentary style, warm earth palette.",
      ),
      img(
        "yas-commercial-pavilion",
        3,
        {
          en: "Render of the double-height retail atrium",
          ar: "منظور للبهو التجاري مزدوج الارتفاع",
        },
        "Architectural visualisation of a double-height retail atrium interior, bone terrazzo floor, deep pine-green balustrades, warm timber slat ceiling, burnt-clay accent walls, skylight washing daylight down. Empty of people, photoreal render, warm earth palette, no gold.",
      ),
    ],
  },

  {
    slug: "riyadh-north-distribution-hub",
    ref: "RWQ-RUH-0247",
    name: { en: "Riyadh North Distribution Hub", ar: "مركز شمال الرياض للتوزيع" },
    district: { en: "Al Kharj Road Industrial", ar: "المنطقة الصناعية، طريق الخرج" },
    assetClass: "industrial",
    market: "riyadh",
    status: "development",
    featured: false,
    currency: "SAR",
    price: 132_000_000,
    priceSar: 132_000_000,
    gla: 54_000,
    landArea: 78_000,
    floors: 1,
    completed: { en: "Q1 2027 (forecast)", ar: "الربع الأول 2027 (متوقع)" },
    yieldPct: "8.6% (on completion)",
    tenure: { en: "Industrial usufruct — 30 years", ar: "حق انتفاع صناعي — 30 عامًا" },
    parking: 160,
    serviceCharge: { en: "Triple net — tenant borne", ar: "صافي ثلاثي — على المستأجر" },
    ejar: { en: "Pre-let agreements to register on practical completion", ar: "اتفاقيات التأجير المسبق تُسجَّل عند الإنجاز الفعلي" },
    summary: {
      en: "A last-mile distribution hub under construction on Al Kharj Road, with 40% pre-let and a forward-funding structure available.",
      ar: "مركز توزيع للميل الأخير قيد الإنشاء على طريق الخرج، مؤجَّر مسبقًا بنسبة 40% مع إتاحة هيكل تمويل مسبق.",
    },
    description: [
      {
        en: "Four units of 11,000–16,000 m² are configured for last-mile parcel and grocery distribution, with 42 m yards and a dedicated van deck for 220 light vehicles.",
        ar: "أربعة مستودعات بمساحات 11,000–16,000 م² مهيأة لتوزيع الطرود والبقالة في الميل الأخير، بساحات بعمق 42 مترًا ومنصة مخصصة لـ220 مركبة خفيفة.",
      },
      {
        en: "Two units are pre-let to a grocery operator on 12-year terms from practical completion. The balance is offered on a forward-funding basis to institutional capital seeking development yield with contracted income underneath.",
        ar: "وحدتان مؤجَّرتان مسبقًا لمشغّل بقالة بعقود لاثني عشر عامًا تبدأ من الإنجاز الفعلي. ويُعرض الباقي بصيغة تمويل مسبق لرؤوس الأموال المؤسسية الباحثة عن عائد تطويري مسنود بدخل تعاقدي.",
      },
    ],
    specification: [
      {
        label: { en: "Units", ar: "الوحدات" },
        value: { en: "Four, 11,000–16,000 m²", ar: "أربع وحدات، 11,000–16,000 م²" },
      },
      {
        label: { en: "Clear height", ar: "الارتفاع الصافي" },
        value: { en: "11 m", ar: "11 مترًا" },
      },
      {
        label: { en: "Van deck", ar: "منصة المركبات الخفيفة" },
        value: { en: "220 light vehicle bays", ar: "220 موقفًا للمركبات الخفيفة" },
      },
      {
        label: { en: "Pre-let", ar: "التأجير المسبق" },
        value: { en: "40% of GLA, 12-year terms", ar: "40% من المساحة، بعقود 12 عامًا" },
      },
      {
        label: { en: "Solar", ar: "الطاقة الشمسية" },
        value: { en: "Roof rated for 4 MWp PV", ar: "السطح مهيأ لـ4 ميجاواط ضوئية" },
      },
      {
        label: { en: "Structure", ar: "الهيكل" },
        value: { en: "Steel portal, 24 m grid", ar: "إطار فولاذي بشبكة 24 مترًا" },
      },
    ],
    connectivity: [
      {
        en: "Direct access to Al Kharj Road (Highway 10).",
        ar: "مدخل مباشر على طريق الخرج (الطريق 10).",
      },
      {
        en: "23 minutes to central Riyadh.",
        ar: "23 دقيقة إلى وسط الرياض.",
      },
      {
        en: "Within the Riyadh ring distribution belt.",
        ar: "ضمن حزام التوزيع الدائري للرياض.",
      },
    ],
    documentation: [
      {
        en: "30-year industrial usufruct instrument registered.",
        ar: "صك حق انتفاع صناعي لثلاثين عامًا مسجَّل.",
      },
      {
        en: "Agreements for lease executed; Ejar registration on completion.",
        ar: "اتفاقيات التأجير موقّعة، والتسجيل عبر إيجار عند الإنجاز.",
      },
      {
        en: "Building permit and MODON allocation letters available.",
        ar: "رخصة البناء وخطابات التخصيص من «مدن» متاحة.",
      },
    ],
    images: [
      img(
        "riyadh-north-distribution-hub",
        1,
        {
          en: "Distribution hub under construction",
          ar: "مركز التوزيع قيد الإنشاء",
        },
        "Editorial construction photograph of a large steel-frame distribution warehouse under construction on the outskirts of Riyadh at golden hour: exposed steel portal frames, partially clad bone-white walls, wide graded concrete yard, mobile crane, desert horizon, warm dust haze. No workers visible, restrained documentary style, warm earth palette.",
      ),
      img(
        "riyadh-north-distribution-hub",
        2,
        {
          en: "Render of the completed hub and van deck",
          ar: "منظور للمركز المكتمل ومنصة المركبات",
        },
        "Photoreal architectural render of a completed last-mile distribution hub: four warehouse units with bone metal cladding, deep pine-green dock door bands, a covered van deck, solar panels across the roof, wide clean yards, low desert landscaping. Aerial three-quarter view, golden hour, no branding, warm earth palette.",
      ),
      img(
        "riyadh-north-distribution-hub",
        3,
        {
          en: "Interior render of a last-mile sortation floor",
          ar: "منظور داخلي لأرضية الفرز للميل الأخير",
        },
        "Photoreal interior render of an empty last-mile sortation warehouse, 11 metre clear height, white steel frame, polished concrete floor with clay-orange marking, roof-light daylight, deep pine-green dock door interiors. Deep perspective, no people, no equipment, crisp and clean.",
      ),
    ],
  },

  {
    slug: "corniche-hospitality-block",
    ref: "RWQ-JED-0198",
    name: { en: "Corniche Hospitality Block", ar: "مجمّع الكورنيش للضيافة" },
    district: { en: "Al Shati, Jeddah Corniche", ar: "حي الشاطئ، كورنيش جدة" },
    assetClass: "retail",
    market: "jeddah",
    status: "available",
    featured: false,
    currency: "SAR",
    price: 214_000_000,
    priceSar: 214_000_000,
    gla: 16_800,
    landArea: 12_100,
    floors: 8,
    completed: { en: "2021", ar: "2021" },
    yieldPct: "7.2%",
    occupancy: "88%",
    wault: { en: "8.4 years", ar: "8.4 سنوات" },
    tenure: { en: "Freehold", ar: "ملكية حرة" },
    parking: 210,
    serviceCharge: { en: "Operator agreement", ar: "بموجب اتفاقية التشغيل" },
    ejar: { en: "Registered — Ejar (retail podium)", ar: "مسجَّل عبر إيجار (منصة التجزئة)" },
    certification: { en: "Mostadam · Silver", ar: "مستدام · فضية" },
    summary: {
      en: "A 148-key upper-upscale hotel over a retail podium, held under a management agreement with an international operator.",
      ar: "فندق فاخر يضم 148 مفتاحًا فوق منصة تجزئة، يُدار بموجب اتفاقية إدارة مع مشغّل دولي.",
    },
    description: [
      {
        en: "The block combines a 148-key upper-upscale hotel on levels three to eight with a two-level retail podium fronting the Corniche. The hotel operates under a management agreement with a base and incentive fee structure; the podium is let directly.",
        ar: "يجمع المجمّع بين فندق فاخر بـ148 مفتاحًا في الأدوار من الثالث إلى الثامن ومنصة تجزئة من مستويين تطل على الكورنيش. يعمل الفندق بموجب اتفاقية إدارة بهيكل أتعاب أساسية وتحفيزية، بينما تُؤجَّر المنصة مباشرة.",
      },
      {
        en: "Trading has stabilised at 71% occupancy with an average daily rate of SAR 940. Rawnaq reports monthly against the operator's USALI schedules and administers the podium tenancies through Ejar.",
        ar: "استقر التشغيل عند نسبة إشغال 71% بمعدل سعر يومي 940 ريالًا. تُعِدّ رونق تقارير شهرية وفق جداول USALI الخاصة بالمشغّل وتدير عقود المنصة عبر إيجار.",
      },
    ],
    specification: [
      {
        label: { en: "Keys", ar: "عدد المفاتيح" },
        value: { en: "148, upper-upscale", ar: "148 مفتاحًا، فئة فاخرة" },
      },
      {
        label: { en: "Retail podium", ar: "منصة التجزئة" },
        value: { en: "4,200 m² over two levels", ar: "4,200 م² على مستويين" },
      },
      {
        label: { en: "F&B outlets", ar: "منافذ الأغذية والمشروبات" },
        value: { en: "Three, plus rooftop", ar: "ثلاثة، إضافة إلى السطح" },
      },
      {
        label: { en: "Meeting space", ar: "قاعات الاجتماعات" },
        value: { en: "620 m² divisible", ar: "620 م² قابلة للتقسيم" },
      },
      {
        label: { en: "Operator", ar: "المشغّل" },
        value: {
          en: "International, management agreement",
          ar: "دولي، باتفاقية إدارة",
        },
      },
      {
        label: { en: "Trading", ar: "الأداء التشغيلي" },
        value: {
          en: "71% occupancy, SAR 940 ADR",
          ar: "إشغال 71%، بمعدل يومي 940 ريالًا",
        },
      },
    ],
    connectivity: [
      {
        en: "Direct Corniche frontage with dedicated drop-off.",
        ar: "واجهة مباشرة على الكورنيش مع مدخل إنزال مخصص.",
      },
      {
        en: "18 minutes to King Abdulaziz International Airport.",
        ar: "18 دقيقة إلى مطار الملك عبدالعزيز الدولي.",
      },
      {
        en: "24 minutes to the Haramain high-speed rail station.",
        ar: "24 دقيقة إلى محطة قطار الحرمين السريع.",
      },
    ],
    documentation: [
      {
        en: "Freehold title; hotel operating licence current.",
        ar: "صك ملكية حرة مع رخصة تشغيل فندقي سارية.",
      },
      {
        en: "Management agreement assignable subject to operator consent.",
        ar: "اتفاقية الإدارة قابلة للتنازل بموافقة المشغّل.",
      },
      {
        en: "Podium tenancies Ejar-registered; USALI reporting on file.",
        ar: "عقود المنصة مسجّلة عبر إيجار مع حفظ تقارير USALI.",
      },
    ],
    images: [
      img(
        "corniche-hospitality-block",
        1,
        {
          en: "Hospitality block on the Corniche at sunset",
          ar: "مجمّع الضيافة على الكورنيش عند الغروب",
        },
        "Editorial architectural photograph of an eight-storey upper-upscale hotel on the Jeddah Corniche at sunset: bone limestone and deep pine-green metal facade with sculpted balconies, glowing two-level retail podium, palm-lined promenade, Red Sea beyond, warm clay-toned sky. No people, no branding, wide 28mm, premium and restrained.",
      ),
      img(
        "corniche-hospitality-block",
        2,
        {
          en: "Hotel lobby lounge with sea view",
          ar: "بهو الفندق بإطلالة على البحر",
        },
        "Upper-upscale hotel lobby lounge interior, bone plaster and limestone, deep pine-green velvet seating, burnt-clay leather accents, dark timber screens, tall glazing to a sunset sea view, sculptural pendant lights, woven rug. No people, architectural digest quality, warm earth palette, no gold.",
      ),
      img(
        "corniche-hospitality-block",
        3,
        {
          en: "Guest room with balcony over the water",
          ar: "غرفة نزلاء بشرفة تطل على الماء",
        },
        "Premium hotel guest room interior, bone plaster walls, deep pine-green headboard wall, burnt-clay throw, oiled oak floor, linen curtains, open door to a balcony overlooking the Red Sea at golden hour. No people, editorial hospitality photography, warm earth palette.",
      ),
    ],
  },

  {
    slug: "qiddiya-gateway-offices",
    ref: "RWQ-RUH-0260",
    name: { en: "Gateway Offices, West Riyadh", ar: "مكاتب البوابة، غرب الرياض" },
    district: { en: "West Riyadh Development Corridor", ar: "ممر التطوير غرب الرياض" },
    assetClass: "office",
    market: "riyadh",
    status: "development",
    featured: false,
    currency: "SAR",
    price: null,
    priceSar: null,
    gla: 37_200,
    landArea: 22_600,
    floors: 16,
    completed: { en: "Q2 2028 (forecast)", ar: "الربع الثاني 2028 (متوقع)" },
    tenure: { en: "Freehold", ar: "ملكية حرة" },
    parking: 540,
    ejar: { en: "Agreements for lease — Ejar on completion", ar: "اتفاقيات تأجير — التسجيل عبر إيجار عند الإنجاز" },
    certification: { en: "LEED Gold · Mostadam Gold (targeted)", ar: "LEED الذهبية · مستدام الذهبية (مستهدف)" },
    summary: {
      en: "A sixteen-storey office building on the western development corridor, released to institutional occupiers seeking build-to-suit headquarters space.",
      ar: "مبنى مكتبي من ستة عشر دورًا على ممر التطوير الغربي، مطروح للمستأجرين المؤسسيين الباحثين عن مقار رئيسية مصمّمة على الطلب.",
    },
    description: [
      {
        en: "Designed for single or dual occupancy with 2,300 m² floorplates, the building is offered on a build-to-suit basis with fit-out contributions negotiable against lease term.",
        ar: "صُمّم المبنى لمستأجر واحد أو مستأجرين بأدوار مساحتها 2,300 م²، ويُعرض بصيغة البناء حسب الطلب مع مساهمات تشطيب قابلة للتفاوض مقابل مدة العقد.",
      },
      {
        en: "Rawnaq is instructed on pre-letting and will administer the construction-phase reporting, agreements for lease and Ejar registration at practical completion.",
        ar: "كُلِّفت رونق بالتأجير المسبق، وستتولى تقارير مرحلة الإنشاء واتفاقيات التأجير والتسجيل عبر إيجار عند الإنجاز الفعلي.",
      },
    ],
    specification: [
      {
        label: { en: "Typical floorplate", ar: "مساحة الدور النموذجي" },
        value: { en: "2,300 m²", ar: "2,300 م²" },
      },
      {
        label: { en: "Occupancy model", ar: "نموذج الإشغال" },
        value: { en: "Single or dual tenant", ar: "مستأجر واحد أو اثنان" },
      },
      {
        label: { en: "Delivery", ar: "التسليم" },
        value: { en: "Build-to-suit", ar: "البناء حسب الطلب" },
      },
      {
        label: { en: "Sustainability", ar: "الاستدامة" },
        value: {
          en: "LEED Gold and Mostadam Gold targeted",
          ar: "مستهدف LEED الذهبية ومستدام الذهبية",
        },
      },
      {
        label: { en: "Parking ratio", ar: "نسبة المواقف" },
        value: { en: "1 : 69 m²", ar: "1 : 69 م²" },
      },
      {
        label: { en: "Amenity", ar: "المرافق" },
        value: {
          en: "Two-level amenity podium",
          ar: "منصة مرافق من مستويين",
        },
      },
    ],
    connectivity: [
      {
        en: "On the western development corridor, 20 minutes from central Riyadh.",
        ar: "على ممر التطوير الغربي، 20 دقيقة من وسط الرياض.",
      },
      {
        en: "Direct access to the western ring road.",
        ar: "مدخل مباشر على الطريق الدائري الغربي.",
      },
      {
        en: "Metro extension reservation adjacent to the plot.",
        ar: "حجز امتداد المترو بمحاذاة القطعة.",
      },
    ],
    documentation: [
      {
        en: "Freehold title issued; masterplan consent granted.",
        ar: "صك ملكية حرة صادر مع موافقة المخطط العام.",
      },
      {
        en: "Agreements for lease drafted; Ejar registration at completion.",
        ar: "اتفاقيات التأجير مُعدّة، والتسجيل عبر إيجار عند الإنجاز.",
      },
      {
        en: "Construction-phase reporting pack issued monthly.",
        ar: "حزمة تقارير مرحلة الإنشاء تصدر شهريًا.",
      },
    ],
    images: [
      img(
        "qiddiya-gateway-offices",
        1,
        {
          en: "Render of the office building on the western corridor",
          ar: "منظور للمبنى المكتبي على الممر الغربي",
        },
        "Photoreal architectural render of a sixteen-storey headquarters office building at golden hour: bone limestone piers with deep recessed bronze-clay glazing, a two-level amenity podium with planted terraces, sculptural entrance canopy in deep pine green, wide landscaped forecourt with desert planting. No people, no branding, three-quarter view, warm earth palette, institutional.",
      ),
      img(
        "qiddiya-gateway-offices",
        2,
        {
          en: "Render of the amenity podium terrace",
          ar: "منظور لمصطبة منصة المرافق",
        },
        "Photoreal render of a corporate amenity terrace on a podium roof: bone stone paving, deep pine-green pergola, burnt-clay lounge seating, olive and acacia planting, city skyline in warm haze beyond. Empty of people, late afternoon light, warm earth palette, premium and calm.",
      ),
      img(
        "qiddiya-gateway-offices",
        3,
        {
          en: "Render of the headquarters entrance hall",
          ar: "منظور لبهو مدخل المقر الرئيسي",
        },
        "Photoreal render of a triple-height headquarters entrance hall, monolithic bone limestone walls, a floating dark timber stair, deep pine-green feature volume, burnt-clay bench seating, daylight raking from a slot skylight. Empty of people, architectural render quality, warm earth palette, no gold.",
      ),
    ],
  },
];

export const featuredProperties = properties.filter((p) => p.featured);

export function getProperty(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function relatedProperties(current: Property, count = 3) {
  const sameClass = properties.filter(
    (p) => p.slug !== current.slug && p.assetClass === current.assetClass,
  );
  const rest = properties.filter(
    (p) => p.slug !== current.slug && p.assetClass !== current.assetClass,
  );
  return [...sameClass, ...rest].slice(0, count);
}

export function bandOf(priceSar: number | null): PriceBandId | null {
  if (priceSar === null) return null;
  const band = priceBands.find((b) => priceSar >= b.min && priceSar < b.max);
  return band ? band.id : null;
}
