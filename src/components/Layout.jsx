import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  ScrollRestoration,
} from "react-router-dom";
import {
  Menu,
  X,
  MessageCircle,
  Phone,
  MapPin,
  ChevronLeft,
} from "lucide-react";

const Svg = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);
const WaIcon = () => (
  <Svg>
    <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .7c-1-.4-1.9-1.3-2.3-2.3l.7-1-1-2L9 8.5z" />
  </Svg>
);
const IgIcon = () => (
  <Svg>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
  </Svg>
);
const FbIcon = () => (
  <Svg>
    <path d="M14 8h2.5V4.500H14a3.5 3.5 0 0 0-3.5 3.5v2H8v3.5h2.5V21H14v-7.500h2.5L17 10H14V8z" />
  </Svg>
);
import { useLang } from "../lib/i18n";
import { services } from "../data/services";
import { site, waLink } from "../data/site";
import { asset } from "../lib/asset";

const nav = [
  ["/", "الرئيسية", "Home"],
  ["/services", "خدماتنا", "Services"],
  ["/products", "المنتجات", "Products"],
  ["/gallery", "معرض الأعمال", "Gallery"],
  ["/videos", "فيديوهات", "Videos"],
  ["/about", "من نحن", "About Us"],
  ["/contact", "تواصل معنا", "Contact Us"],
];

export function ContactList() {
  const { tr, pick } = useLang();
  const soon = tr("يُضاف قريباً", "To be added");
  const rows = [
    [
      <Phone key="p" size={22} aria-label={tr("الهاتف", "Phone")} />,
      site.phone && tr("اتصل بنا", "Call us"),
      site.phone && `tel:${site.phone.replace(/\s/g, "")}`,
    ],
    [
      <WaIcon key="w" />,
      site.whatsapp &&
        tr("اضغط للتواصل معنا على واتساب", "Tap to chat with us on WhatsApp"),
      waLink(""),
    ],
    [
      <IgIcon key="i" />,
      site.instagram && tr("تابعنا على إنستغرام", "Follow us on Instagram"),
      site.instagram,
    ],
    ...(site.facebook ? [[<FbIcon key="f" />, "Facebook", site.facebook]] : []),
    [
      <MapPin key="m" size={22} aria-label={tr("الموقع", "Location")} />,
      tr(
        "اضغط لعرض موقع المتجر على الخريطة",
        "Tap to view the shop on the map",
      ),
      site.map,
    ],
  ];
  return (
    <dl className="contacts">
      {rows.map(([k, v, href]) => (
        <div key={k.key}>
          <dt>{k}</dt>
          <dd>
            {!v ? (
              <span className="soon">{soon}</span>
            ) : href ? (
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                <bdi>{v}</bdi>
              </a>
            ) : (
              v
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Layout() {
  const { tr, toggle, lang, pick } = useLang();
  const [open, setOpen] = useState(false);
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const back = () => (key === "default" ? navigate("/") : navigate(-1)); // opened directly: go home
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);
  const wa = waLink(tr("مرحباً SIMPLE", "Hello SIMPLE"));
  return (
    <>
      <a className="skip" href="#main">
        {tr("انتقل إلى المحتوى", "Skip to content")}
      </a>
      <header className="header">
        <div className="wrap bar">
          <Link to="/" className="brand" aria-label="SIMPLE">
            <img src={asset("brand/wordmark.png")} alt="SIMPLE" />
          </Link>
          <nav
            id="menu"
            className={open ? "open" : ""}
            aria-label={tr("القائمة الرئيسية", "Main")}
          >
            {nav.map(([to, ar, en]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {tr(ar, en)}
              </NavLink>
            ))}
            <Link className="btn nav-cta" to="/contact">
              {tr("اطلب عرض سعر", "Request a quote")}
            </Link>
          </nav>
          <div className="tools">
            <button
              className="lang"
              onClick={toggle}
              lang={lang === "ar" ? "en" : "ar"}
            >
              {lang === "ar" ? "English" : "العربية"}
            </button>
            <Link className="btn head-cta" to="/contact">
              {tr("اطلب عرض سعر", "Request a quote")}
            </Link>
            <button
              className="burger"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="menu"
              aria-label={tr("القائمة", "Menu")}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {pathname !== "/" && (
        <div className="wrap backbar">
          <button type="button" className="back" onClick={back}>
            <ChevronLeft size={18} className="flip" aria-hidden />
            {tr("رجوع", "Back")}
          </button>
        </div>
      )}
      <main id="main" key={pathname}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="wrap cols">
          <div>
            <Link to="/">
              <img
                className="flogo"
                src={asset("brand/logo-full-light.png")}
                alt="SIMPLE Flowers & Giftshop"
              />
            </Link>
          </div>
          <div>
            <h4>{tr("روابط سريعة", "Quick links")}</h4>
            {nav.map(([to, ar, en]) => (
              <Link key={to} to={to}>
                {tr(ar, en)}
              </Link>
            ))}
          </div>
          <div>
            <h4>{tr("خدماتنا", "Services")}</h4>
            {services.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`}>
                {pick(s.name)}
              </Link>
            ))}
          </div>
          <div>
            <h4>{tr("تواصل", "Contact")}</h4>
            <ContactList />
          </div>
        </div>
        <p className="wrap copy">
          © {new Date().getFullYear()} SIMPLE.{" "}
          {tr("جميع الحقوق محفوظة.", "All rights reserved.")}
        </p>
      </footer>
      {pathname !== "/contact" &&
        (wa ? (
          <a
            className="fab"
            href={wa}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <MessageCircle />
          </a>
        ) : (
          <Link
            className="fab"
            to="/contact"
            aria-label={tr("تواصل معنا", "Contact us")}
          >
            <MessageCircle />
          </Link>
        ))}
      <ScrollRestoration />
    </>
  );
}
