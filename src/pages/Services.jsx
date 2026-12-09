import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { useLang, useSeo } from "../lib/i18n";
import { services } from "../data/services";
import {
  Photo,
  Lightbox,
  ServiceCard,
  CtaBand,
  WhatsAppButton,
} from "../components/ui";
import NotFound from "./NotFound";

export function Services() {
  const { tr } = useLang();
  const intro = tr(
    "من تنسيق القاعة إلى باقة الهدية، اختر ما تحتاجه واطّلع على تفاصيله.",
    "From venue styling to a gift bouquet, choose what you need and see the details.",
  );
  useSeo(tr("خدماتنا", "Services"), intro);
  return (
    <>
      <div className="wrap page-head">
        <h1>{tr("خدماتنا", "Our services")}</h1>
        <p>{intro}</p>
      </div>
      <div className="wrap grid three section-end">
        {services.map((s) => (
          <ServiceCard key={s.slug} s={s} />
        ))}
      </div>
      <CtaBand />
    </>
  );
}

function Detail({ s }) {
  const { tr, pick } = useLang();
  const [at, setAt] = useState(null);
  useSeo(pick(s.name), pick(s.short));
  const i = services.indexOf(s);
  const related = [1, 2, 3].map((n) => services[(i + n) % services.length]);
  const quote = `/contact?service=${s.slug}`;
  return (
    <>
      <section className="banner">
        <Photo k={s.hero} eager alt={pick(s.name)} onZoom={() => setAt(0)} />
        <div className="wrap">
          <h1>{pick(s.name)}</h1>
        </div>
      </section>
      <div className="wrap crumbs">
        <Link to="/services">{tr("خدماتنا", "Services")}</Link> /{" "}
        <span>{pick(s.name)}</span>
      </div>
      <section className="wrap section two">
        <div className="prose">
          {pick(s.long).map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
        <aside className="panel">
          <h2>{tr("خيارات التخصيص", "Customisation options")}</h2>
          <ul className="checks">
            {pick(s.options).map((o) => (
              <li key={o}>
                <Check size={16} aria-hidden />
                {o}
              </li>
            ))}
          </ul>
          <div className="actions">
            <Link className="btn" to={quote}>
              {tr("اطلب عرض سعر", "Request a quote")}
            </Link>
            <WhatsAppButton
              message={`${tr("مرحباً، أود الاستفسار عن", "Hello, I would like to ask about")}: ${pick(s.name)}`}
            />
          </div>
        </aside>
      </section>
      <section className="wrap section">
        <h2>{tr("صور من وحي الخدمة", "Inspiration")}</h2>
        <div className="masonry">
          {s.gallery.map((k, n) => (
            <Photo
              key={k}
              k={k}
              alt={pick(s.name)}
              onZoom={() => setAt(n + 1)}
            />
          ))}
        </div>
      </section>
      <Lightbox
        items={[s.hero, ...s.gallery].map((key) => ({
          key,
          alt: pick(s.name),
        }))}
        at={at}
        setAt={setAt}
      />
      <section className="wrap section">
        <h2>{tr("خدمات ذات صلة", "Related services")}</h2>
        <div className="grid three">
          {related.map((r) => (
            <ServiceCard key={r.slug} s={r} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
export function ServiceDetail() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  return s ? <Detail s={s} /> : <NotFound />;
}
