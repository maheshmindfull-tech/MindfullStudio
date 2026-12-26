import { useEffect, useRef } from "react";
import AppLink from "../components/AppLink";
import { CASE_STUDY_LIST } from "../data/caseStudiesShowcase";
import "./CaseShowcase.css";

export default function CaseStudiesPage() {
  const reel = useRef(null);

  useEffect(() => {
    const section = reel.current;
    if (!section) return undefined;
    const cards = Array.from(section.querySelectorAll(".cs-card"));
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const travel = Math.max(1, rect.height - vh);
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      const focus = progress * Math.max(0, cards.length - 1);
      const mobile = window.innerWidth < 760;
      const step = mobile
        ? Math.min(196, window.innerWidth * 0.5)
        : Math.min(390, window.innerWidth * 0.26);

      cards.forEach((card, index) => {
        const delta = index - focus;
        const abs = Math.abs(delta);
        const x = -delta * step;
        const rotate = Math.max(-1.15, Math.min(1.15, delta)) * (mobile ? 24 : 32);
        const scale = 1 - Math.min(abs, 1.5) * (mobile ? 0.1 : 0.15);
        const z = -abs * (mobile ? 80 : 150);
        const opacity =
          abs > 2.4 ? 0 : Math.max(0, 1 - Math.max(0, abs - 1.05) / 1.25);

        card.style.setProperty("--x", `${x.toFixed(2)}px`);
        card.style.setProperty("--ry", `${rotate.toFixed(2)}deg`);
        card.style.setProperty("--s", scale.toFixed(3));
        card.style.setProperty("--z", `${z.toFixed(2)}px`);
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round((4 - abs) * 10));
        card.style.pointerEvents = opacity < 0.4 ? "none" : "auto";
        card.tabIndex = opacity < 0.4 ? -1 : 0;
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="cs-list">
      <div className="top">
        <small>Mindfull · Selected work</small>
        <h1>Case Studies</h1>
        <p>Three brands, three different stories.</p>
      </div>

      <section
        className="cs-reel"
        ref={reel}
        style={{ "--count": CASE_STUDY_LIST.length }}
        aria-label="Case studies"
      >
        <div className="cs-stage">
          {CASE_STUDY_LIST.map((item) => (
            <AppLink
              key={item.slug}
              className="cs-card"
              href={`/case-studies/${item.slug}`}
            >
              <figure>
                <img src={item.card} alt={item.title} />
              </figure>
              <span>{item.title}</span>
            </AppLink>
          ))}
        </div>
      </section>
    </div>
  );
}
