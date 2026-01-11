const img = (fileName: string) => `/fwegypt/${fileName}`;

export type ProductCategory = {
  name_en: string;
  /**
   * Arabic label is preferred (site is RTL/Arabic-first),
   * but emails are mostly EN, so some entries may be best-effort.
   */
  name_ar: string;
  slug: string;
  image: string | null;
  children?: ProductCategory[];
  description_ar?: string;
};

export type Brand = {
  name: string;
  slug: string;
  categories: ProductCategory[];
};

/**
 * Brands + their products/categories as provided in
 * `Gmail - FW_ Egypt.pdf` (exported email thread).
 *
 * Notes:
 * - Emails explicitly say: "We will cancel BCA and BOWER brands please"
 * - Later emails also include "8-NSK" and "9-Timken"
 */
export const brands: Brand[] = [
  {
    name: "NTN",
    slug: "ntn",
    categories: [
      {
        name_en: "Deep Groove Ball Bearings",
        name_ar: "رلمان بلي ذو أخدود عميق",
        slug: "deep-groove-ball-bearings",
        image: img("Deep Groove Ball Bearings .png"),
      },
      {
        name_en: "Miniature Ball Bearings",
        name_ar: "رلمان بلي صغير",
        slug: "miniature-ball-bearings",
        image: img("Miniature Ball Bearings .png"),
      },
      {
        name_en: "Spherical Roller Bearings",
        name_ar: "رلمان بلي كروي",
        slug: "spherical-roller-bearings",
        image: img("Spherical roller bearings.jpg"),
      },
      {
        name_en: "Tapered Roller Bearings",
        name_ar: "رلمان بلي مخروطي",
        slug: "tapered-roller-bearings",
        image: img("Tapered roller bearing.jpg"),
      },
      {
        name_en: "Single-Row Cylindrical Roller Bearings",
        name_ar: "رلمان بلي أسطواني (صف واحد)",
        slug: "single-row-cylindrical-roller-bearings",
        image: img("Cylindrical roller bearings.png"),
      },
      {
        name_en: "Single-Row Angular Contact Ball Bearings",
        name_ar: "رلمان بلي ذو تلامس زاوي (صف واحد)",
        slug: "single-row-angular-contact-ball-bearings",
        image: img("Angular contact ball bearings.jpg"),
      },
      {
        name_en: "Sealed and Shielded Double Row Angular Contact Ball Bearings",
        name_ar: "رلمان تلامس زاوي مزدوج (محكم/مغلق)",
        slug: "sealed-shielded-double-row-angular-contact-ball-bearings",
        image: img("Angular contact ball bearings2.jpg"),
      },
      {
        name_en: "Bearing Units & Pillow Blocks",
        name_ar: "وحدات محامل وبلوكات",
        slug: "bearing-units-pillow-blocks",
        image: img("Bearing Units.png"),
      },
      {
        name_en: "Needle Roller Bearings",
        name_ar: "رولمان إبري",
        slug: "needle-roller-bearings",
        image: img("Needle roller bearings.webp"),
      },
      {
        name_en: "Self-Aligning Ball Bearings",
        name_ar: "رلمان بلي ذاتي المحاذاة",
        slug: "self-aligning-ball-bearings",
        image: img("Self-Aligning Ball Bearings.png"),
      },
      {
        name_en: "Thrust Ball Bearings",
        name_ar: "رلمان بلي محوري (Thrust)",
        slug: "thrust-ball-bearings",
        image: img("Thrust ball bearings.avif"),
      },
      {
        name_en: "Thrust Spherical Roller Bearings",
        name_ar: "رلمان كروي محوري (Thrust)",
        slug: "thrust-spherical-roller-bearings",
        image: img("Thrust Roller Bearings.jpg"),
      },
      {
        name_en: "Duplex Angular Contact Ball Bearings",
        name_ar: "رلمان تلامس زاوي مزدوج (Duplex)",
        slug: "duplex-angular-contact-ball-bearings",
        image: img("Angular contact ball bearings1.jpg"),
      },
      {
        name_en: "SL Type Cylindrical Roller Bearings",
        name_ar: "رلمان أسطواني نوع SL",
        slug: "sl-type-cylindrical-roller-bearings",
        image: img("Cylindrical Roller Bearings.jpg"),
      },
      {
        name_en: "Double-Row Cylindrical Roller Bearings",
        name_ar: "رلمان أسطواني (صفين)",
        slug: "double-row-cylindrical-roller-bearings",
        image: img("Double-Row Cylindrical Roller Bearings.jpg"),
      },
      {
        name_en: "Double-Row Tapered Roller Bearings",
        name_ar: "رلمان مخروطي (صفين)",
        slug: "double-row-tapered-roller-bearings",
        image: img("Double tapered roller bearings.jpg"),
      },
      {
        name_en: "Spherical Roller Bearings with High-strength Cage",
        name_ar: "رلمان كروي بقفص عالي المتانة",
        slug: "spherical-roller-bearings-high-strength-cage",
        image: img("Spherical roller bearings.jpg"),
      },
      {
        name_en: "Four-Row Cylindrical Roller Bearings",
        name_ar: "رلمان أسطواني (أربع صفوف)",
        slug: "four-row-cylindrical-roller-bearings",
        image: img("Cylindrical roller bearings.png"),
      },
    ],
  },
  {
    name: "SNR",
    slug: "snr",
    categories: [
      {
        name_en: "Single-row radial ball bearings",
        name_ar: "رلمان بلي شعاعي (صف واحد)",
        slug: "single-row-radial-ball-bearings",
        image: img("Deep groove ball bearings.jpg"),
      },
      {
        name_en: "Stainless Steel ball bearings",
        name_ar: "رلمان بلي ستانلس ستيل",
        slug: "stainless-steel-ball-bearings",
        image: img("CARBON.png"),
      },
      {
        name_en: "Bearing for special applications",
        name_ar: "محامل لتطبيقات خاصة",
        slug: "bearings-special-applications",
        image: null,
      },
      {
        name_en: "Bearing-inserts",
        name_ar: "محامل إدخال (Insert)",
        slug: "bearing-inserts",
        image: img("UC series ball bearings housed units.jpg"),
      },
      {
        name_en: "Single-row angular-contact ball bearings",
        name_ar: "رلمان تلامس زاوي (صف واحد)",
        slug: "single-row-angular-contact",
        image: img("Angular contact ball bearings.jpg"),
        children: [
          {
            name_en: "4-point angular-contact bearings",
            name_ar: "رلمان تلامس زاوي (4 نقاط)",
            slug: "4-point-angular-contact-bearings",
            image: img("Four-point contact ball bearings.avif"),
          },
          {
            name_en: "Angular-contact bearings high precision",
            name_ar: "رلمان تلامس زاوي عالي الدقة",
            slug: "high-precision-angular-contact-bearings",
            image: img("Super Precision Angular Contact Ball Bearings.jpg"),
          },
        ],
      },
      {
        name_en: "Double-row ball bearings",
        name_ar: "رلمان بلي (صفين)",
        slug: "double-row-ball-bearings",
        image: img("Deep groove ball bearings.jpg"),
        children: [
          {
            name_en: "Radial double-row ball bearings",
            name_ar: "رلمان بلي شعاعي (صفين)",
            slug: "radial-double-row-ball-bearings",
            image: img("Deep groove ball bearings.jpg"),
          },
          {
            name_en: "Double-row angular-contact ball bearings",
            name_ar: "رلمان تلامس زاوي (صفين)",
            slug: "double-row-angular-contact-ball-bearings",
            image: img("Angular contact ball bearings2.jpg"),
          },
          {
            name_en: "Double-row self-aligning ball bearings",
            name_ar: "رلمان ذاتي المحاذاة (صفين)",
            slug: "double-row-self-aligning-ball-bearings",
            image: img("Self-Aligning Ball Bearings.jpg"),
          },
        ],
      },
      {
        name_en: "Cylindrical roller bearings",
        name_ar: "رلمان أسطواني",
        slug: "cylindrical-roller-bearings",
        image: img("Cylindrical roller bearings.png"),
      },
      {
        name_en: "Tapered roller bearings",
        name_ar: "رلمان مخروطي",
        slug: "tapered-roller-bearings",
        image: img("Tapered roller bearing.jpg"),
        children: [
          {
            name_en: "Single-row tapered roller bearings",
            name_ar: "رلمان مخروطي (صف واحد)",
            slug: "single-row-tapered-roller-bearings",
            image: img("Metric tapered roller bearings.jpg"),
          },
        ],
      },
      // In the emails, this is listed as a standalone item (not nested under tapered roller bearings)
      {
        name_en: "Double-row spherical roller bearings",
        name_ar: "رلمان كروي (صفين)",
        slug: "double-row-spherical-roller-bearings",
        image: img("Spherical roller bearings.jpg"),
      },
      {
        name_en: "Thrust bearings",
        name_ar: "محامل محورية (Thrust)",
        slug: "thrust-bearings",
        image: img("Thrust bearings1.jpg"),
        children: [
          {
            name_en: "Thrust ball bearings",
            name_ar: "رلمان بلي محوري (Thrust)",
            slug: "thrust-ball-bearings",
            image: img("Thrust ball bearings.avif"),
          },
          {
            name_en: "Spherical roller thrust bearings",
            name_ar: "رلمان كروي محوري",
            slug: "spherical-roller-thrust-bearings",
            image: img("Thrust Roller Bearings.jpg"),
          },
        ],
      },
      {
        name_en: "Sleeves and accessories",
        name_ar: "جلب وملحقات",
        slug: "sleeves-and-accessories",
        image: img("Adapter sleeves.avif"),
        children: [
          {
            name_en: "Adapter and withdrawal sleeves",
            name_ar: "جلب تركيب وسحب",
            slug: "adapter-withdrawal-sleeves",
            image: img("Withdrawal sleeves.avif"),
          },
          {
            name_en: "Nuts and washers",
            name_ar: "صواميل وغسالات",
            slug: "nuts-and-washers",
            image: null,
          },
          {
            name_en: "Self-locking precision nuts",
            name_ar: "صواميل دقيقة ذاتية القفل",
            slug: "self-locking-precision-nuts",
            image: null,
          },
          {
            name_en: "Snap ring",
            name_ar: "حلقة تثبيت (Snap ring)",
            slug: "snap-ring",
            image: null,
          },
          {
            name_en: "Self-aligning bearing units",
            name_ar: "وحدات محامل ذاتية المحاذاة",
            slug: "self-aligning-bearing-units",
            image: img("Ball bearing units.jpg"),
            children: [
              {
                name_en: "Cast iron or pressed steel housing",
                name_ar: "هيكل حديد زهر أو صاج",
                slug: "cast-iron-or-pressed-steel-housing",
                image: img("Ball bearing units.jpg"),
              },
              {
                name_en: "Stainless steel housing",
                name_ar: "هيكل ستانلس ستيل",
                slug: "stainless-steel-housing",
                image: img("Ball bearing units.jpg"),
              },
              {
                name_en: "Thermoplastic housing",
                name_ar: "هيكل ثيرموبلاستيك",
                slug: "thermoplastic-housing",
                image: img("Ball bearing units.jpg"),
              },
            ],
          },
          {
            name_en: "Split pillow blocks",
            name_ar: "بلوكات وسادة مقسومة",
            slug: "split-pillow-blocks",
            image: img("Plummer blocks.jpg"),
            children: [
              {
                name_en: "Adapter sleeve mounting",
                name_ar: "تركيب بجلبة",
                slug: "adapter-sleeve-mounting",
                image: img("Plummer blocks.jpg"),
              },
              {
                name_en: "Cylindrical bore",
                name_ar: "فتحة أسطوانية",
                slug: "cylindrical-bore",
                image: img("Plummer blocks.jpg"),
              },
            ],
          },
          {
            name_en: "Maintenance products",
            name_ar: "منتجات صيانة",
            slug: "maintenance-products",
            image: null,
            children: [
              { name_en: "SNR Industry services", name_ar: "خدمات صناعية", slug: "snr-industry-services", image: null },
              { name_en: "Linear motion", name_ar: "الحركة الخطية", slug: "linear-motion", image: img("Linear Guides.webp") },
              {
                name_en: "Special bearings",
                name_ar: "محامل خاصة",
                slug: "special-bearings",
                image: null,
                children: [
                  { name_en: "Aerospace", name_ar: "الطيران", slug: "aerospace", image: null },
                  { name_en: "Automotive", name_ar: "السيارات", slug: "automotive", image: null },
                  { name_en: "Rail", name_ar: "السكك الحديدية", slug: "rail", image: null },
                  { name_en: "Mechatronics", name_ar: "الميكاترونكس", slug: "mechatronics", image: null },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "KSM",
    slug: "ksm",
    categories: [
      {
        name_en: "Ball Bearings",
        name_ar: "رولمان بلي",
        slug: "ball-bearings",
        image: img("Deep groove ball bearings.jpg"),
        children: [
          { name_en: "Deep groove ball bearings", name_ar: "رلمان بلي ذو أخدود عميق", slug: "deep-groove-ball-bearings", image: img("Deep groove ball bearings.jpg") },
          { name_en: "Self-aligning ball bearings", name_ar: "رلمان بلي ذاتي المحاذاة", slug: "self-aligning-ball-bearings", image: img("Self-Aligning Ball Bearings.jpg") },
          { name_en: "Double row angular contact ball bearings", name_ar: "رلمان تلامس زاوي (صفين)", slug: "double-row-angular-contact-ball-bearings", image: img("Angular contact ball bearings2.jpg") },
          { name_en: "Thrust ball bearings", name_ar: "رلمان بلي محوري", slug: "thrust-ball-bearings", image: img("Thrust ball bearings.avif") },
          { name_en: "Stainless steel (SUS 440 C) ball bearings", name_ar: "رلمان ستانلس (SUS 440C)", slug: "stainless-steel-sus-440c-ball-bearings", image: null },
        ],
      },
      {
        name_en: "Needle Roller Bearings",
        name_ar: "رولمان إبري",
        slug: "needle-roller-bearings",
        image: img("Needle roller bearings.webp"),
        children: [
          { name_en: "Needle roller and cage assemblies", name_ar: "تجميعات بكر إبري وقفص", slug: "needle-roller-and-cage-assemblies", image: img("Needle Roller Cages.jpg") },
          { name_en: "Drawn cup needle roller bearings", name_ar: "رولمان إبري بكوب مسحوب", slug: "drawn-cup-needle-roller-bearings", image: img("Shell Type Needle Roller Bearings.jpg") },
          { name_en: "Drawn cup needle roller bearings sealed type", name_ar: "رولمان إبري بكوب مسحوب (محكم)", slug: "drawn-cup-needle-roller-bearings-sealed", image: img("Shell Type Needle Roller Bearings.jpg") },
          { name_en: "One-way clutches", name_ar: "كلتشات اتجاه واحد", slug: "one-way-clutches", image: img("One way clutch bearings.webp") },
          { name_en: "Drawn cup needle clutches", name_ar: "كلتش إبري بكوب مسحوب", slug: "drawn-cup-needle-clutches", image: img("one way needle bearing.webp") },
          { name_en: "Machined-ring needle roller bearings with inner ring", name_ar: "رولمان إبري بحلقة داخلية", slug: "machined-ring-needle-roller-bearings-with-inner-ring", image: img("Machine Type Needle Roller Bearings.jpg") },
          { name_en: "Machined-ring needle roller bearings with inner ring sealed type", name_ar: "رولمان إبري بحلقة داخلية (محكم)", slug: "machined-ring-needle-roller-bearings-with-inner-ring-sealed", image: img("Machine Type Needle Roller Bearings.jpg") },
          { name_en: "Machined-ring needle roller bearings without inner ring", name_ar: "رولمان إبري بدون حلقة داخلية", slug: "machined-ring-needle-roller-bearings-without-inner-ring", image: img("Machine Type Needle Roller Bearings.jpg") },
          { name_en: "Machined-ring needle roller bearings, separable", name_ar: "رولمان إبري (قابل للفصل)", slug: "machined-ring-needle-roller-bearings-separable", image: img("Machine Type Needle Roller Bearings.jpg") },
          { name_en: "Thrust needle roller bearings", name_ar: "رولمان إبري محوري", slug: "thrust-needle-roller-bearings", image: img("Needle roller bearings.webp") },
          { name_en: "Needle roller bearings with thrust ball bearings", name_ar: "إبري مع بلي محوري", slug: "needle-roller-bearings-with-thrust-ball-bearings", image: img("Needle Roller Bearings with Thrust Ball Bearings.avif") },
          { name_en: "Needle roller bearings with angular contact ball bearings", name_ar: "إبري مع تلامس زاوي", slug: "needle-roller-bearings-with-angular-contact-ball-bearings", image: img("Angular contact ball bearings.jpg") },
          { name_en: "Needle roller bearings with three-point contact ball bearings", name_ar: "إبري مع تلامس ثلاثي النقاط", slug: "needle-roller-bearings-with-three-point-contact-ball-bearings", image: img("Four-point contact ball bearings.avif") },
          { name_en: "Roller followers yoke type track rollers", name_ar: "رولر فولوور (Yoke type)", slug: "roller-followers-yoke-type-track-rollers", image: img("Cam-followers & roller followers.webp") },
          { name_en: "Roller followers yoke type track rollers sealed type", name_ar: "رولر فولوور (Yoke type) محكم", slug: "roller-followers-yoke-type-track-rollers-sealed", image: img("Cam-followers & roller followers.webp") },
          { name_en: "Needle yoke type track rollers", name_ar: "Track rollers إبري (Yoke type)", slug: "needle-yoke-type-track-rollers", image: img("Cam-followers & roller followers.webp") },
          { name_en: "Cam followers stud type track rollers", name_ar: "Cam followers (Stud type)", slug: "cam-followers-stud-type-track-rollers", image: img("Cam Followers.jpg") },
          { name_en: "Cam followers stud type track rollers (multi-row cylindrical roller bearings)", name_ar: "Cam followers (multi-row)", slug: "cam-followers-stud-type-track-rollers-multi-row", image: img("Cam Followers.jpg") },
          { name_en: "Inner Rings", name_ar: "حلقات داخلية", slug: "inner-rings", image: img("Inner Rings.jpg") },
          { name_en: "Sealing Rings", name_ar: "حلقات مانعة للتسريب", slug: "sealing-rings", image: null },
          { name_en: "Track Roller Bearings Double Row", name_ar: "Track rollers (صفين)", slug: "track-roller-bearings-double-row", image: img("Roller Followers.png") },
          { name_en: "Linear Ball Bearings", name_ar: "محامل خطية (بلي)", slug: "linear-ball-bearings", image: img("Linear Bushings.avif") },
        ],
      },
      {
        name_en: "Adapter Sleeves",
        name_ar: "جلب تركيب",
        slug: "adapter-sleeves",
        image: img("Adapter sleeves.avif"),
        children: [
          { name_en: "Lock nuts", name_ar: "صواميل تثبيت", slug: "lock-nuts", image: null },
          { name_en: "Washers", name_ar: "غسالات", slug: "washers", image: null },
        ],
      },
      { name_en: "Taper Roller Bearings", name_ar: "رلمان مخروطي", slug: "taper-roller-bearings", image: img("Metric tapered roller bearings.jpg") },
      { name_en: "Spherical Roller Bearings", name_ar: "رلمان كروي", slug: "spherical-roller-bearings", image: img("Spherical roller bearings.jpg") },
      { name_en: "Spherical Roller Thrust Bearings", name_ar: "رلمان كروي محوري", slug: "spherical-roller-thrust-bearings", image: img("Thrust Roller Bearings.jpg") },
      { name_en: "Plummer Block Housings", name_ar: "هياكل (Plummer blocks)", slug: "plummer-block-housings", image: img("Plummer blocks.jpg") },
      {
        name_en: "Bearing Units",
        name_ar: "وحدات محامل",
        slug: "bearing-units",
        image: img("Ball bearing units.jpg"),
        children: [
          { name_en: "Standard duty pillow blocks cast housing set screws type", name_ar: "Pillow blocks (set screws)", slug: "standard-duty-pillow-blocks-set-screws", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty pillow blocks cast housing adapter type", name_ar: "Pillow blocks (adapter)", slug: "standard-duty-pillow-blocks-adapter", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty two bolts flanged units cast housing set screws type", name_ar: "Two-bolt flanged (set screws)", slug: "standard-duty-two-bolt-flanged-set-screws", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty two bolts flanged units cast housing adapter type", name_ar: "Two-bolt flanged (adapter)", slug: "standard-duty-two-bolt-flanged-adapter", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty flanged units cast housing special type set screws type", name_ar: "Flanged special (set screws)", slug: "standard-duty-flanged-special-set-screws", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty flanged units cast housing set screws type", name_ar: "Flanged (set screws)", slug: "standard-duty-flanged-set-screws", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty flanged units cast housing adapter type", name_ar: "Flanged (adapter)", slug: "standard-duty-flanged-adapter", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty flanged cartridge units cast housing set screws type", name_ar: "Flanged cartridge (set screws)", slug: "standard-duty-flanged-cartridge-set-screws", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty flanged cartridge units housing adapter type", name_ar: "Flanged cartridge (adapter)", slug: "standard-duty-flanged-cartridge-adapter", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty take-up units cast housing set screws type", name_ar: "Take-up units (set screws)", slug: "standard-duty-take-up-set-screws", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty hanger units set screws type", name_ar: "Hanger units (set screws)", slug: "standard-duty-hanger-set-screws", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty spherical outside surface ball bearings set screws type", name_ar: "Spherical outside surface (set screws)", slug: "standard-duty-spherical-outside-surface-set-screws", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty spherical outside surface ball bearings adapter type", name_ar: "Spherical outside surface (adapter)", slug: "standard-duty-spherical-outside-surface-adapter", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty spherical outside surface ball bearings eccentric locking collar type", name_ar: "Spherical outside surface (eccentric collar)", slug: "standard-duty-spherical-outside-surface-eccentric-collar", image: img("Ball bearing units.jpg") },
          { name_en: "Standard duty cylindrical surface ball bearings eccentric locking collar type", name_ar: "Cylindrical surface (eccentric collar)", slug: "standard-duty-cylindrical-surface-eccentric-collar", image: img("Ball bearing units.jpg") },
          {
            name_en: "More bearing unit variants (coming soon)",
            name_ar: "مزيد من الأنواع قريباً",
            slug: "more-bearing-unit-variants-coming-soon",
            image: null,
          },
        ],
      },
    ],
  },
  {
    name: "QUAVAL",
    slug: "quaval",
    categories: [
      {
        name_en: "Deep Groove Ball Bearings",
        name_ar: "رلمان بلي ذو أخدود عميق",
        slug: "deep-groove-ball-bearings",
        image: img("Deep groove ball bearings.jpg"),
        children: [
          {
            name_en: "Single-row deep groove ball bearings",
            name_ar: "أخدود عميق (صف واحد)",
            slug: "single-row-deep-groove-ball-bearings",
            image: img("Single-row deep groove ball bearings.webp"),
          },
        ],
      },
      {
        name_en: "Roller Bearings",
        name_ar: "محامل رول",
        slug: "roller-bearings",
        image: img("Cylindrical roller bearings.png"),
        children: [
          {
            name_en: "Cylindrical roller bearings",
            name_ar: "رلمان أسطواني",
            slug: "cylindrical-roller-bearings",
            image: img("Cylindrical roller bearings.png"),
            children: [
              {
                name_en: "Single-row cylindrical roller bearings",
                name_ar: "أسطواني (صف واحد)",
                slug: "single-row-cylindrical-roller-bearings",
                image: img("Cylindrical roller bearings.png"),
              },
            ],
          },
        ],
      },
      {
        name_en: "Tapered Roller Bearings",
        name_ar: "رلمان مخروطي",
        slug: "tapered-roller-bearings",
        image: img("Tapered roller bearing.jpg"),
        children: [
          { name_en: "Metric single-row tapered roller bearings", name_ar: "مخروطي متري (صف واحد)", slug: "metric-single-row-tapered-roller-bearings", image: img("Metric tapered roller bearings.jpg") },
          { name_en: "Inch single-row tapered roller bearings", name_ar: "مخروطي بوصة (صف واحد)", slug: "inch-single-row-tapered-roller-bearings", image: img("Tapered roller bearings in inch.png") },
        ],
      },
      {
        name_en: "Spherical Roller Bearings",
        name_ar: "رلمان كروي",
        slug: "spherical-roller-bearings",
        image: img("Spherical roller bearings.jpg"),
        children: [
          { name_en: "Spherical Roller Bearings", name_ar: "رلمان كروي", slug: "spherical-roller-bearings-standard", image: img("Spherical roller bearings.jpg") },
          { name_en: "Spherical Roller Bearings on an adapter sleeve", name_ar: "كروي على جلبة تركيب", slug: "spherical-roller-bearings-on-adapter-sleeve", image: img("Adapter sleeves.avif") },
          { name_en: "Spherical roller bearings on a withdrawal sleeve", name_ar: "كروي على جلبة سحب", slug: "spherical-roller-bearings-on-withdrawal-sleeve", image: img("Withdrawal sleeves.avif") },
        ],
      },
    ],
  },
  {
    name: "DKF",
    slug: "dkf",
    categories: [
      { name_en: "Deep Groove Ball Bearings", name_ar: "رلمان بلي ذو أخدود عميق", slug: "deep-groove-ball-bearings", image: img("Deep Groove Ball Bearings.webp") },
      { name_en: "Miniature Ball Bearings", name_ar: "رلمان بلي صغير", slug: "miniature-ball-bearings", image: img("Miniature ball bearings.png") },
      { name_en: "Spherical Roller Bearings", name_ar: "رلمان كروي", slug: "spherical-roller-bearings", image: img("Spherical roller bearings.jpg") },
      { name_en: "Tapered Roller Bearings", name_ar: "رلمان مخروطي", slug: "tapered-roller-bearings", image: img("Tapered roller bearing.jpg") },
      { name_en: "Single-Row Cylindrical Roller Bearings", name_ar: "رلمان أسطواني (صف واحد)", slug: "single-row-cylindrical-roller-bearings", image: img("Cylindrical roller bearings.png") },
      { name_en: "Single-Row Angular Contact Ball Bearings", name_ar: "رلمان تلامس زاوي (صف واحد)", slug: "single-row-angular-contact-ball-bearings", image: img("Angular contact ball bearings.jpg") },
      { name_en: "Needle Roller Bearings", name_ar: "رولمان إبري", slug: "needle-roller-bearings", image: img("Needle bearings.jpg") },
      { name_en: "Self-Aligning Ball Bearings", name_ar: "رلمان ذاتي المحاذاة", slug: "self-aligning-ball-bearings", image: img("Self-aligning ball bearings.avif") },
      { name_en: "Thrust Ball Bearings", name_ar: "رلمان بلي محوري", slug: "thrust-ball-bearings", image: img("Thrust Ball Bearings.png") },
      { name_en: "Thrust Spherical Roller Bearings", name_ar: "رلمان كروي محوري", slug: "thrust-spherical-roller-bearings", image: img("Thrust Roller Bearings.jpg") },
      { name_en: "Double-Row Cylindrical Roller Bearings", name_ar: "رلمان أسطواني (صفين)", slug: "double-row-cylindrical-roller-bearings", image: img("Double-Row Cylindrical Roller Bearings.jpg") },
      { name_en: "Double-Row Tapered Roller Bearings", name_ar: "رلمان مخروطي (صفين)", slug: "double-row-tapered-roller-bearings", image: img("Double tapered roller bearings.jpg") },
    ],
  },
  {
    name: "KINEX",
    slug: "kinex",
    categories: [
      { name_en: "Single-Row Deep Groove Ball Bearings", name_ar: "أخدود عميق (صف واحد)", slug: "single-row-deep-groove-ball-bearings", image: img("Single-row deep groove ball bearings.webp") },
      { name_en: "Single-Row Angular Contact Ball Bearings", name_ar: "تلامس زاوي (صف واحد)", slug: "single-row-angular-contact-ball-bearings", image: img("Angular contact ball bearings.jpg") },
      { name_en: "Double-Row Angular Contact Ball Bearings", name_ar: "تلامس زاوي (صفين)", slug: "double-row-angular-contact-ball-bearings", image: img("Angular contact ball bearings2.jpg") },
      { name_en: "Double-Row Self-Aligning Ball Bearings", name_ar: "ذاتي المحاذاة (صفين)", slug: "double-row-self-aligning-ball-bearings", image: img("Self-Aligning Ball Bearings.jpg") },
      { name_en: "Thrust Ball Bearings", name_ar: "رلمان بلي محوري", slug: "thrust-ball-bearings", image: img("Thrust ball bearings.avif") },
      { name_en: "Single-Row Cylindrical Roller Bearings", name_ar: "أسطواني (صف واحد)", slug: "single-row-cylindrical-roller-bearings", image: img("Cylindrical roller bearings.png") },
      { name_en: "Needle Roller Bearings", name_ar: "رولمان إبري", slug: "needle-roller-bearings", image: img("Needle bearings.jpg") },
      { name_en: "Single Row Tapered Roller Bearings", name_ar: "مخروطي (صف واحد)", slug: "single-row-tapered-roller-bearings", image: img("Metric tapered roller bearings.jpg") },
      { name_en: "Single-Row Full-Complement Cylindrical Roller Bearings", name_ar: "أسطواني كامل (صف واحد)", slug: "single-row-full-complement-cylindrical-roller-bearings", image: img("Full Complement Cylindrical Roller Bearings.jpg") },
      { name_en: "Double-Row Full-Complement Cylindrical Roller Bearings", name_ar: "أسطواني كامل (صفين)", slug: "double-row-full-complement-cylindrical-roller-bearings", image: img("Full Complement Cylindrical Roller Bearings.jpg") },
      { name_en: "Double-Row Spherical Roller Bearings", name_ar: "كروي (صفين)", slug: "double-row-spherical-roller-bearings", image: img("Spherical roller bearings.jpg") },
      { name_en: "Spherical Plain Radial Bearings", name_ar: "محامل كروية بسيطة", slug: "spherical-plain-radial-bearings", image: img("Spherical plain bearings.jpg") },
      { name_en: "Spherical Roller Thrust Bearings", name_ar: "كروي محوري", slug: "spherical-roller-thrust-bearings", image: img("Thrust Roller Bearings.jpg") },
      { name_en: "Cylindrical Roller Thrust Bearings", name_ar: "أسطواني محوري", slug: "cylindrical-roller-thrust-bearings", image: img("Thrust cylindrical roller bearings.jpg") },
      { name_en: "Insert Bearings and Housed Units", name_ar: "Insert & وحدات", slug: "insert-bearings-and-housed-units", image: img("UC series ball bearings housed units.jpg") },
      { name_en: "Special Cylindrical Roller Bearings for Railway Vehicles", name_ar: "أسطواني خاص للسكك الحديدية", slug: "special-cylindrical-roller-bearings-for-railway-vehicles", image: null },
      { name_en: "Special Double Row Ball Bearings for Textile Machines and Measuring Instruments", name_ar: "بلي صفين خاص للمنسوجات والقياس", slug: "special-double-row-ball-bearings-textile-measuring", image: null },
      { name_en: "Special Double Row Bearings for Water Pumps of Combustion Engines", name_ar: "صفين خاص لطلمبات المياه", slug: "special-double-row-bearings-water-pumps", image: img("Water pump bearings.png") },
    ],
  },
  {
    name: "STC-STEYR",
    slug: "stc-steyr",
    categories: [
      {
        name_en: "Ball Bearings",
        name_ar: "رولمان بلي",
        slug: "ball-bearings",
        image: img("Deep groove ball bearings.jpg"),
        children: [
          { name_en: "Deep-groove ball bearings", name_ar: "أخدود عميق", slug: "deep-groove-ball-bearings", image: img("Deep Groove Ball Bearings.webp") },
          { name_en: "Axial deep-groove ball bearings", name_ar: "أخدود عميق محوري", slug: "axial-deep-groove-ball-bearings", image: img("Axial Deep Groove Ball Bearings.gif") },
          { name_en: "Angular contact ball bearings", name_ar: "تلامس زاوي", slug: "angular-contact-ball-bearings", image: img("Angular contact ball bearings.jpg") },
          { name_en: "Spindle bearings", name_ar: "رلمان مغزلي", slug: "spindle-bearings", image: img("Spindle Bearings.jpg") },
          { name_en: "Self-aligning ball bearings", name_ar: "ذاتي المحاذاة", slug: "self-aligning-ball-bearings", image: img("Self-Aligning Ball Bearings.jpg") },
          { name_en: "Four-point contact bearings", name_ar: "تلامس رباعي النقاط", slug: "four-point-contact-bearings", image: img("Four-point contact ball bearings.avif") },
        ],
      },
      {
        name_en: "Roller Bearings",
        name_ar: "محامل رول",
        slug: "roller-bearings",
        image: img("Cylindrical roller bearings.png"),
        children: [
          { name_en: "Spherical roller bearings", name_ar: "كروي", slug: "spherical-roller-bearings", image: img("Spherical roller bearings.jpg") },
          { name_en: "Axial spherical roller bearings", name_ar: "كروي محوري", slug: "axial-spherical-roller-bearings", image: img("Axial Spherical Roller Bearings.jpg") },
          { name_en: "Cylindrical roller bearings", name_ar: "أسطواني", slug: "cylindrical-roller-bearings", image: img("Cylindrical roller bearings.png") },
          { name_en: "Full-complement cylindrical roller bearings", name_ar: "أسطواني كامل", slug: "full-complement-cylindrical-roller-bearings", image: img("Full-complement cylindrical roller bearings.avif") },
          { name_en: "Axial cylindrical roller bearings", name_ar: "أسطواني محوري", slug: "axial-cylindrical-roller-bearings", image: img("Axial cylindrical roller bearings.png") },
          { name_en: "Tapered roller bearings", name_ar: "مخروطي", slug: "tapered-roller-bearings", image: img("Tapered roller bearing.jpg") },
          { name_en: "Matched tapered roller bearings", name_ar: "مخروطي مطابق", slug: "matched-tapered-roller-bearings", image: img("Matched tapered roller bearings.avif") },
          { name_en: "Tapered roller bearings in inch sizes", name_ar: "مخروطي (بوصة)", slug: "tapered-roller-bearings-inch", image: img("Tapered roller bearings in inch.png") },
          { name_en: "Needle bearings", name_ar: "إبري", slug: "needle-bearings", image: img("Needle bearings.jpg") },
          { name_en: "Barrel-shaped bearings", name_ar: "برميلي", slug: "barrel-shaped-bearings", image: null },
          { name_en: "Crossed roller bearings", name_ar: "أسطواني متقاطع", slug: "crossed-roller-bearings", image: img("Crossed roller bearings.jpg") },
        ],
      },
    ],
  },
  {
    name: "NSK",
    slug: "nsk",
    categories: [
      // From PDF: --- PAGE 170 --- (brand list is broader than the earlier 2-line email)
      { name_en: "Sigle-row deep groove ball bearings", name_ar: "أخدود عميق (صف واحد)", slug: "single-row-deep-groove-ball-bearings", image: img("Single-row deep groove ball bearings.webp") },
      { name_en: "Miniature ball bearings", name_ar: "رلمان بلي صغير", slug: "miniature-ball-bearings", image: img("Miniature ball bearings.png") },
      { name_en: "Angular contact ball bearings", name_ar: "تلامس زاوي", slug: "angular-contact-ball-bearings", image: img("Angular contact ball bearings.jpg") },
      { name_en: "Super precision", name_ar: "سوبر بريسيجن", slug: "super-precision", image: img("Super Precision Angular Contact Ball Bearings.jpg") },
      { name_en: "Four-point contact ball bearings", name_ar: "تلامس رباعي النقاط", slug: "four-point-contact-ball-bearings", image: img("Four-point contact ball bearings.avif") },
      { name_en: "Self-aligning ball bearings", name_ar: "ذاتي المحاذاة", slug: "self-aligning-ball-bearings", image: img("Self-Aligning Ball Bearings.jpg") },
      { name_en: "Cylindrical roller bearings", name_ar: "أسطواني", slug: "cylindrical-roller-bearings", image: img("Cylindrical roller bearings.png") },
      { name_en: "Double-row cylindrical roller bearings", name_ar: "أسطواني (صفين)", slug: "double-row-cylindrical-roller-bearings", image: img("Double-Row Cylindrical Roller Bearings.jpg") },
      { name_en: "Full-complement cylindrical roller bearings", name_ar: "أسطواني كامل", slug: "full-complement-cylindrical-roller-bearings", image: img("Full-complement cylindrical roller bearings.avif") },
      { name_en: "Single-row tapered roller bearings", name_ar: "مخروطي (صف واحد)", slug: "single-row-tapered-roller-bearings", image: img("Metric tapered roller bearings.jpg") },
      { name_en: "Double-row tapered roller bearings", name_ar: "مخروطي (صفين)", slug: "double-row-tapered-roller-bearings", image: img("Double tapered roller bearings.jpg") },
      { name_en: "Spherical roller bearings", name_ar: "كروي", slug: "spherical-roller-bearings", image: img("Spherical roller bearings.jpg") },
      { name_en: "Thrust ball bearings", name_ar: "بلي محوري", slug: "thrust-ball-bearings", image: img("Thrust ball bearings.avif") },
      { name_en: "Thrust cylindrical roller bearings", name_ar: "أسطواني محوري", slug: "thrust-cylindrical-roller-bearings", image: img("Thrust cylindrical roller bearings.jpg") },
      { name_en: "Thrust tapered roller bearings", name_ar: "مخروطي محوري", slug: "thrust-tapered-roller-bearings", image: img("Thrust tapered roller bearings.jpg") },
      { name_en: "Thrust spherical roller bearings", name_ar: "كروي محوري", slug: "thrust-spherical-roller-bearings", image: img("Thrust Roller Bearings.jpg") },
      { name_en: "Needle roller bearings", name_ar: "إبري", slug: "needle-roller-bearings", image: img("Needle roller bearings.webp") },
      { name_en: "Ball bearing units", name_ar: "وحدات محامل", slug: "ball-bearing-units", image: img("Ball bearing units.jpg") },
      { name_en: "Plummer blocks", name_ar: "بلوكات (Plummer blocks)", slug: "plummer-blocks", image: img("Plummer blocks.jpg") },
      { name_en: "Accessories", name_ar: "الإكسسوارات", slug: "accessories", image: img("Accessories2.avif") },
      { name_en: "Ball screws", name_ar: "Ball screws", slug: "ball-screws", image: null },
      { name_en: "Linear Guides", name_ar: "Linear Guides", slug: "linear-guides", image: img("Linear Guides.webp") },
      { name_en: "Water pump bearings", name_ar: "محامل طلمبات المياه", slug: "water-pump-bearings", image: img("Water pump bearings.png") },
      { name_en: "Cam-followers & roller followers", name_ar: "Cam followers & roller followers", slug: "cam-followers-and-roller-followers", image: img("Cam-followers & roller followers.webp") },
      { name_en: "One way clutch bearings", name_ar: "One-way clutch bearings", slug: "one-way-clutch-bearings", image: img("One way clutch bearings.webp") },
      { name_en: "One way needle bearings", name_ar: "One-way needle bearings", slug: "one-way-needle-bearings", image: img("one way needle bearing.webp") },
    ],
  },
  {
    name: "TIMKEN",
    slug: "timken",
    categories: [
      { name_en: "Tapered Roller Bearings", name_ar: "رلمان مخروطي", slug: "tapered-roller-bearings", image: img("Tapered roller bearing.jpg") },
      { name_en: "Double-Tapered Roller Bearings", name_ar: "مخروطي مزدوج", slug: "double-tapered-roller-bearings", image: img("Double tapered roller bearings.jpg") },
      { name_en: "AP Bearings", name_ar: "محامل AP", slug: "ap-bearings", image: img("AP bearings.jpg") },
      { name_en: "Spherical Roller Bearings", name_ar: "رلمان كروي", slug: "spherical-roller-bearings", image: img("Spherical roller bearings.jpg") },
      { name_en: "Thrust Bearings", name_ar: "محامل محورية", slug: "thrust-bearings", image: img("Thrust bearings1.jpg") },
      { name_en: "Spherical Roller Bearings Solid Block Housed Units", name_ar: "وحدات محامل (Solid Block)", slug: "spherical-roller-bearings-solid-block-housed-units", image: img("Equipment .jpg") },
      { name_en: "SAF-Split Block Housed Units", name_ar: "وحدات SAF (Split Block)", slug: "saf-split-block-housed-units", image: img("SAF-split block housed units.jpg") },
      { name_en: "Type E Mounted Tapered Roller Bearings", name_ar: "محامل مخروطي نوع E", slug: "type-e-mounted-tapered-roller-bearings", image: img("Type E mounted tapered roller bearings.jpg") },
      { name_en: "UC Series Ball Bearing Housed Units", name_ar: "وحدات UC", slug: "uc-series-ball-bearing-housed-units", image: img("UC series ball bearings housed units.jpg") },
      { name_en: "Deep Groove Ball Bearings", name_ar: "أخدود عميق", slug: "deep-groove-ball-bearings", image: img("Deep groove ball bearings.jpg") },
      { name_en: "Cylindrical Roller Bearings", name_ar: "أسطواني", slug: "cylindrical-roller-bearings", image: img("Cylindrical roller bearings.png") },
      { name_en: "Angular Contact Ball Bearings", name_ar: "تلامس زاوي", slug: "angular-contact-ball-bearings", image: img("Angular contact ball bearings.jpg") },
      { name_en: "SNT Plummer Block", name_ar: "SNT Plummer Block", slug: "snt-plummer-block", image: img("SNT plummer block.jpg") },
      { name_en: "Split Cylindrical Roller Bearing Housed Units", name_ar: "وحدات أسطواني مقسوم", slug: "split-cylindrical-roller-bearing-housed-units", image: img("Split Cylindrical Roller Bearing Housed Units.jpg") },
      { name_en: "Miniature & Thin Bearings", name_ar: "محامل صغيرة ورقيقة", slug: "miniature-and-thin-bearings", image: img("Miniature & Thin Bearings.jpg") },
    ],
  },
  {
    name: "JIB",
    slug: "jib",
    categories: [
      {
        name_en: "Major Products",
        name_ar: "المنتجات الرئيسية",
        slug: "major-products",
        image: img("Unit ball bearing.jpg"),
        children: [
          {
            name_en: "Unit Ball Bearing",
            name_ar: "Unit Ball Bearing",
            slug: "unit-ball-bearing",
            image: img("Unit ball bearing.jpg"),
            children: [
              { name_en: "General (UC, UR, SER, HC…)", name_ar: "عام (UC, UR, SER, HC…)", slug: "unit-ball-bearing-general", image: img("UC series ball bearings housed units.jpg") },
              { name_en: "Special (triple lip seal, black oxide…)", name_ar: "خاص (Triple lip seal…)", slug: "unit-ball-bearing-special", image: img("Custom-Made Ball Bearings .png") },
              { name_en: "High/Low temperature", name_ar: "حرارة عالية/منخفضة", slug: "unit-ball-bearing-high-low-temperature", image: img("High Tempreature bearing units.png") },
              // From PDF: "High temperature bearing units"
              { name_en: "High temperature bearing units", name_ar: "وحدات محامل حرارة عالية", slug: "high-temperature-bearing-units", image: img("High Tempreature bearing units.png") },
            ],
          },
          {
            name_en: "Silver Series (Standard/Stainless)",
            name_ar: "سلسلة Silver (ستاندرد/ستانلس)",
            slug: "silver-series",
            image: img("Clean series.png"),
            children: [
              { name_en: "USA silver series (USB, USC…)", name_ar: "USA silver series (USB, USC…)", slug: "usa-silver-series", image: img("Clean series.png") },
            ],
          },
          // From PDF: "Clean series"
          { name_en: "Clean series", name_ar: "Clean series", slug: "clean-series", image: img("Clean series.png") },
        ],
      },
      {
        name_en: "Special Products",
        name_ar: "منتجات خاصة",
        slug: "special-products",
        image: img("Deep groove ball bearings.jpg"),
        children: [
          { name_en: "Deep Groove Ball Bearing", name_ar: "أخدود عميق", slug: "deep-groove-ball-bearing", image: img("Deep groove ball bearings.jpg") },
          { name_en: "Spherical Roller Bearing", name_ar: "رلمان كروي", slug: "spherical-roller-bearing", image: img("Spherical roller bearings.jpg") },
          { name_en: "Housing (Standard/Special)", name_ar: "هياكل (ستاندرد/خاص)", slug: "housing-standard-special", image: img("Housings .png") },
          // From PDF: "Plastic series"
          { name_en: "Plastic series", name_ar: "Plastic series", slug: "plastic-series", image: img("Plastic series.webp") },
        ],
      },
      {
        name_en: "Other",
        name_ar: "أخرى",
        slug: "other",
        image: null,
        children: [
          { name_en: "Development of Special Bearings", name_ar: "تطوير محامل خاصة", slug: "development-of-special-bearings", image: null },
          { name_en: "Automotive Parts", name_ar: "قطع غيار سيارات", slug: "automotive-parts", image: null },
        ],
      },
      {
        // From PDF hover: "MACHINES STATE" and PDF click list: "Equipment & Machines"
        name_en: "Equipment & Machines",
        name_ar: "المعدات / الماكينات",
        slug: "machines-state",
        image: img("Equipment .jpg"),
        children: [
          { name_en: "Internal Grinding Machine", name_ar: "ماكينة تجليخ داخلي", slug: "internal-grinding-machine", image: img("Equipment .jpg") },
          { name_en: "Double Head Grinding Machine", name_ar: "ماكينة تجليخ مزدوج", slug: "double-head-grinding-machine", image: img("Equipment .jpg") },
          { name_en: "SPC Quality Control", name_ar: "SPC Quality Control", slug: "spc-quality-control", image: img("Equipment .jpg") },
          { name_en: "External Grinding Machine", name_ar: "ماكينة تجليخ خارجي", slug: "external-grinding-machine", image: img("Equipment .jpg") },
          { name_en: "Inner Raceway Grinder", name_ar: "تجليخ مجرى داخلي", slug: "inner-raceway-grinder", image: img("Equipment .jpg") },
          { name_en: "Inner Bore Grinder", name_ar: "تجليخ فتحة داخلية", slug: "inner-bore-grinder", image: img("Equipment .jpg") },
          { name_en: "Super Finishing Machine", name_ar: "ماكينة سوبر فينيش", slug: "super-finishing-machine", image: img("Equipment .jpg") },
          { name_en: "Inner Ring Grinder", name_ar: "تجليخ حلقة داخلية", slug: "inner-ring-grinder", image: img("Equipment .jpg") },
          { name_en: "Grinding Line", name_ar: "خط تجليخ", slug: "grinding-line", image: img("Equipment .jpg") },
          { name_en: "Size Sorting Machine", name_ar: "فرز مقاسات", slug: "size-sorting-machine", image: img("Equipment .jpg") },
          { name_en: "Ball Matching Machine", name_ar: "مطابقة بلي", slug: "ball-matching-machine", image: img("Equipment .jpg") },
          { name_en: "Retainer Assembling Machine", name_ar: "تجميع Retainer", slug: "retainer-assembling-machine", image: img("Equipment .jpg") },
          { name_en: "Bolt Assembling Machine", name_ar: "تجميع Bolt", slug: "bolt-assembling-machine", image: img("Equipment .jpg") },
          { name_en: "Assemble Line", name_ar: "خط تجميع", slug: "assemble-line", image: img("Equipment .jpg") },
          { name_en: "Cleanser", name_ar: "تنظيف", slug: "cleanser", image: img("Equipment .jpg") },
          { name_en: "Cover Assembling Machine", name_ar: "تجميع Cover", slug: "cover-assembling-machine", image: img("Equipment .jpg") },
          { name_en: "Vibration Checking Machine", name_ar: "فحص الاهتزاز", slug: "vibration-checking-machine", image: img("Equipment .jpg") },
          { name_en: "Noisy Measuring Machine", name_ar: "قياس الضوضاء", slug: "noisy-measuring-machine", image: img("Equipment .jpg") },
          { name_en: "Laser Marking Machine", name_ar: "ليزر ماركينج", slug: "laser-marking-machine", image: img("Equipment .jpg") },
          { name_en: "Non-Contact Measuring machine", name_ar: "قياس بدون تلامس", slug: "non-contact-measuring-machine", image: img("Equipment .jpg") },
          { name_en: "Roundness Testing Instruments", name_ar: "اختبار الاستدارة", slug: "roundness-testing-instruments", image: img("Equipment .jpg") },
          { name_en: "Coordinate Measuring Machine", name_ar: "قياس إحداثي (CMM)", slug: "coordinate-measuring-machine", image: img("Equipment .jpg") },
          { name_en: "Vickers Hardness Tester", name_ar: "اختبار صلادة فيكرز", slug: "vickers-hardness-tester", image: img("Equipment .jpg") },
          { name_en: "Rockwell Hardness Tester", name_ar: "اختبار صلادة روكويل", slug: "rockwell-hardness-tester", image: img("Equipment .jpg") },
          { name_en: "Self-made Bearing Life Tester", name_ar: "اختبار عمر المحمل", slug: "bearing-life-tester", image: img("Equipment .jpg") },
          { name_en: "Monitoring Machine", name_ar: "مراقبة", slug: "monitoring-machine", image: img("Equipment .jpg") },
        ],
      },
    ],
  },
];

export const productCategories = [
  {
    name_en: "Deep Groove Ball Bearings",
    name_ar: "رلمان بلي ذو أخدود عميق",
    slug: "deep-groove-ball-bearings",
    image: "/fwegypt/Deep Groove Ball Bearings .png",
  },
  {
    name_en: "Axial Deep Groove Ball Bearings",
    name_ar: "رلمان بلي محوري ذو أخدود عميق",
    slug: "axial-deep-groove-ball-bearings",
    image: "/fwegypt/Axial Deep Groove Ball Bearings.gif",
  },
  {
    name_en: "Angular Contact Ball Bearings",
    name_ar: "رلمان بلي ذو تلامس زاوي",
    slug: "angular-contact-ball-bearings",
    image: "/fwegypt/Angular Contact Ball Bearings .png",
  },
  {
    name_en: "Spindle Bearings",
    name_ar: "رلمان بلي مغزلي",
    slug: "spindle-bearings",
    image: "/fwegypt/Spindle Bearings.jpg",
  },
  {
    name_en: "Self-Aligning Ball Bearings",
    name_ar: "رلمان بلي ذاتي المحاذاة",
    slug: "self-aligning-ball-bearings",
    image: "/fwegypt/Self-Aligning Ball Bearings.png",
  },
  {
    name_en: "Four-point contact ball bearings",
    name_ar: "رلمان بلي ذو تلامس رباعي النقاط",
    slug: "four-point-contact-ball-bearings",
    image: "/fwegypt/Four-point contact ball bearings.avif",
  },
  {
    name_en: "Spherical roller bearings",
    name_ar: "رلمان بلي كروي",
    slug: "spherical-roller-bearings",
    image: "/fwegypt/Spherical roller bearings.jpg",
  },
  {
    name_en: "Axial Spherical Roller Bearings",
    name_ar: "رلمان بلي كروي محوري",
    slug: "axial-spherical-roller-bearings",
    image: "/fwegypt/Axial Spherical Roller Bearings.jpg",
  },
  {
    name_en: "Cylindrical roller bearings",
    name_ar: "رلمان بلي أسطواني",
    slug: "cylindrical-roller-bearings",
    image: "/fwegypt/Cylindrical roller bearings.png",
  },
  {
    name_en: "Full-complement cylindrical roller bearings",
    name_ar: "رلمان بلي أسطواني كامل",
    slug: "full-complement-cylindrical-roller-bearings",
    image: "/fwegypt/Full-complement cylindrical roller bearings.avif",
  },
  {
    name_en: "Axial cylindrical roller bearings",
    name_ar: "رلمان بلي أسطواني محوري",
    slug: "axial-cylindrical-roller-bearings",
    image: "/fwegypt/Axial cylindrical roller bearings.png",
  },
  {
    name_en: "Tapered roller bearings",
    name_ar: "رلمان بلي مخروطي",
    slug: "tapered-roller-bearings",
    image: "/fwegypt/Tapered roller bearing.jpg",
  },
  {
    name_en: "Matched tapered roller bearings",
    name_ar: "رلمان بلي مخروطي مطابق",
    slug: "matched-tapered-roller-bearings",
    image: "/fwegypt/Matched tapered roller bearings.avif",
  },
  {
    name_en: "Tapered roller bearings in inch sizes",
    name_ar: "رلمان بلي مخروطي (بوصة)",
    slug: "tapered-roller-bearings-inch",
    image: "/fwegypt/Tapered roller bearings in inch.png",
  },
  {
    name_en: "Needle bearings",
    name_ar: "رلمان بلي إبري",
    slug: "needle-bearings",
    image: "/fwegypt/Needle bearings.jpg",
  },
  {
    name_en: "Crossed roller bearings",
    name_ar: "رلمان بلي أسطواني متقاطع",
    slug: "crossed-roller-bearings",
    image: "/fwegypt/Crossed roller bearings.jpg",
  },
  {
    name_en: "Barrel-shaped bearings",
    name_ar: "رلمان بلي برميلي",
    slug: "barrel-shaped-bearings",
    image: null,
  },
  {
    name_en: "Clamping sleeves",
    name_ar: "جلب تثبيت",
    slug: "clamping-sleeves",
    image: null,
  },
];

export function getCategoriesForBrand(brandSlug: string) {
  return brands.find((b) => b.slug === brandSlug)?.categories ?? [];
}

function findCategoryInTree(categories: ProductCategory[], categorySlug: string): ProductCategory | null {
  for (const cat of categories) {
    if (cat.slug === categorySlug) return cat;
    if (cat.children?.length) {
      const found = findCategoryInTree(cat.children, categorySlug);
      if (found) return found;
    }
  }
  return null;
}

export function findCategoryInBrand(brandSlug: string, categorySlug: string): ProductCategory | null {
  return findCategoryInTree(getCategoriesForBrand(brandSlug), categorySlug);
}

export function flattenCategories(categories: ProductCategory[]): ProductCategory[] {
  const out: ProductCategory[] = [];
  const walk = (items: ProductCategory[]) => {
    for (const item of items) {
      out.push(item);
      if (item.children?.length) walk(item.children);
    }
  };
  walk(categories);
  return out;
}

export const rollingElements = [
  { name_en: "Balls", name_ar: "بلي", slug: "balls", image: null },
  { name_en: "Cylindrical rollers", name_ar: "بكر أسطواني", slug: "cylindrical-rollers", image: null },
  { name_en: "Needle rollers", name_ar: "بكر إبري", slug: "needle-rollers", image: null },
  { name_en: "Barrel rollers", name_ar: "بكر برميلي", slug: "barrel-rollers", image: null },
];

export const otherProducts = [
  {
    name_en: "Rod ends",
    name_ar: "نهايات قضبان",
    slug: "rod-ends",
    image: "/fwegypt/Rod Ends.avif",
  },
  {
    name_en: "Slewing rings",
    name_ar: "حلقات دوران",
    slug: "slewing-rings",
    image: "/fwegypt/Slewing rings.avif",
  },
  {
    name_en: "Track rollers, yoke-type and stud-type track rollers",
    name_ar: "بكر تتبع",
    slug: "track-rollers",
    image: "/fwegypt/Track rollers, yoke-type and stud-type track rollers.avif",
  },
  {
    name_en: "Spherical plain bearings",
    name_ar: "محامل كروية بسيطة",
    slug: "spherical-plain-bearings",
    image: "/fwegypt/Spherical plain bearings.jpg",
  },
  {
    name_en: "Plain bearings",
    name_ar: "محامل بسيطة",
    slug: "plain-bearings",
    image: null,
  },
];

export const accessories = [
  {
    name_en: "Sleeves",
    name_ar: "جلب",
    slug: "sleeves",
    image: "/fwegypt/Adapter sleeves.avif",
  },
  {
    name_en: "Withdrawal sleeves",
    name_ar: "جلب سحب",
    slug: "withdrawal-sleeves",
    image: "/fwegypt/Withdrawal sleeves.avif",
  },
  {
    name_en: "Clamping sleeves",
    name_ar: "جلب تثبيت",
    slug: "clamping-sleeves-acc",
    image: null,
  },
];

export const segments = [
  { name_en: "Industry", name_ar: "الصناعة", slug: "industry" },
  { name_en: "Railway", name_ar: "السكك الحديدية", slug: "railway" },
  { name_en: "Automotive", name_ar: "السيارات", slug: "automotive" },
  { name_en: "Retail", name_ar: "التجزئة", slug: "retail" },
  { name_en: "Trading Sector", name_ar: "قطاع التجارة", slug: "trading" },
];

export const companyInfo = {
  address: "31B شارع شامبليون، معروف، قصر النيل، القاهرة، مصر",
  showroomAddress: "7 شارع محمد حلمي إبراهيم، معروف، قصر النيل، القاهرة، مصر",
  phones: ["+20227731690", "+201068847541"],
  whatsapp: "+201068847540",
};

export const catalogs = [
  { name: "NTN Catalog", file: null },
  { name: "SNR Catalog", file: null },
  { name: "Bower Catalog", file: null },
  { name: "BCA Catalog", file: null },
  { name: "KSM Catalog", file: null },
  { name: "QUAVAL Catalog", file: null },
  { name: "DKF Catalog", file: null },
  { name: "KINEX Catalog", file: null },
  { name: "TIMKEN Catalog", file: null },
  { name: "STC-STEYR Catalog", file: null },
  { name: "JIB Catalog", file: null },
];

export const certificates = [
  "KSM",
  "NTN",
  "QUAVAL",
  "DKF",
  "STC-STEYR",
];
