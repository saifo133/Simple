import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { asset } from "../lib/asset";

const count = 4;
const file = (n, ext) => asset(`videos/hero-${n}.${ext}`);

export default function HeroVideo({ children }) {
  const { tr } = useLang();
  const [at, setAt] = useState(0);
  const video = useRef(null);
  const n = at + 1;
  useEffect(() => {
    const v = video.current;
    v.muted = true; // required for autoplay on phones
    v.play().catch(() => {}); // blocked (e.g. low power mode): the poster stays
  }, [at]);
  const go = (i) => {
    if (i === at) {
      video.current.currentTime = 0;
      video.current.play().catch(() => {});
    } else setAt(i);
  };
  return (
    <section className="hero">
      <div className="hero-media" aria-hidden="true">
        <img className="hero-blur" src={file(n, "jpg")} alt="" />
        <video
          key={at}
          ref={video}
          src={file(n, "mp4")}
          poster={file(n, "jpg")}
          muted
          autoPlay
          playsInline
          preload="auto"
          onEnded={() => setAt((at + 1) % count)}
        />
      </div>
      <div className="wrap hero-text">{children}</div>
      <div
        className="dots"
        role="group"
        aria-label={tr("فيديوهات الواجهة", "Hero videos")}
      >
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            className={i === at ? "on" : ""}
            aria-current={i === at}
            aria-label={`${tr("فيديو", "Video")} ${i + 1}`}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
