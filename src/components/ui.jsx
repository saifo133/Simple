import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
} from "lucide-react";
import { img, slots } from "../data/images";
import { useLang } from "../lib/i18n";
import { waLink } from "../data/site";
import { asset } from "../lib/asset";

export function Photo({ k, alt = "", eager, className = "", onZoom }) {
  const [state, set] = useState("loading");
  const ref = useRef(null);
  const src = img(k);
  useEffect(() => {
    const el = ref.current;
    set(el?.complete && el.naturalWidth ? "ok" : "loading");
  }, [src]);
  const zoom =
    onZoom && state !== "error"
      ? {
          className: "zoomable",
          role: "button",
          tabIndex: 0,
          "aria-label": `${alt ? alt + " — " : ""}تكبير الصورة · Enlarge`,
          onClick: onZoom,
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onZoom();
            }
          },
        }
      : {};
  return (
    <span
      {...zoom}
      className={`photo ${state} ${className} ${zoom.className ?? ""}`}
    >
      {state === "error" ? (
        <span className="photo-fallback" role="img" aria-label={alt}>
          <img src={asset("brand/lotus.png")} alt="" />
          <span className="slot">
            <bdi>{slots[k][0]}.jpg</bdi>
            <span>{slots[k][1]}</span>
          </span>
        </span>
      ) : (
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => set("ok")}
          onError={() => set("error")}
        />
      )}
    </span>
  );
}

// Full-screen viewer for a group of photos: arrows, keyboard, swipe and a counter.
// items: [{ key, alt }]; at: index or null; setAt: setter.
export function Lightbox({ items, at, setAt }) {
  const { tr, lang } = useLang();
  const dlg = useRef(null);
  const touch = useRef(null);
  const n = items.length;
  useEffect(() => {
    const d = dlg.current;
    if (at !== null && !d.open) d.showModal();
    if (at === null && d.open) d.close();
  }, [at]);
  const step = (d) => setAt((i) => (i + d + n) % n);
  const onKey = (e) => {
    const next = lang === "ar" ? "ArrowLeft" : "ArrowRight",
      prev = lang === "ar" ? "ArrowRight" : "ArrowLeft";
    if (e.key === next) step(1);
    if (e.key === prev) step(-1);
  };
  const onTouchEnd = (e) => {
    const t = touch.current;
    touch.current = null;
    if (!t) return;
    const dx = e.changedTouches[0].clientX - t;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); // swipe left = next photo (same in both languages)
  };
  const cur = at !== null ? items[at] : null;
  return (
    <dialog
      ref={dlg}
      className="lightbox"
      onClose={() => setAt(null)}
      onKeyDown={onKey}
      onClick={(e) => e.target === dlg.current && setAt(null)}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
    >
      {cur && (
        <figure>
          <Photo k={cur.key} eager alt={cur.alt} />
          <figcaption>
            {cur.alt && <>{cur.alt} · </>}
            <bdi>
              {at + 1} / {n}
            </bdi>
          </figcaption>
          <button
            className="lb close"
            onClick={() => setAt(null)}
            aria-label={tr("إغلاق", "Close")}
          >
            <X />
          </button>
          {n > 1 && (
            <>
              <button
                className="lb prev"
                onClick={() => step(-1)}
                aria-label={tr("السابق", "Previous")}
              >
                <ChevronLeft className="flip" />
              </button>
              <button
                className="lb next"
                onClick={() => step(1)}
                aria-label={tr("التالي", "Next")}
              >
                <ChevronRight className="flip" />
              </button>
            </>
          )}
        </figure>
      )}
    </dialog>
  );
}

export function More({ children }) {
  return (
    <span className="more">
      {children}
      <ArrowRight size={16} className="flip" aria-hidden />
    </span>
  );
}

export function Heading({ title, text, to, link, as: H = "h2" }) {
  return (
    <div className="heading">
      <div>
        <H>{title}</H>
        {text && <p>{text}</p>}
      </div>
      {to && (
        <Link to={to}>
          <More>{link}</More>
        </Link>
      )}
    </div>
  );
}

export const ServiceCard = ({ s }) => {
  const { pick, tr } = useLang();
  return (
    <Link to={`/services/${s.slug}`} className="card">
      <Photo k={s.hero} alt={pick(s.name)} />
      <h3>{pick(s.name)}</h3>
      <p>{pick(s.short)}</p>
      <More>{tr("عرض التفاصيل", "View details")}</More>
    </Link>
  );
};

export const ProductCard = ({ p }) => {
  const { pick, tr } = useLang();
  return (
    <Link to={`/products/${p.category}/${p.slug}`} className="card product">
      <Photo k={p.images[0]} alt={pick(p.name)} />
      <h3>{pick(p.name)}</h3>
      <p>{pick(p.short)}</p>
      <span className="price">
        {p.price ?? tr("السعر عند الطلب", "Price on request")}
      </span>
      <More>{tr("تفاصيل المنتج", "View product details")}</More>
    </Link>
  );
};

// Uses WhatsApp when a number is configured, otherwise the contact page.
export function WhatsAppButton({ message, className = "btn ghost", label }) {
  const { tr } = useLang();
  const text =
    message ??
    tr(
      "مرحباً SIMPLE، أود الاستفسار عن خدماتكم.",
      "Hello SIMPLE, I would like to ask about your services.",
    );
  const href = waLink(text);
  const inner = (
    <>
      <MessageCircle size={18} aria-hidden />
      {label ?? tr("واتساب", "WhatsApp")}
    </>
  );
  return href ? (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <Link className={className} to="/contact">
      {inner}
    </Link>
  );
}

export function CtaBand() {
  const { tr } = useLang();
  return (
    <section className="cta">
      <img src={asset("brand/lotus.png")} alt="" />
      <h2>{tr("خلّينا نحكي عن مناسبتك", "Let’s talk about your occasion")}</h2>
      <p>
        {tr(
          "أخبرنا بالتاريخ والمكان والفكرة التي تحلم بها، ونساعدك على ترتيب التفاصيل.",
          "Share the date, the place and what you have in mind, and we will help shape the details.",
        )}
      </p>
      <div className="actions">
        <Link className="btn" to="/contact">
          {tr("اطلب عرض سعر", "Request a quote")}
        </Link>
        <WhatsAppButton />
      </div>
    </section>
  );
}
