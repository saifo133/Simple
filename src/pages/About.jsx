import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang, useSeo } from "../lib/i18n";
import { Photo, Lightbox, CtaBand } from "../components/ui";

export default function About() {
  const { tr } = useLang();
  const [at, setAt] = useState(null);
  const intro = tr(
    "SIMPLE محل ورد وهدايا واستوديو لتنسيق المناسبات: إكسسوارات، كوش، هدايا وزينة.",
    "SIMPLE is a flower and gift shop and event styling studio: accessories, koosh, gifts and décor.",
  );
  useSeo(tr("من نحن", "About us"), intro);
  const blocks = [
    [
      "whiteBouquet",
      tr("فلسفتنا", "Our philosophy"),
      tr(
        "نؤمن أن الجمال لا يحتاج إلى ازدحام. فكرة واضحة وألوان متناسقة وورد في مكانه الصحيح تكفي لتصنع لحظة تبقى.",
        "Beauty does not need crowding. A clear idea, harmonious colour and flowers in the right place are enough to make a moment last.",
      ),
    ],
    [
      "tableCandles",
      tr("التزامنا بالجودة والإبداع", "Quality and creativity"),
      tr(
        "نتعامل مع كل مناسبة على أنها خاصة: نستمع ونقترح ونتفق على التفاصيل قبل التنفيذ.",
        "Every occasion is treated as its own: we listen, propose and agree the details before we build.",
      ),
    ],
    [
      "aisleLights",
      tr("لماذا تثق بنا", "Why trust us"),
      tr(
        "وضوح في الاتفاق على التصميم والموعد والسعر، وتواصل مباشر معك من أول رسالة حتى يوم المناسبة.",
        "Design, timing and price agreed clearly, with direct contact from the first message to the day itself.",
      ),
    ],
  ];
  return (
    <>
      <div className="wrap page-head">
        <h1>{tr("من نحن", "About SIMPLE")}</h1>
        <p>{intro}</p>
      </div>
      <div className="wrap section-end">
        {blocks.map(([k, h, d], n) => (
          <section className="split alt" key={k}>
            <Photo k={k} alt={h} onZoom={() => setAt(n)} />
            <div>
              <h2>{h}</h2>
              <p>{d}</p>
            </div>
          </section>
        ))}
        <Lightbox
          items={blocks.map(([key, alt]) => ({ key, alt }))}
          at={at}
          setAt={setAt}
        />
        <p className="center">
          <Link className="btn" to="/contact">
            {tr("تواصل معنا", "Contact us")}
          </Link>
        </p>
      </div>
      <CtaBand />
    </>
  );
}
