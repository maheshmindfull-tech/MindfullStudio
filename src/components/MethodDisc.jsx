import { useRef, useState } from "react";

export default function MethodDisc({ name }) {
  const [flipped, setFlipped] = useState(false);
  const flipping = useRef(false);
  const face = (
    <>
      <i aria-hidden="true" className={name.toLowerCase()} />
      <b>{name}</b>
    </>
  );
  const startFlip = () => {
    if (flipping.current) return;
    flipping.current = true;
    setFlipped(true);
  };
  const endFlip = (event) => {
    if (event.target !== event.currentTarget) return;
    flipping.current = false;
    setFlipped(false);
  };
  return (
    <span
      className={`disc-flip${flipped ? " flipped" : ""}`}
      onMouseEnter={startFlip}
      onAnimationEnd={endFlip}
    >
      <span className="disc">{face}</span>
      <span className="disc" aria-hidden="true">{face}</span>
    </span>
  );
}
