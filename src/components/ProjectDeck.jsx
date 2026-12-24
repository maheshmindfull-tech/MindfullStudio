import { useEffect, useRef, useState } from "react";
import { ARTWORK, DECK_INTERVALS, FRAME_RATIOS } from "../data/work";

export default function ProjectDeck({ frames, brand, playing }) {
  const stage = useRef(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const count = frames.length;
  const interval = DECK_INTERVALS[brand] ?? 6000;
  const running = playing && inView && count > 1;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= .25);
    }, { threshold: .25 });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      const next = stage.current?.querySelector('[data-depth="1"] img');
      // Keep the current artwork on screen until its successor is decoded.
      if (next) await next.decode().catch(() => {});
      if (!cancelled) setActive(index => (index + 1) % count);
    }, interval);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [active, running, count, interval]);

  return (
    <article className="project-deck" data-brand={brand}>
      <div ref={stage} className="print-stage" data-running={running}>
        <div className="print-orbit" aria-hidden="true" />
        <div className="print-stack">
          {Array.from({ length: Math.min(count, 4) }, (_, depth) => {
            const offset = depth === 3 ? count - 1 : depth;
            const frame = frames[(active + offset) % count];
            return (
              <div className="folio-print" key={frame.src} data-depth={depth}
                style={{ "--ratio": frame.ratio }} aria-hidden={depth > 0}>
                <img src={frame.src} alt={depth ? "" : frame.title} draggable="false" />
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
