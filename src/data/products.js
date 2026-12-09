const t = (ar, en) => ({ ar, en });
export const categories = [
  {
    slug: "natural-flowers",
    name: t("باقات الورد الطبيعي", "Natural Flower Bouquets"),
  },
  {
    slug: "artificial-flowers",
    name: t("باقات الورد الصناعي", "Artificial Flower Bouquets"),
  },
  { slug: "candy-bouquets", name: t("باقات الحلوى", "Candy Bouquets") },
  {
    slug: "special-packages",
    name: t("بكجات المناسبات", "Special Occasion Packages"),
  },
];
const flowerVar = t(
  ["حجم صغير", "حجم وسط", "حجم كبير"],
  ["Small", "Medium", "Large"],
);
const flowerOpt = t(
  ["اختيار ألوان التغليف", "بطاقة إهداء", "إضافة شوكولاتة"],
  ["Wrapping colour", "Message card", "Add chocolates"],
);
const p = (
  slug,
  category,
  images,
  name,
  short,
  long,
  variations = flowerVar,
  options = flowerOpt,
  featured = false,
) => ({
  slug,
  category,
  images,
  name: t(...name),
  short: t(...short),
  long: t(...long),
  variations,
  options,
  featured,
  price: null,
});
export const products = [
  p(
    "blush-roses",
    "natural-flowers",
    ["pinkWrap", "pinkRoses", "lacePink"],
    ["باقة الورد الزهري", "Blush Rose Bouquet"],
    ["ورد بدرجات الزهري بتغليف ناعم.", "Pink-toned roses, softly wrapped."],
    [
      "باقة رقيقة بدرجات الزهري، مناسبة للتهنئة والمفاجآت الجميلة.",
      "A tender pink bouquet for congratulations and lovely surprises.",
    ],
    flowerVar,
    flowerOpt,
    true,
  ),
  p(
    "ivory-bridal",
    "natural-flowers",
    ["whiteRose", "whiteBouquet", "whiteBeige"],
    ["مسكة العروس العاجية", "Ivory Bridal Bouquet"],
    ["أبيض وبيج بهدوء كلاسيكي.", "White and beige, quietly classic."],
    [
      "مسكة عروس بألوان عاجية تنسجم مع مختلف تصاميم الفساتين.",
      "A bridal bouquet in ivory tones that suits any gown.",
    ],
    flowerVar,
    t(
      ["شريط ساتان", "بوتونيير للعريس"],
      ["Satin ribbon", "Groom’s boutonnière"],
    ),
  ),
  p(
    "red-romance",
    "natural-flowers",
    ["redRoses", "blackNote", "roses"],
    ["باقة الورد الأحمر", "Red Rose Bouquet"],
    ["الكلاسيكية التي لا تخطئ.", "The classic that never misses."],
    [
      "باقة ورد أحمر للذكرى السنوية ولحظات الحب.",
      "Red roses for anniversaries and moments of love.",
    ],
  ),
  p(
    "white-tulips",
    "artificial-flowers",
    ["fake", "hanging"],
    ["باقة التوليب الأبيض", "White Tulip Bouquet"],
    ["توليب صناعي يبقى ذكرى.", "Artificial tulips that stay as a keepsake."],
    [
      "باقة توليب صناعي لا تذبل، تناسب مسكة العروس أو الديكور أو التذكار.",
      "An artificial tulip bouquet that never wilts, for a bridal bouquet, décor or keepsake.",
    ],
    flowerVar,
    flowerOpt,
    true,
  ),
  p(
    "vase-arrangement",
    "natural-flowers",
    ["basket", "centerpiece"],
    ["تنسيق ورد في مزهرية", "Vase Arrangement"],
    ["ورد طبيعي مرتب في مزهرية.", "Fresh flowers arranged in a vase."],
    [
      "تنسيق ورد طبيعي في مزهرية بالألوان التي تختارها.",
      "A fresh flower arrangement in a vase, in colours you choose.",
    ],
  ),
  p(
    "sweet-celebration",
    "candy-bouquets",
    ["candyBasket", "candyBasket2", "candyBox", "candyMix"],
    ["باقة الشوكولاتة", "Chocolate Bouquet"],
    [
      "أصناف شوكولاتة بترتيب احتفالي.",
      "Chocolate bars in a festive arrangement.",
    ],
    [
      "باقة من أصناف الشوكولاتة المفضلة لديك.",
      "A bouquet built from your favourite chocolates.",
    ],
    flowerVar,
    t(
      ["اختيار الأصناف", "بالونات", "بطاقة باسم"],
      ["Choose the brands", "Balloons", "Name card"],
    ),
    true,
  ),
  p(
    "candy-colors",
    "candy-bouquets",
    ["lollipop", "candyPastel", "candyAssorted"],
    ["باقة السكاكر الملونة", "Colour Candy Bouquet"],
    ["مرح وألوان للصغار والكبار.", "Colour and fun for all ages."],
    [
      "سكاكر ومصاصات منسقة بشكل باقة.",
      "Candies and lollipops composed as a bouquet.",
    ],
  ),
  p(
    "engagement-package",
    "special-packages",
    ["tableFlowers", "tray", "whiteBouquet"],
    ["بكج الخطوبة", "Engagement Package"],
    ["صواني وورد وتفاصيل متناسقة.", "Trays, flowers and matching details."],
    [
      "بكج قابل للتعديل يجمع ما تحتاجه ليوم الخطوبة.",
      "An adjustable package gathering what your engagement day needs.",
    ],
    t(["أساسي", "موسّع"], ["Essential", "Extended"]),
    t(
      ["صواني مزينة", "باقة للعروس", "توزيعات"],
      ["Decorated trays", "Bride’s bouquet", "Favours"],
    ),
    true,
  ),
  p(
    "graduation-package",
    "special-packages",
    ["gradBouquet", "gradFigure", "gradFigure2", "gradBalloon"],
    ["بكج التخرج", "Graduation Package"],
    ["ورد وحلوى لفرحة النجاح.", "Flowers and sweets for the achievement."],
    ["هدية متكاملة للخريجين.", "A complete gift for graduates."],
    t(["أساسي", "موسّع"], ["Essential", "Extended"]),
    t(
      ["وشاح باسم", "بالونات", "شوكولاتة"],
      ["Named sash", "Balloons", "Chocolates"],
    ),
  ),
  p(
    "spray-roses",
    "natural-flowers",
    ["pinkSpray", "basketRoses", "pinkBow"],
    ["باقة الورد الجوري", "Spray Rose Bouquet"],
    ["ورد جوري بألوان زاهية.", "Spray roses in vivid colours."],
    [
      "باقة أو سلة من الورد الجوري بالألوان والتغليف الذي تختاره.",
      "A bouquet or basket of spray roses in the colours and wrapping you choose.",
    ],
  ),
  p(
    "gift-bouquet",
    "natural-flowers",
    ["phoneBouquet", "heartBox", "goblet"],
    ["باقة ورد مع هدية", "Bouquet with a Gift"],
    ["ورد وهدية في تنسيق واحد.", "Flowers and a gift in one arrangement."],
    [
      "نضيف إلى الباقة هديتك: جهاز أو عطر أو علبة تختارها.",
      "We add your gift to the bouquet: a device, perfume or a box of your choice.",
    ],
  ),
  p(
    "bridal-artificial",
    "artificial-flowers",
    ["whiteArtificial", "fake"],
    ["مسكة العروس الصناعية", "Artificial Bridal Bouquet"],
    ["ورد أبيض يبقى ذكرى.", "White blooms that last as a keepsake."],
    [
      "مسكة عروس من الورد الصناعي مع لؤلؤ وتغليف شفاف.",
      "An artificial bridal bouquet with pearls and clear wrapping.",
    ],
  ),
  p(
    "baby-basket",
    "special-packages",
    ["babyBasket"],
    ["سلة المولود", "Newborn Basket"],
    [
      "ورد وتفاصيل لاستقبال المولود.",
      "Flowers and details to welcome a newborn.",
    ],
    [
      "سلة مزينة بالورد الصناعي بألوان المولود.",
      "A basket dressed with artificial flowers in the baby’s colours.",
    ],
    t(["أساسي", "موسّع"], ["Essential", "Extended"]),
    t(
      ["لون ولد أو بنت", "بطاقة تهنئة", "إضافة هدية"],
      ["Boy or girl colours", "Greeting card", "Add a gift"],
    ),
  ),
  p(
    "wrapped-bouquets",
    "natural-flowers",
    ["kraftRoses", "pinkWrap2", "tulleMums", "orangeRoses", "pearlRuffle"],
    ["باقات ورد بتغليف مميز", "Wrapped Bouquets"],
    [
      "باقات بتغليف ورقي أو تول أو لؤلؤ.",
      "Bouquets in paper, tulle or pearl wrapping.",
    ],
    [
      "باقة ورد طبيعي بالألوان والتغليف الذي تختاره، مع بطاقة إن أحببت.",
      "A fresh bouquet in the colours and wrapping you choose, with a card if you like.",
    ],
  ),
  p(
    "vase-box-arrangements",
    "natural-flowers",
    [
      "gerberaBox",
      "peachVase",
      "lilies",
      "redBasket",
      "hatboxRoses",
      "pinkHolder",
    ],
    ["تنسيقات في علبة أو مزهرية", "Box & Vase Arrangements"],
    [
      "تنسيقات جاهزة للإهداء والديكور.",
      "Ready arrangements for gifting and décor.",
    ],
    [
      "تنسيق ورد طبيعي في علبة أو مزهرية أو حامل بالأحجام التي تحتاجها.",
      "A fresh arrangement in a box, vase or holder, in the size you need.",
    ],
  ),
  p(
    "flower-chest",
    "special-packages",
    ["woodChest", "heartBouquet"],
    ["صندوق هدية مع ورد", "Gift Chest with Flowers"],
    [
      "صندوق مزين بالورد لمناسبات خاصة.",
      "A chest dressed with flowers for special occasions.",
    ],
    [
      "صندوق خشبي أو علبة قلب مزينة بالورد، مع إمكانية إضافة عبارة.",
      "A wooden chest or heart box dressed with flowers; a message can be added.",
    ],
  ),
  p(
    "artificial-arrangements",
    "artificial-flowers",
    ["legPot", "blueVase", "pearlGerbera"],
    ["تنسيقات ورد صناعي", "Artificial Arrangements"],
    ["ورد صناعي بأناقة تبقى.", "Artificial blooms with lasting elegance."],
    [
      "تنسيقات ومسكات من الورد الصناعي بألوان تناسب مكانك أو مناسبتك.",
      "Artificial arrangements and bouquets in colours that suit your space or occasion.",
    ],
  ),
];
