import { useEffect, useMemo, useRef, useState } from "react";
import AppLink from "../components/AppLink";
import "./WorkPage.css";

const BAND_IMAGES = [
  { src: "/work-page/jewel2.webp", w: 506, h: 634 },
  { src: "/work-page/tl-a3.webp", w: 480, h: 644 },
  { src: "/work-page/fc-s5.webp", w: 876, h: 985 },
  { src: "/work-page/of-tee.webp", w: 864, h: 941 },
  { src: "/work-page/jub2.webp", w: 622, h: 624 },
  { src: "/work-page/devnik1.webp", w: 451, h: 468 },
  { src: "/work-page/tl-a1.webp", w: 482, h: 644 },
  { src: "/work-page/jewel3.webp", w: 588, h: 648 },
  { src: "/work-page/fc-s2.webp", w: 868, h: 868 },
  { src: "/work-page/jub1.webp", w: 622, h: 624 },
];

const PACKAGING_ITEMS = [
  { src: "/work-page/ketchup.webp", w: 1400, h: 677, title: "Surabhi", sub: "Tomato ketchup", big: true },
  { src: "/work-page/bites.webp", w: 1400, h: 677, title: "Bite's", sub: "Cookies" },
  { src: "/work-page/natura.webp", w: 1400, h: 677, title: "Natura", sub: "Fruit juice" },
  { src: "/work-page/chutney2.webp", w: 1400, h: 677, title: "Surabhi", sub: "Schezwan chutney", big: true },
  { src: "/work-page/coffee.webp", w: 1400, h: 677, title: "Thai Coffee", sub: "Coffee" },
  { src: "/work-page/plink.webp", w: 1400, h: 677, title: "Plink", sub: "Skin care" },
  { src: "/work-page/ghee.webp", w: 1400, h: 677, title: "Goodness", sub: "A2 ghee", big: true },
  { src: "/work-page/milk1.webp", w: 1017, h: 572, title: "Goodness", sub: "A2 milk bottle" },
  { src: "/work-page/milk2.webp", w: 1022, h: 572, title: "Goodness", sub: "A2 milk carton" },
  { src: "/work-page/verity.webp", w: 1050, h: 792, title: "Verity", sub: "Perfume", big: true },
  { src: "/work-page/vigor.webp", w: 1083, h: 720, title: "Urban Vigor", sub: "Hair care" },
  { src: "/work-page/clear.webp", w: 1083, h: 720, title: "Body Lotion", sub: "Skin care" },
  { src: "/work-page/obrya.webp", w: 1400, h: 677, title: "Obrja Bites", sub: "Cookies", big: true },
  { src: "/work-page/honey.webp", w: 1400, h: 677, title: "Organic Honey", sub: "Food" },
  { src: "/work-page/amla.webp", w: 1400, h: 677, title: "Amla Candy", sub: "Confectionery" },
  { src: "/work-page/chutney1.webp", w: 1400, h: 677, title: "Surabhi", sub: "Chutney pouch" },
  { src: "/work-page/pretzel.webp", w: 1400, h: 677, title: "Flat Pretzels", sub: "Snacks" },
];

const WEBSITES = [
  { href: "https://www.financialclinik.in", src: "/work-page/web-fc.webp", w: 588, h: 871, title: "Financial Clinik" },
  { href: "https://www.tlwccanada.ca", src: "/work-page/web-tlwc.webp", w: 588, h: 871, title: "TLWC" },
  { href: "https://www.devnikghana.com", src: "/work-page/web-devnik.webp", w: 589, h: 871, title: "Devnik Ghana" },
  { href: "https://www.swastikrealtygroup.com", src: "/work-page/web-swastik.webp", w: 589, h: 871, title: "Swastik Realty Group" },
];

const CATEGORIES = [
  ["campaigns", "Campaigns"],
  ["packaging", "Packaging"],
  ["identity", "Identity"],
  ["websites", "Websites"],
];

export default function WorkPage({ onContact }) {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const trailRef = useRef(null);
  const navRef = useRef(null);
  const inkRef = useRef(null);
  const barRef = useRef(null);

  const [activeNav, setActiveNav] = useState("campaigns");
  const [shotIndex, setShotIndex] = useState(null);

  const allShots = useMemo(
    () => [
      { src: "/work-page/jewel1.webp", caption: "A&B Jewels" },
      { src: "/work-page/jewel2.webp", caption: "A&B Jewels" },
      { src: "/work-page/jewel3.webp", caption: "A&B Jewels" },
      { src: "/work-page/noble1.webp", caption: "Noble Hospital" },
      { src: "/work-page/noble2.webp", caption: "Noble Hospital" },
      { src: "/work-page/noble3.webp", caption: "Noble Hospital" },
      { src: "/work-page/noble4.webp", caption: "Noble Hospital" },
      { src: "/work-page/jub1.webp", caption: "Jubilee" },
      { src: "/work-page/jub2.webp", caption: "Jubilee" },
      { src: "/work-page/jub3.webp", caption: "Jubilee" },
      ...PACKAGING_ITEMS.map((item) => ({
        src: item.src,
        caption: `${item.title} · ${item.sub}`,
      })),
      { src: "/work-page/high1.webp", caption: "7 High" },
      { src: "/work-page/high2.webp", caption: "7 High" },
      { src: "/work-page/high3.webp", caption: "7 High" },
      { src: "/work-page/pump.webp", caption: "Pump Chew" },
      { src: "/work-page/noble5.webp", caption: "Noble Hospital" },
    ],
    []
  );

  // Scroll progress bar & category intersection observer
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const updateBar = () => {
      if (!barRef.current) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      barRef.current.style.transform = `scaleX(${window.scrollY / max})`;
    };
    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });

    const sectionIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    root.querySelectorAll("section.s").forEach((s) => sectionIo.observe(s));

    return () => {
      window.removeEventListener("scroll", updateBar);
      sectionIo.disconnect();
    };
  }, []);

  // Update sticky nav ink underline
  useEffect(() => {
    const moveInk = () => {
      const nav = navRef.current;
      const ink = inkRef.current;
      if (!nav || !ink) return;
      const btn = nav.querySelector("button.on");
      ink.style.opacity = btn ? "1" : "0";
      if (btn) {
        ink.style.transform = `translateX(${btn.offsetLeft}px) scaleX(${btn.offsetWidth})`;
      }
    };
    moveInk();
    window.addEventListener("resize", moveInk);
    return () => window.removeEventListener("resize", moveInk);
  }, [activeNav]);

  // Scroll reveal animations
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return undefined;

    root.classList.add("js");
    const revealEls = root.querySelectorAll(".shot,.sh,.pj-head,figcaption,.site,.wk-cta>*");
    revealEls.forEach((el) => {
      if (!el.matches(".shot,.sh")) el.classList.add("r");
    });

    const io = new IntersectionObserver(
      (entries) => {
        let n = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Math.min(n++, 5) * 90;
          el.style.setProperty("--d", `${delay}ms`);
          el.classList.add("in");
          io.unobserve(el);
          window.setTimeout(() => el.classList.add("done"), 1700 + delay);
        });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Hero cursor trail & background parallax
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const hero = heroRef.current;
    const box = trailRef.current;
    if (!hero || !box) return undefined;

    const trailSources = Array.from(
      new Set([
        ...BAND_IMAGES.map((i) => i.src),
        ...PACKAGING_ITEMS.map((i) => i.src),
      ])
    );

    let n = 0;
    let z = 0;
    let last = null;
    let user = 0;
    const E = "cubic-bezier(.16,1,.3,1)";

    const drop = (x, y, dx, dy) => {
      const img = new Image();
      img.src = trailSources[n++ % trailSources.length];
      img.alt = "";
      img.style.zIndex = String(++z);
      box.appendChild(img);

      const w = img.offsetWidth / 2;
      const q = img.offsetWidth * 0.625;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const r = Math.max(-12, Math.min(12, ux * 10 + (n % 2 ? 3 : -3)));
      const at = (ox, oy, s, rr) =>
        `translate(${x - w + ox}px,${y - q + oy}px) rotate(${rr}deg) scale(${s})`;

      img
        .animate(
          [
            {
              opacity: 0,
              transform: at(-ux * 70, -uy * 70, 0.6, 0),
              clipPath: "inset(40% 40% 40% 40%)",
            },
            {
              opacity: 1,
              transform: at(0, 0, 1, r),
              clipPath: "inset(0% 0% 0% 0%)",
              offset: 0.3,
            },
            {
              opacity: 1,
              transform: at(ux * 18, uy * 18, 1, r),
              clipPath: "inset(0% 0% 0% 0%)",
              offset: 0.68,
            },
            {
              opacity: 0,
              transform: at(ux * 30, uy * 30 + 70, 0.75, r * 1.6),
              clipPath: "inset(0% 0% 0% 0%)",
            },
          ],
          { duration: 1700, easing: E, fill: "both" }
        )
        .addEventListener("finish", () => img.remove());

      while (box.children.length > 10) box.firstChild.remove();
    };

    const onPointerMove = (e) => {
      const b = hero.getBoundingClientRect();
      if (performance.now() - user > 2500) last = null;
      user = performance.now();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      if (!last) {
        last = [x, y];
      } else {
        const dx = x - last[0];
        const dy = y - last[1];
        if (Math.hypot(dx, dy) > 95) {
          drop(x, y, dx, dy);
          last = [x, y];
        }
      }
    };

    hero.addEventListener("pointermove", onPointerMove);
    return () => hero.removeEventListener("pointermove", onPointerMove);
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (shotIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setShotIndex(null);
      else if (e.key === "ArrowRight") setShotIndex((i) => (i + 1) % allShots.length);
      else if (e.key === "ArrowLeft")
        setShotIndex((i) => (i - 1 + allShots.length) % allShots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shotIndex, allShots.length]);

  const openShotBySrc = (src) => {
    const idx = allShots.findIndex((s) => s.src === src);
    setShotIndex(idx >= 0 ? idx : 0);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const currentShot = shotIndex !== null ? allShots[shotIndex] : null;

  return (
    <div ref={rootRef} className="wk-page">
      <div ref={barRef} className="wk-bar" aria-hidden="true" />

      <div ref={heroRef} className="wk-hero">
        <div ref={trailRef} className="trail" aria-hidden="true" />
        <small>Mindfull · Our work</small>
        <h1 aria-label="Made to be remembered.">
          <span className="w wk-nowrap" aria-hidden="true">
            <span style={{ "--i": 0 }}>Made to be</span>
          </span>
          <br />
          <span className="w" aria-hidden="true">
            <span style={{ "--i": 1 }}>remembered.</span>
          </span>
        </h1>
        <p>Campaigns, packaging, identities and websites.</p>
      </div>

      <div className="band" aria-hidden="true">
        <div className="track">
          <div>
            {BAND_IMAGES.map((img, i) => (
              <img key={`a-${i}`} src={img.src} width={img.w} height={img.h} alt="" />
            ))}
          </div>
          <div>
            {BAND_IMAGES.map((img, i) => (
              <img key={`b-${i}`} src={img.src} width={img.w} height={img.h} alt="" />
            ))}
          </div>
        </div>
      </div>

      <nav ref={navRef} className="wk-nav" aria-label="Work categories">
        {CATEGORIES.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={activeNav === id ? "on" : undefined}
            onClick={() => scrollToSection(id)}
          >
            {label}
          </button>
        ))}
        <i ref={inkRef} className="ink" aria-hidden="true" />
      </nav>

      <section className="s" id="campaigns">
        <div className="sh">
          <i>01</i>
          <h2>Campaigns</h2>
          <p>Ideas built to stop the eye, across magazines, hoardings and social media.</p>
        </div>

        <article className="pj">
          <div className="pj-head">
            <h3>A&amp;B Jewels</h3>
            <small>Jewellery · Dubai</small>
          </div>
          <div className="rows">
            <div className="row">
              <button
                type="button"
                className="shot"
                style={{ "--r": 0.993 }}
                onClick={() => openShotBySrc("/work-page/jewel1.webp")}
              >
                <img loading="lazy" src="/work-page/jewel1.webp" width={580} height={584} alt="A&B Jewels" />
              </button>
              <button
                type="button"
                className="shot"
                style={{ "--r": 0.798 }}
                onClick={() => openShotBySrc("/work-page/jewel2.webp")}
              >
                <img loading="lazy" src="/work-page/jewel2.webp" width={506} height={634} alt="A&B Jewels" />
              </button>
              <button
                type="button"
                className="shot"
                style={{ "--r": 0.907 }}
                onClick={() => openShotBySrc("/work-page/jewel3.webp")}
              >
                <img loading="lazy" src="/work-page/jewel3.webp" width={588} height={648} alt="A&B Jewels" />
              </button>
            </div>
          </div>
        </article>

        <article className="pj">
          <div className="pj-head">
            <h3>Noble Hospital</h3>
            <small>Healthcare</small>
          </div>
          <div className="rows">
            <div className="row">
              <button
                type="button"
                className="shot"
                style={{ "--r": 2.016 }}
                onClick={() => openShotBySrc("/work-page/noble1.webp")}
              >
                <img loading="lazy" src="/work-page/noble1.webp" width={996} height={494} alt="Noble Hospital" />
              </button>
              <button
                type="button"
                className="shot"
                style={{ "--r": 2.026 }}
                onClick={() => openShotBySrc("/work-page/noble2.webp")}
              >
                <img loading="lazy" src="/work-page/noble2.webp" width={1001} height={494} alt="Noble Hospital" />
              </button>
            </div>
            <div className="row">
              <button
                type="button"
                className="shot"
                style={{ "--r": 2.019 }}
                onClick={() => openShotBySrc("/work-page/noble3.webp")}
              >
                <img loading="lazy" src="/work-page/noble3.webp" width={957} height={474} alt="Noble Hospital" />
              </button>
              <button
                type="button"
                className="shot"
                style={{ "--r": 1.903 }}
                onClick={() => openShotBySrc("/work-page/noble4.webp")}
              >
                <img loading="lazy" src="/work-page/noble4.webp" width={902} height={474} alt="Noble Hospital" />
              </button>
            </div>
          </div>
        </article>

        <article className="pj">
          <div className="pj-head">
            <h3>Jubilee</h3>
            <small>Senior living</small>
          </div>
          <div className="rows">
            <div className="row">
              <button
                type="button"
                className="shot"
                style={{ "--r": 0.997 }}
                onClick={() => openShotBySrc("/work-page/jub1.webp")}
              >
                <img loading="lazy" src="/work-page/jub1.webp" width={622} height={624} alt="Jubilee" />
              </button>
              <button
                type="button"
                className="shot"
                style={{ "--r": 0.997 }}
                onClick={() => openShotBySrc("/work-page/jub2.webp")}
              >
                <img loading="lazy" src="/work-page/jub2.webp" width={622} height={624} alt="Jubilee" />
              </button>
              <button
                type="button"
                className="shot"
                style={{ "--r": 0.997 }}
                onClick={() => openShotBySrc("/work-page/jub3.webp")}
              >
                <img loading="lazy" src="/work-page/jub3.webp" width={622} height={624} alt="Jubilee" />
              </button>
            </div>
          </div>
        </article>
      </section>

      <section className="s dark" id="packaging">
        <div className="sh">
          <i>02</i>
          <h2>Packaging</h2>
          <p>Packs designed to stand out on the shelf and tell you what is inside.</p>
        </div>
        <div className="packs">
          {PACKAGING_ITEMS.map((item) => (
            <figure key={item.src} className={`pk${item.big ? " big" : ""}`}>
              <button
                type="button"
                className="shot"
                onClick={() => openShotBySrc(item.src)}
              >
                <img
                  loading="lazy"
                  src={item.src}
                  width={item.w}
                  height={item.h}
                  alt={`${item.title} ${item.sub}`}
                />
              </button>
              <figcaption>
                <b>{item.title}</b>
                <span>{item.sub}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="s" id="identity">
        <div className="sh">
          <i>03</i>
          <h2>Identity</h2>
          <p>Logos and the things they live on, from uniforms to storefronts.</p>
        </div>

        <article className="pj">
          <div className="pj-head">
            <h3>7 High</h3>
            <small>Restaurant</small>
          </div>
          <div className="rows">
            <div className="row">
              <button
                type="button"
                className="shot"
                style={{ "--r": 1.991 }}
                onClick={() => openShotBySrc("/work-page/high1.webp")}
              >
                <img loading="lazy" src="/work-page/high1.webp" width={1095} height={550} alt="7 High" />
              </button>
              <button
                type="button"
                className="shot"
                style={{ "--r": 1.989 }}
                onClick={() => openShotBySrc("/work-page/high2.webp")}
              >
                <img loading="lazy" src="/work-page/high2.webp" width={1094} height={550} alt="7 High" />
              </button>
            </div>
            <div className="row">
              <button
                type="button"
                className="shot"
                style={{ "--r": 5.96 }}
                onClick={() => openShotBySrc("/work-page/high3.webp")}
              >
                <img loading="lazy" src="/work-page/high3.webp" width={1800} height={302} alt="7 High" />
              </button>
            </div>
          </div>
        </article>

        <article className="pj">
          <div className="pj-head">
            <h3>Pump Chew</h3>
            <small>Energy gum</small>
          </div>
          <div className="rows">
            <div className="row">
              <button
                type="button"
                className="shot"
                style={{ "--r": 2.381 }}
                onClick={() => openShotBySrc("/work-page/pump.webp")}
              >
                <img loading="lazy" src="/work-page/pump.webp" width={1400} height={588} alt="Pump Chew" />
              </button>
            </div>
          </div>
        </article>

        <article className="pj">
          <div className="pj-head">
            <h3>Noble Hospital</h3>
            <small>Brand applications</small>
          </div>
          <div className="rows">
            <div className="row">
              <button
                type="button"
                className="shot"
                style={{ "--r": 3.114 }}
                onClick={() => openShotBySrc("/work-page/noble5.webp")}
              >
                <img loading="lazy" src="/work-page/noble5.webp" width={1800} height={578} alt="Noble Hospital" />
              </button>
            </div>
          </div>
        </article>
      </section>

      <section className="s wk-websites" id="websites">
        <div className="sh">
          <i>04</i>
          <h2>Websites</h2>
          <p>Sites that carry each brand onto every screen.</p>
        </div>
        <div className="sites">
          {WEBSITES.map((site) => (
            <a
              key={site.title}
              className="site"
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <figure>
                <img
                  loading="lazy"
                  src={site.src}
                  width={site.w}
                  height={site.h}
                  alt={`${site.title} website`}
                />
              </figure>
              <h3>{site.title}</h3>
              <span>Visit site ↗</span>
            </a>
          ))}
        </div>
      </section>

      <div className="wk-cta">
        <h2>Let’s make yours next.</h2>
        <a href="#contact" onClick={onContact}>
          Start a project
        </a>
        <AppLink href="/case-studies">Read case studies</AppLink>
      </div>

      {currentShot ? (
        <div
          className="wk-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setShotIndex(null)}
        >
          <div className="wk-dialog-inner" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setShotIndex(null)}>
              Close ✕
            </button>
            <img src={currentShot.src} alt={currentShot.caption} />
            <p>
              <button
                type="button"
                aria-label="Previous"
                onClick={() =>
                  setShotIndex((i) => (i - 1 + allShots.length) % allShots.length)
                }
              >
                ←
              </button>
              <span>{currentShot.caption}</span>
              <button
                type="button"
                aria-label="Next"
                onClick={() => setShotIndex((i) => (i + 1) % allShots.length)}
              >
                →
              </button>
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
