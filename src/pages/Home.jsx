import { Link } from "react-router-dom";
import { useLang, useSeo } from "../lib/i18n";
import { services } from "../data/services";
import { products } from "../data/products";
import HeroVideo from "../components/HeroVideo";
import {
  Photo,
  Heading,
  ServiceCard,
  ProductCard,
  CtaBand,
} from "../components/ui";
import { asset } from "../lib/asset";

const why = [
  [
    ["تصاميم مبتكرة", "Creative designs"],
    ["فكرة تُبنى على ذوقك ومكانك.", "An idea built on your taste and venue."],
  ],
  [
    ["اهتمام بالتفاصيل", "Attention to detail"],
    [
      "من لون الشريط إلى توزيع الإضاءة.",
      "From ribbon colour to light placement.",
    ],
  ],
  [
    ["خامات منتقاة", "Quality materials"],
    ["نختار الورد والقطع بعناية.", "Flowers and pieces chosen with care."],
  ],
  [
    ["خدمة شخصية", "Personalised service"],
    ["نسمعك أولاً ثم نقترح.", "We listen first, then suggest."],
  ],
  [
    ["تنفيذ احترافي", "Professional execution"],
    [
      "ترتيب منظم يحترم موعدك.",
      "Organised set-up that respects your schedule.",
    ],
  ],
];
const mosaic = [
  "aisleFlowers",
  "hallColor",
  "whiteBouquet",
  "carVintage",
  "outdoorTables",
];

export default function Home() {
  const { tr, pick } = useLang();
  useSeo(
    tr("زهور وتنسيق مناسبات في الأردن", "Flowers & Event Styling in Jordan"),
    tr(
      "تنسيق أعراس وكوش وباقات ورد وزينة سيارات وتأجير في الأردن.",
      "Wedding styling, koosh, bouquets, car decoration and rentals in Jordan.",
    ),
  );
  return (
    <>
      <HeroVideo>
        <h1>
          {tr(
            "تفاصيل بسيطة، ومناسبة لا تُنسى",
            "Simple touches. Unforgettable occasions.",
          )}
        </h1>
        <p>
          {tr(
            "SIMPLE لتنسيق الأعراس والمناسبات والورد والهدايا وتأجير مستلزمات الحفلات في الأردن.",
            "SIMPLE styles weddings and celebrations, creates flowers and gifts, and rents event pieces across Jordan.",
          )}
        </p>
        <div className="actions">
          <Link className="btn" to="/services">
            {tr("استكشف خدماتنا", "Explore our services")}
          </Link>
          <Link className="btn light" to="/contact">
            {tr("تواصل معنا", "Contact us")}
          </Link>
        </div>
      </HeroVideo>
      <section className="wrap section">
        <Heading
          title={tr("خدماتنا", "Our services")}
          text={tr(
            "ستة أقسام تغطي مناسبتك من الورد إلى الكراسي.",
            "Six services covering your occasion, from flowers to chairs.",
          )}
          to="/services"
          link={tr("كل الخدمات", "All services")}
        />
        <div className="grid three">
          {services.map((s) => (
            <ServiceCard key={s.slug} s={s} />
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="wrap section">
          <Heading
            title={tr("منتجات مختارة", "Featured products")}
            to="/products"
            link={tr("كل المنتجات", "All products")}
          />
          <div className="grid four">
            {products
              .filter((p) => p.featured)
              .map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <div className="logo-panel">
          <img
            src={asset("brand/logo-full.png")}
            alt="SIMPLE Flowers & Giftshop"
          />
        </div>
        <div>
          <h2>{tr("لماذا SIMPLE؟", "Why choose SIMPLE")}</h2>
          <ul className="why">
            {why.map(([h, d]) => (
              <li key={h[1]}>
                <h3>{tr(...h)}</h3>
                <p>{tr(...d)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap section">
        <Heading
          title={tr("من المعرض", "From the gallery")}
          text={tr(
            "أمثلة على الأجواء والتنسيقات.",
            "A taste of settings and arrangements.",
          )}
          to="/gallery"
          link={tr("شاهد المعرض", "View gallery")}
        />
        <div className="mosaic">
          {mosaic.map((k) => (
            <Link
              key={k}
              to="/gallery"
              aria-label={pick({ ar: "افتح المعرض", en: "Open gallery" })}
            >
              <Photo k={k} />
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
