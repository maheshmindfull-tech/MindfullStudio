import { useEffect, useState } from "react";
import AppLink from "../components/AppLink";
import ProjectDeck from "../components/ProjectDeck";
import { ARTWORK, FRAME_RATIOS, IMAGES, WORK_COVERS, WORK_FILTERS } from "../data/work";
import { caseSlug } from "../utils/routing";

function projectFrames([key, title]) {
  const ids = ARTWORK[key] || [key];
  return ids.map((id, index) => ({
    ratio: FRAME_RATIOS[id],
    src: IMAGES[id] || `/images/portfolio/${id}.jpg`,
    title: ids.length > 1 ? `${title} (${index + 1}/${ids.length})` : title,
  }));
}

export default function WorkPage({ workGroups }) {
  const [playing, setPlaying] = useState(() =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  const [filter, setFilter] = useState("all");
  const groups = WORK_COVERS.map(cover => {
    const group = workGroups.find(items => items.some(([key]) => key === cover));
    return group.filter(([, , type]) => filter === "all" || type === filter)
      .sort(([a], [b]) => Number(b === cover) - Number(a === cover));
  }).filter(group => group.length);
  const decks = groups.map(group => group.flatMap(projectFrames));

  function followPointer(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const eyes = event.currentTarget.querySelector(".folio-eyes");
    const box = eyes.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    const distance = Math.max(100, Math.hypot(x, y));
    eyes.style.setProperty("--dx", (x / distance * 8) + "px");
    eyes.style.setProperty("--dy", (y / distance * 10) + "px");
  }

  return (
    <section className="folio" id="work" onPointerMove={followPointer}>
      <div className="folio-inner">
        <div className="folio-title">
          <h1>Selected <span>work.
            <svg viewBox="0 0 390 165" aria-hidden="true">
              <path d="M324 24C246 -6 32 24 13 96S309 168 371 82C421 11 180 -1 69 56"/>
            </svg>
          </span></h1>
          <svg className="folio-eyes" viewBox="0 0 210 145" aria-hidden="true">
            <g transform="rotate(10 105 72)" stroke="#16141e" strokeWidth="4">
              {[69,139].map(x => <g key={x}>
                <ellipse cx={x} cy="74" rx="36" ry="55" fill="white"/>
                <g className="pupil" stroke="none">
                  <ellipse cx={x} cy="76" rx="21" ry="34" fill="#16141e"/>
                  <circle cx={x-6} cy="62" r="6" fill="white"/>
                </g>
              </g>)}
            </g>
            <path d="M167 20l8-14m7 24 17-8m-12 22 17 2" fill="none" stroke="#5033ec" strokeWidth="6" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="folio-tools">
          <div role="group" aria-label="Filter portfolio">
            {WORK_FILTERS.map(([id,label]) => (
              <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="project-wall">
          {groups.map((group, index) => (
            <ProjectDeck key={filter + group[0][0]} frames={decks[index]} playing={playing}
              brand={caseSlug(group[0][1].split(" \u00b7 ")[0])} />
          ))}
        </div>
        <div className="folio-end">
          <h2>Behind the <em>work.</em></h2>
          <AppLink href="/case-studies">Explore case studies &#8599;</AppLink>
        </div>
      </div>
    </section>
  );
}
