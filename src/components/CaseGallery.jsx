import { useEffect, useMemo, useRef, useState } from "react";

function targetHeight(width) {
  if (width < 560) return 188;
  if (width < 900) return 248;
  return 318;
}

function justify(items, width, gap, target) {
  if (!width || !items.length) return [];
  const rows = [];
  let row = [];
  let ratioSum = 0;

  const flush = () => {
    if (!row.length) return;
    const gaps = gap * Math.max(0, row.length - 1);
    const height = (width - gaps) / ratioSum;
    rows.push(
      row.map((item) => ({
        ...item,
        height,
      }))
    );
    row = [];
    ratioSum = 0;
  };

  items.forEach((item) => {
    row.push(item);
    ratioSum += item.ratio;
    const projected = ratioSum * target + gap * (row.length - 1);
    if (projected >= width) flush();
  });
  if (row.length) flush();
  return rows;
}

export default function CaseGallery({ shots, onOpen }) {
  const frame = useRef(null);
  const [width, setWidth] = useState(0);
  const [ratios, setRatios] = useState(() => shots.map(() => 1.4));

  useEffect(() => {
    const node = frame.current;
    if (!node) return undefined;
    const update = () => setWidth(node.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    Promise.all(
      shots.map(
        (shot) =>
          new Promise((resolve) => {
            const image = new Image();
            image.onload = () =>
              resolve(
                image.naturalWidth && image.naturalHeight
                  ? image.naturalWidth / image.naturalHeight
                  : 1.4
              );
            image.onerror = () => resolve(1.4);
            image.src = shot.src;
          })
      )
    ).then((next) => {
      if (alive) setRatios(next);
    });
    return () => {
      alive = false;
    };
  }, [shots]);

  const rows = useMemo(() => {
    const items = shots.map((shot, index) => ({
      ...shot,
      ratio: ratios[index] || 1.4,
    }));
    return justify(items, width, 0, targetHeight(width));
  }, [shots, ratios, width]);

  return (
    <div className="cs-rect" ref={frame}>
      {rows.map((row, rowIndex) => (
        <div
          className="cs-rect-row"
          key={`row-${rowIndex}`}
          style={{
            height: `${row[0].height}px`,
            gridTemplateColumns: row
              .map((shot) => {
                const sum = row.reduce((total, item) => total + item.ratio, 0);
                const scale = sum < 1 ? 1 / sum : 1;
                return `${shot.ratio * scale}fr`;
              })
              .join(" "),
          }}
        >
          {row.map((shot) => (
            <button
              key={shot.src}
              className={`shot${shot.paper ? " paper" : ""}`}
              type="button"
              onClick={() => onOpen({ src: shot.src, title: shot.alt || shot.title })}
            >
              <img loading="lazy" src={shot.src} alt={shot.alt || shot.title} />
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
