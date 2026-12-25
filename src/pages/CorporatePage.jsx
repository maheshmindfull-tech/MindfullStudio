import { useEffect, useRef, useState } from "react";
import { CORP_FILTERS, CORP_PRODUCTS, CORP_REASONS } from "../data/corporate";

export default function CorporatePage({ onContact }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [sent, setSent] = useState(false);
  const [slide, setSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(() =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const features = [2, 4, 7].map(index => CORP_PRODUCTS[index]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setAutoPlay(!motion.matches);
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!autoPlay || selected) return;
    const timer = setTimeout(() => setSlide((slide + 1) % features.length), 5000);
    return () => clearTimeout(timer);
  }, [slide, autoPlay, selected, features.length]);
  const [shared, setShared] = useState(null);

  useEffect(() => {
    const product = new URLSearchParams(location.search).get("product");
    const match = CORP_PRODUCTS.find(item => item.image === product);
    if (match) setSelected(match);
  }, []);

  async function shareProduct(item) {
    const url = new URL("/corporate", location.origin);
    url.searchParams.set("product", item.image);
    try {
      if (navigator.share) {
        await navigator.share({title:item.title, url:url.href});
      } else {
        await navigator.clipboard.writeText(url.href);
        setShared(item);
        setTimeout(() => setShared(null), 2400);
      }
    } catch (error) {
      if (error.name !== "AbortError") window.prompt("Copy product link", url.href);
    }
  }

  const [layout, setLayout] = useState("Grid");
  const [step, setStep] = useState("01");
  const products = [1, 3, 2, 5, 7, 4, 0, 6].map(index => CORP_PRODUCTS[index]).filter(
    (item) => filter === "All" || item.category === filter
  );

  const closeEnquiry = () => {
    setSelected(null);
    setSent(false);
  };

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") closeEnquiry();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <section className="lookbook" aria-label="Corporate merchandise">
        <div className="look-layout">
          <div className="look-intro">
            <div className="look-label"><i /> Corporate merchandise</div>
            <h1>Brand it.<br /><span>Gift it.
              <svg viewBox="0 0 330 38" aria-hidden="true">
                <path d="M5 32 Q130 -6 322 11 Q170 9 70 34" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span></h1>
            <p>From team hoodies to client gift boxes, put your brand on pieces people reach for every day.</p>
            <div className="look-links">
              <a href="#catalog">Browse the range</a>
              <button onClick={onContact}>Get a quote</button>
            </div>
          </div>
          <div className="look-gallery" role="group" aria-label="Featured designs">
            <div className="look-stack">
              {features.map((item,index) => {
                const position = (index - slide + features.length) % features.length;
                return (
                  <button key={item.image} className={"look-photo pos-" + position}
                    aria-label={(position ? "Show " : "Enquire about ") + item.title}
                    onClick={() => position ? setSlide(index) : setSelected(item)}>
                    <img src={item.image} alt="" />
                    <span>0{index+1} / {item.category}<b>&#8599;</b></span>
                  </button>
                );
              })}
              <svg className="look-stamp" viewBox="0 0 120 120" aria-hidden="true">
                <defs><path id="stamp-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" /></defs>
                <circle cx="60" cy="60" r="59" fill="#e3ff57"/>
                <text fontSize="11" fontWeight="700" fontFamily="Petrov Sans, Segoe UI, Arial, sans-serif">
                  <textPath href="#stamp-ring" textLength="275">CUSTOM MADE &#10022; MINDFULL STUDIO &#10022; </textPath>
                </text>
                <g stroke="currentColor" strokeWidth="10">
                  {[0,45,90,135].map(angle => <path key={angle} transform={"rotate("+angle+" 60 60)"} d="M60 29v62"/>)}
                </g>
              </svg>
            </div>
            <div className="look-controls">
              <button aria-label="Previous design" onClick={() => setSlide((slide+features.length-1)%features.length)}>&larr;</button>
              <span aria-live={autoPlay ? "off" : "polite"}>0{slide+1} / 0{features.length}<span className="look-sr"> {features[slide].title}</span></span>
              <button aria-label="Next design" onClick={() => setSlide((slide+1)%features.length)}>&rarr;</button>
            </div>
          </div>
        </div>
      </section>
      <div className="look-strip" aria-hidden="true">
        {["Screen printing","Embroidery","Laser engraving","Debossing","Custom packaging"].map(label => <span key={label}>{label}</span>)}
      </div>

      <section className="corp-catalog" id="catalog" aria-label="Product catalog">
        <div className="edit-wrap">
          <div className="edit-heading">
            <h2>The merch edit<span>.</span></h2>
            <div className="edit-toggle" role="group" aria-label="Catalog view">
              {["Grid", "List"].map(view => (
                <button key={view} aria-label={view + " view"} title={view + " view"}
                  aria-pressed={layout === view} onClick={() => setLayout(view)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={view === "Grid" ? "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" : "M3 4h18v3H3zM3 11h18v3H3zM3 18h18v3H3z"} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
          <div className="edit-tools">
            <div className="corp-filters" role="group" aria-label="Filter collection">
              {CORP_FILTERS.map(item => (
                <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
                  {item === "All" ? "All products" : item}
                </button>
              ))}
            </div>
            <span aria-live="polite">{products.length} {products.length === 1 ? "design" : "designs"}</span>
          </div>
          <div className={"edit-products " + (layout === "List" ? "edit-list" : "")}>
            {products.map(item => (
              <article key={item.image}>
                <div className="edit-image">
                  <img src={item.image} alt="" loading="lazy" />
                </div>
                <div className="edit-copy">
                  <small>{item.category}</small>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
                <button className="edit-enquire" aria-label={"Enquire about " + item.title} onClick={() => setSelected(item)}>
                  <span>Enquire</span> &#8599;
                </button>
                <button className="edit-share" title="Share design" aria-label={"Share " + item.title} onClick={() => shareProduct(item)}>
                  {shared === item ? "Copied!" : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/>
                      <path d="M8.5 10.5l7-4m-7 7 7 4" />
                    </svg>
                  )}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="corp-why" aria-label="The Mindfull process">
        <div className="edit-wrap">
          <div className="process-art">
            <small>The Mindfull process</small>
            <h2>From brief<br />to <em>box.</em></h2>
            <svg viewBox="0 0 400 225" aria-hidden="true">
              <g stroke="#171421" strokeWidth="3" strokeLinejoin="round">
                <path fill="#8d79ff" d="M90 81l125-47 111 40-129 53z"/>
                <path fill="#b3a5fb" d="M90 81l107 46v87L90 162z"/>
                <path fill="#ded7ff" d="M197 127l129-53v86l-129 54z"/>
                <path fill="#c7bbff" d="M90 81l-42 26 106 52 43-32zM197 127l129-53 36 31-125 55z"/>
                <path fill="#edeaff" d="M90 81L69 48 195 5l20 29zM215 34l36-25 109 38-34 27z"/>
                <path d="M251 174l49-21m-49 29 31-13"/>
                <path fill="#e3ff57" d="M177 90l-24-18 29 4-1-32 17 26 23-24-9 32 33 2-31 12 17 24-30-15-10 23-4-25-29 6z"/>
              </g>
              <path stroke="#e3ff57" strokeWidth="4" fill="none" d="M41 40l17 18M23 73l25 3m299 71 26-8m-27 24 27 10"/>
            </svg>
          </div>
          <div className="edit-steps">
            {CORP_REASONS.map(([num,title,copy]) => (
              <div key={num}>
                <h3><button aria-expanded={step === num} aria-controls={"step-"+num} onClick={() => setStep(step === num ? null : num)}>
                  <small>{num}</small>{title}<span aria-hidden="true">{step === num ? "-" : "+"}</span>
                </button></h3>
                <p id={"step-"+num} hidden={step !== num}>{copy}</p>
              </div>
            ))}
            <button className="edit-quote" onClick={onContact}>Discuss your project &#8599;</button>
          </div>
        </div>
      </section>

      {selected ? (
        <div
          className="enquiry"
          role="dialog"
          aria-modal="true"
          aria-label="Corporate enquiry"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeEnquiry();
          }}
        >
          <div className="enquiry-card">
            <button
              className="enquiry-close"
              type="button"
              aria-label="Close enquiry window"
              onClick={closeEnquiry}
            >
              ×
            </button>
            {sent ? (
              <div className="enquiry-done">
                <h2>Enquiry received.</h2>
                <p>
                  Thank you. We will come back with samples, pricing and a
                  timeline for {selected.title}.
                </p>
                <button className="btn" type="button" onClick={closeEnquiry}>
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
              >
                <small>Corporate Enquiry</small>
                <h2>Request a quote for this design.</h2>
                <div className="enquiry-pick">
                  <b>{selected.title}</b>
                  <span>
                    Category: {selected.category} · {selected.detail}
                  </span>
                </div>
                <label>
                  Your Name *
                  <input name="name" required autoComplete="name" />
                </label>
                <label>
                  Company / Brand Name *
                  <input name="company" required autoComplete="organization" />
                </label>
                <label>
                  Work Email *
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                  />
                </label>
                <label>
                  Phone / WhatsApp *
                  <input name="phone" required autoComplete="tel" />
                </label>
                <label>
                  Estimated Quantity
                  <input name="qty" type="number" min="1" defaultValue="50" />
                </label>
                <label>
                  Additional Notes
                  <textarea
                    name="notes"
                    rows="3"
                    placeholder="Sizes, delivery timeline, or packaging preferences..."
                  ></textarea>
                </label>
                <button className="btn" type="submit">
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
