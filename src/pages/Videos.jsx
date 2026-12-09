import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useLang, useSeo } from "../lib/i18n";
import { CtaBand } from "../components/ui";
import { asset } from "../lib/asset";

const count = 20;
const file = (n, ext) => asset(`videos/work-${n}.${ext}`);
const items = Array.from({ length: count }, (_, i) => i + 1);

export default function Videos() {
  const { tr, lang } = useLang();
  const intro = tr(
    "لقطات من تنسيقاتنا في الأعراس والخطوبة والفنادق والمزارع.",
    "Clips from our weddings, engagements, hotels and farm setups.",
  );
  useSeo(tr("فيديوهات", "Videos"), intro);
  const [at, setAt] = useState(null);
  const dlg = useRef(null);
  useEffect(() => {
    const d = dlg.current;
    if (at !== null && !d.open) d.showModal();
    if (at === null && d.open) d.close();
  }, [at]);
  const step = (n) => setAt((i) => (i + n + count) % count);
  const onKey = (e) => {
    const next = lang === "ar" ? "ArrowLeft" : "ArrowRight",
      prev = lang === "ar" ? "ArrowRight" : "ArrowLeft";
    if (e.key === next) step(1);
    if (e.key === prev) step(-1);
  };
  return (
    <>
      <div className="wrap page-head">
        <h1>{tr("فيديوهات", "Videos")}</h1>
        <p>{intro}</p>
      </div>
      <div className="wrap vgrid section-end">
        {items.map((n, i) => (
          <button
            key={n}
            className="vtile"
            onClick={() => setAt(i)}
            aria-label={`${tr("تشغيل الفيديو", "Play video")} ${n}`}
          >
            <img src={file(n, "jpg")} alt="" loading="lazy" />
            <span className="play">
              <Play fill="currentColor" />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dlg}
        className="lightbox"
        onClose={() => setAt(null)}
        onKeyDown={onKey}
        onClick={(e) => e.target === dlg.current && setAt(null)}
      >
        {at !== null && (
          <figure>
            <video
              key={at}
              src={file(at + 1, "mp4")}
              poster={file(at + 1, "jpg")}
              controls
              autoPlay
              playsInline
              onEnded={() => step(1)}
            />
            <figcaption>
              <bdi>
                {at + 1} / {count}
              </bdi>
            </figcaption>
            <button
              className="lb close"
              onClick={() => setAt(null)}
              aria-label={tr("إغلاق", "Close")}
            >
              <X />
            </button>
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
          </figure>
        )}
      </dialog>
      <CtaBand />
    </>
  );
}
