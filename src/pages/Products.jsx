import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Check, Search } from "lucide-react";
import { useLang, useSeo } from "../lib/i18n";
import { products, categories } from "../data/products";
import {
  Photo,
  Lightbox,
  ProductCard,
  CtaBand,
  WhatsAppButton,
} from "../components/ui";
import NotFound from "./NotFound";

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();

export function Products() {
  const { category } = useParams();
  const { tr, pick } = useLang();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const cat = categories.find((c) => c.slug === category);
  const title = cat ? pick(cat.name) : tr("المنتجات", "Products");
  const intro = tr(
    "باقات ورد وحلوى وبكجات يمكن تخصيصها حسب مناسبتك.",
    "Flower and candy bouquets and packages, tailored to your occasion.",
  );
  useSeo(title, intro);
  if (category && !cat) return <NotFound />;
  const list = products.filter(
    (p) =>
      (!cat || p.category === cat.slug) &&
      norm([p.name.ar, p.name.en, p.short.ar, p.short.en].join(" ")).includes(
        norm(q),
      ),
  );
  const search = q ? `?q=${encodeURIComponent(q)}` : "";
  return (
    <>
      <div className="wrap page-head">
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <div className="wrap toolbar">
        <nav className="filters" aria-label={tr("الفئات", "Categories")}>
          <Link className={!cat ? "on" : ""} to={`/products${search}`}>
            {tr("الكل", "All")}
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              className={cat === c ? "on" : ""}
              to={`/products/${c.slug}${search}`}
            >
              {pick(c.name)}
            </Link>
          ))}
        </nav>
        <label className="search">
          <Search size={18} aria-hidden />
          <input
            type="search"
            value={q}
            aria-label={tr("ابحث عن منتج", "Search products")}
            placeholder={tr("ابحث عن منتج", "Search products")}
            onChange={(e) =>
              setParams(e.target.value ? { q: e.target.value } : {}, {
                replace: true,
                preventScrollReset: true,
              })
            }
          />
        </label>
      </div>
      <div className="wrap section-end" aria-live="polite">
        {list.length ? (
          <div className="grid four">
            {list.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>{tr("لا توجد منتجات مطابقة.", "No matching products.")}</p>
            <Link className="btn ghost" to="/products">
              {tr("عرض كل المنتجات", "Show all products")}
            </Link>
          </div>
        )}
      </div>
      <CtaBand />
    </>
  );
}

function Detail({ p }) {
  const { tr, pick } = useLang();
  useSeo(pick(p.name), pick(p.short));
  const [shot, setShot] = useState(0);
  const [at, setAt] = useState(null);
  const [v, setV] = useState(0);
  const [opts, setOpts] = useState([]);
  const cat = categories.find((c) => c.slug === p.category);
  const chosen = opts.map((i) => pick(p.options)[i]).join(tr("، ", ", "));
  const message = `${tr("طلب استفسار", "Order inquiry")}: ${pick(p.name)}\n${tr("الخيار", "Variation")}: ${pick(p.variations)[v]}${chosen ? `\n${tr("إضافات", "Extras")}: ${chosen}` : ""}`;
  const related = [
    ...products.filter((x) => x !== p && x.category === p.category),
    ...products.filter((x) => x.category !== p.category),
  ].slice(0, 4);
  return (
    <>
      <div className="wrap crumbs">
        <Link to="/products">{tr("المنتجات", "Products")}</Link> /{" "}
        <Link to={`/products/${cat.slug}`}>{pick(cat.name)}</Link> /{" "}
        <span>{pick(p.name)}</span>
      </div>
      <section className="wrap two product-view">
        <div>
          <Photo
            k={p.images[shot]}
            eager
            alt={pick(p.name)}
            className="main-shot"
            onZoom={() => setAt(shot)}
          />
          <Lightbox
            items={p.images.map((key) => ({ key, alt: pick(p.name) }))}
            at={at}
            setAt={setAt}
          />
          <div className="thumbs">
            {p.images.map((k, i) => (
              <button
                key={k}
                className={i === shot ? "on" : ""}
                onClick={() => setShot(i)}
                aria-pressed={i === shot}
                aria-label={`${tr("صورة", "Image")} ${i + 1}`}
              >
                <Photo k={k} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <h1>{pick(p.name)}</h1>
          <p className="price big">
            {p.price ?? tr("السعر عند الطلب", "Price on request")}
          </p>
          <p>{pick(p.long)}</p>
          <fieldset>
            <legend>{tr("الخيارات المتاحة", "Variations")}</legend>
            <div className="chips">
              {pick(p.variations).map((x, i) => (
                <label key={x}>
                  <input
                    type="radio"
                    name="var"
                    checked={v === i}
                    onChange={() => setV(i)}
                  />
                  <span>{x}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{tr("التخصيص", "Customisation")}</legend>
            <div className="chips">
              {pick(p.options).map((x, i) => (
                <label key={x}>
                  <input
                    type="checkbox"
                    checked={opts.includes(i)}
                    onChange={() =>
                      setOpts(
                        opts.includes(i)
                          ? opts.filter((n) => n !== i)
                          : [...opts, i],
                      )
                    }
                  />
                  <span>
                    <Check size={14} aria-hidden />
                    {x}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="actions">
            <Link
              className="btn"
              to="/contact?service=product"
              state={{ message }}
            >
              {tr("استفسر عن الطلب", "Order inquiry")}
            </Link>
            <WhatsAppButton message={message} />
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2>{tr("قد يعجبك أيضاً", "You may also like")}</h2>
        <div className="grid four">
          {related.map((r) => (
            <ProductCard key={r.slug} p={r} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
export function ProductDetail() {
  const { category, slug } = useParams();
  const p = products.find((x) => x.slug === slug && x.category === category);
  return p ? <Detail key={slug} p={p} /> : <NotFound />;
}
