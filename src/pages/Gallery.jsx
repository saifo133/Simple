import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useLang, useSeo } from "../lib/i18n";
import { gallery, galleryCats } from "../data/gallery";
import { Photo, CtaBand, Lightbox } from "../components/ui";

export default function Gallery() {
  const { tr, pick } = useLang();
  const intro = tr(
    "أفكار وأجواء للأعراس والخطوبة والفنادق والمزارع.",
    "Ideas for weddings, engagements, hotels and farms.",
  );
  useSeo(tr("معرض الأعمال", "Gallery"), intro);
  const [params, setParams] = useSearchParams();
  const cat = params.get("category") ?? "all";
  const list = gallery.filter((g) => cat === "all" || g.cat === cat);
  const [at, setAt] = useState(null);
  const label = (g) => pick(galleryCats.find(([k]) => k === g.cat)[1]);
  return (
    <>
      <div className="wrap page-head">
        <h1>{tr("معرض الأعمال", "Gallery")}</h1>
        <p>{intro}</p>
      </div>
      <div className="wrap toolbar">
        <div className="filters" role="group">
          {[["all", { ar: "الكل", en: "All" }], ...galleryCats].map(
            ([k, n]) => (
              <button
                key={k}
                className={cat === k ? "on" : ""}
                aria-pressed={cat === k}
                onClick={() =>
                  setParams(k === "all" ? {} : { category: k }, {
                    preventScrollReset: true,
                  })
                }
              >
                {pick(n)}
              </button>
            ),
          )}
        </div>
      </div>
      <div className="wrap masonry section-end">
        {list.map((g, i) => (
          <button
            key={g.key}
            className="tile"
            onClick={() => setAt(i)}
            aria-label={`${tr("تكبير الصورة", "Enlarge image")}: ${label(g)}`}
          >
            <Photo k={g.key} alt={label(g)} />
            <span className="cap">{label(g)}</span>
          </button>
        ))}
      </div>
      <Lightbox
        items={list.map((g) => ({ key: g.key, alt: label(g) }))}
        at={at}
        setAt={setAt}
      />
      <CtaBand />
    </>
  );
}
