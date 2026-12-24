import { useEffect, useRef, useState } from "react";
import AppLink from "../components/AppLink";
import ProjectDeck from "../components/ProjectDeck";
import { ARTWORK, FRAME_RATIOS, IMAGES, WORK, WORK_COVERS, WORK_FILTERS } from "../data/work";
import { caseSlug } from "../utils/routing";

const HERO_FRAME_IDS = [
  1014, 1095, 1096, 1132, 1378, 1379, 870, 1426, 867, 979, 1188,
  1213, 1012, 868, 1130, 1041, 1047, 1053, 1425, 1065, 1071,
];

const TITLE_BY_FRAME = Object.fromEntries(
  WORK.flatMap(([key, title]) => (ARTWORK[key] || [key]).map((id) => [String(id), title]))
);

const HERO_CARDS = HERO_FRAME_IDS.map((id) => ({
  id: String(id),
  title: TITLE_BY_FRAME[String(id)] || "Selected work",
  src: `/images/portfolio/${id}.jpg`,
  ratio: FRAME_RATIOS[id] || 1.5,
}));

const AUTO_SPEED = (2 * Math.PI) / 56000;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function hypot3(v) {
  return Math.hypot(v.x, v.y, v.z);
}

function normalize3(v) {
  const length = hypot3(v);
  return length < 1e-9 ? { x: 0, y: 0, z: 0 } : { x: v.x / length, y: v.y / length, z: v.z / length };
}

function normalizeQ(q) {
  const length = Math.hypot(q.x, q.y, q.z, q.w);
  return length < 1e-9
    ? { x: 0, y: 0, z: 0, w: 1 }
    : { x: q.x / length, y: q.y / length, z: q.z / length, w: q.w / length };
}

function multiplyQ(a, b) {
  return normalizeQ({
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
  });
}

function axisAngle(axis, angle) {
  const n = normalize3(axis);
  const half = angle / 2;
  const s = Math.sin(half);
  return normalizeQ({ x: n.x * s, y: n.y * s, z: n.z * s, w: Math.cos(half) });
}

function rotatePoint(point, q) {
  const n = normalizeQ(q);
  const tx = 2 * (n.y * point.z - n.z * point.y);
  const ty = 2 * (n.z * point.x - n.x * point.z);
  const tz = 2 * (n.x * point.y - n.y * point.x);
  return {
    x: point.x + n.w * tx + (n.y * tz - n.z * ty),
    y: point.y + n.w * ty + (n.z * tx - n.x * tz),
    z: point.z + n.w * tz + (n.x * ty - n.y * tx),
  };
}

function fibonacciSphere(count) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, index) => {
    const y = 1 - (2 * (index + 0.5)) / count;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    return {
      x: Math.cos(index * golden) * radius,
      y,
      z: Math.sin(index * golden) * radius,
    };
  });
}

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
  const [activeCard, setActiveCard] = useState(null);
  const stageRef = useRef(null);
  const motionRef = useRef({
    orientation: axisAngle({ x: 1, y: 0, z: 0 }, -0.07),
    dragging: false,
    dragged: false,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    pointerId: null,
    resumeAt: 0,
  });

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!activeCard) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setActiveCard(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCard]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const nodes = Array.from(stage.querySelectorAll(".work-globe-card"));
    const points = fibonacciSphere(nodes.length);
    const layout = {
      width: 0,
      height: 0,
      cardWidth: 0,
      radiusX: 0,
      radiusY: 0,
      radiusZ: 0,
      centerOffsetY: 0,
    };
    let raf = 0;
    let last = performance.now();

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const mobile = window.innerWidth <= 760 || window.innerHeight <= 560;
      const cardWidth = nodes[0]?.offsetWidth || (mobile ? 96 : 180);
      const gap = mobile ? clamp(cardWidth * 0.045, 6, 14) : clamp(cardWidth * 0.08, 10, 18);
      const radiusXBase = Math.max((rect.width - cardWidth - 2 * gap) / 2, 1);
      const maxCardHeight = Math.max(...nodes.map((node) => node.offsetHeight || 0), cardWidth);
      const padTop = clamp(rect.height * (mobile ? 0.016 : 0.022), mobile ? 8 : 12, mobile ? 14 : 18);
      const padBottom = clamp(rect.height * (mobile ? 0.012 : 0.018), mobile ? 6 : 10, mobile ? 12 : 16);
      const radiusYBase = Math.max((rect.height - maxCardHeight - padTop - padBottom) / 2, 1);
      const spread = 3.6 / Math.sqrt(11.96);
      layout.width = rect.width;
      layout.height = rect.height;
      layout.cardWidth = cardWidth;
      layout.radiusX = radiusXBase / spread;
      layout.radiusY = radiusYBase / spread;
      layout.radiusZ = Math.sqrt(layout.radiusX * layout.radiusY);
      layout.centerOffsetY = (padTop - padBottom) / 2;
    };

    const render = (now) => {
      const dt = Math.min(Math.max(now - last, 0), 80);
      last = now;
      const motion = motionRef.current;
      if (playing && !motion.dragging && !activeCard && now >= motion.resumeAt) {
        motion.orientation = multiplyQ(axisAngle({ x: 0, y: 1, z: 0 }, dt * AUTO_SPEED), motion.orientation);
      }

      const { radiusX, radiusY, radiusZ, centerOffsetY } = layout;
      if (radiusX > 0 && radiusY > 0 && radiusZ > 0) {
        const perspective = 3.6 * radiusZ;
        const projected = points.map((point) => {
          const rotated = rotatePoint(point, motion.orientation);
          const x = rotated.x * radiusX;
          const y = rotated.y * radiusY;
          const z = rotated.z * radiusZ;
          const scale = perspective / Math.max(perspective - z, 1.6 * radiusZ);
          return {
            z,
            x: x * scale,
            y: -y * scale + centerOffsetY,
          };
        });
        const order = projected.map((_, index) => index).sort((a, b) => projected[a].z - projected[b].z);
        const zIndex = Array(projected.length);
        order.forEach((index, rank) => {
          zIndex[index] = projected[index].z >= 0 ? 520 + rank : 200 + rank;
        });

        nodes.forEach((node, index) => {
          const item = projected[index];
          const depth = clamp((item.z / radiusZ + 1) / 2, 0, 1);
          const eased = clamp((depth - 0.12) / 0.44, 0, 1);
          const smooth = eased * eased * (3 - 2 * eased);
          node.style.transform = `translate3d(${item.x.toFixed(2)}px, ${item.y.toFixed(2)}px, 0) scale(${(0.88 + 0.12 * smooth).toFixed(4)})`;
          node.style.opacity = (0.38 + 0.62 * smooth).toFixed(3);
          node.style.zIndex = String(zIndex[index]);
        });
      }

      raf = window.requestAnimationFrame(render);
    };

    measure();
    raf = window.requestAnimationFrame(render);
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener("resize", measure);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [playing, activeCard]);

  const [filter, setFilter] = useState("all");
  const groups = WORK_COVERS.map((cover) => {
    const group = workGroups.find((items) => items.some(([key]) => key === cover));
    return group
      .filter(([, , type]) => filter === "all" || type === filter)
      .sort(([a], [b]) => Number(b === cover) - Number(a === cover));
  }).filter((group) => group.length);
  const decks = groups.map((group) => group.flatMap(projectFrames));

  function onPointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const motion = motionRef.current;
    motion.pointerId = event.pointerId;
    motion.dragging = false;
    motion.dragged = false;
    motion.lastX = event.clientX;
    motion.lastY = event.clientY;
    motion.lastTime = performance.now();
  }

  function onPointerMove(event) {
    const motion = motionRef.current;
    if (motion.pointerId !== event.pointerId) return;
    const dx = event.clientX - motion.lastX;
    const dy = event.clientY - motion.lastY;
    if (!motion.dragging) {
      if (Math.hypot(dx, dy) < (event.pointerType === "touch" ? 10 : 6)) return;
      if (event.pointerType === "touch" && Math.abs(dy) > Math.abs(dx) * 1.2) {
        motion.pointerId = null;
        return;
      }
      motion.dragging = true;
      motion.dragged = true;
      stageRef.current?.setPointerCapture?.(event.pointerId);
    }
    const width = clamp(stageRef.current?.clientWidth || 390, 390, 1000);
    const sensitivity = clamp(3.45 / width, 0.00345, 0.00885);
    const yaw = dx * sensitivity;
    const pitch = dy * sensitivity * 0.9 * (event.pointerType === "touch" ? 0.85 : 1);
    const amount = Math.hypot(pitch, yaw);
    if (amount > 0) {
      motion.orientation = multiplyQ(axisAngle({ x: pitch, y: yaw, z: 0 }, amount), motion.orientation);
    }
    motion.lastX = event.clientX;
    motion.lastY = event.clientY;
    motion.lastTime = performance.now();
  }

  function onPointerUp(event) {
    const motion = motionRef.current;
    if (motion.pointerId !== event.pointerId) return;
    motion.pointerId = null;
    motion.dragging = false;
    motion.resumeAt = performance.now() + 900;
  }

  function openCard(card, event) {
    if (motionRef.current.dragged) {
      event.preventDefault();
      motionRef.current.dragged = false;
      return;
    }
    setActiveCard(card);
  }

  return (
    <section className="folio" id="work">
      <div
        className={`work-globe-hero${activeCard ? " zoomed" : ""}`}
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="work-globe-center">
          <h1>
            Selected
            <br />
            work.
          </h1>
          <p>
            Identities, campaigns, websites and social worlds we have built for
            our clients.
          </p>
        </div>

        <div className="work-globe-layer" aria-label="Featured work gallery">
          {HERO_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className="work-globe-card"
              style={{ aspectRatio: `${card.ratio} / 1` }}
              onClick={(event) => openCard(card, event)}
              aria-label={`View ${card.title}`}
            >
              <img src={card.src} alt="" />
            </button>
          ))}
        </div>
      </div>

      {activeCard ? (
        <div
          className="work-globe-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeCard.title}
          onClick={() => setActiveCard(null)}
        >
          <div className="work-globe-modal-inner" onClick={(e) => e.stopPropagation()}>
            <p>{activeCard.title}</p>
            <img src={activeCard.src} alt={activeCard.title} />
          </div>
        </div>
      ) : null}

      <div className="folio-inner">
        <div className="folio-tools">
          <div role="group" aria-label="Filter portfolio">
            {WORK_FILTERS.map(([id, label]) => (
              <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="project-wall">
          {groups.map((group, index) => (
            <ProjectDeck
              key={filter + group[0][0]}
              frames={decks[index]}
              playing={playing}
              brand={caseSlug(group[0][1].split(" \u00b7 ")[0])}
            />
          ))}
        </div>
        <div className="folio-end">
          <h2>
            Behind the <em>work.</em>
          </h2>
          <AppLink href="/case-studies">Explore case studies &#8599;</AppLink>
        </div>
      </div>
    </section>
  );
}
