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

const CAMPAIGNS = [
  {
    title: "A&B Jewels",
    sub: "Jewellery · Dubai",
    shots: [
      { src: "/work-page/jewel1.webp", w: 580, h: 584 },
      { src: "/work-page/jewel2.webp", w: 506, h: 634 },
      { src: "/work-page/jewel3.webp", w: 588, h: 648 },
    ],
  },
  {
    title: "Noble Hospital",
    sub: "Healthcare",
    shots: [
      { src: "/work-page/noble1.webp", w: 996, h: 494 },
      { src: "/work-page/noble2.webp", w: 1001, h: 494 },
      { src: "/work-page/noble3.webp", w: 957, h: 474 },
      { src: "/work-page/noble4.webp", w: 902, h: 474 },
    ],
  },
  {
    title: "Jubilee",
    sub: "Senior living",
    shots: [
      { src: "/work-page/jub1.webp", w: 622, h: 624 },
      { src: "/work-page/jub2.webp", w: 622, h: 624 },
      { src: "/work-page/jub3.webp", w: 622, h: 624 },
    ],
  },
];

const PACKAGING_ITEMS = [
  { src: "/work-page/ketchup.webp", w: 1400, h: 677, title: "Surabhi", sub: "Tomato ketchup" },
  { src: "/work-page/bites.webp", w: 1400, h: 677, title: "Bite's", sub: "Cookies" },
  { src: "/work-page/natura.webp", w: 1400, h: 677, title: "Natura", sub: "Fruit juice" },
  { src: "/work-page/chutney2.webp", w: 1400, h: 677, title: "Surabhi", sub: "Schezwan chutney" },
  { src: "/work-page/coffee.webp", w: 1400, h: 677, title: "Thai Coffee", sub: "Coffee" },
  { src: "/work-page/plink.webp", w: 1400, h: 677, title: "Plink", sub: "Skin care" },
  { src: "/work-page/ghee.webp", w: 1400, h: 677, title: "Goodness", sub: "A2 ghee" },
  { src: "/work-page/milk1.webp", w: 1017, h: 572, title: "Goodness", sub: "A2 milk bottle" },
  { src: "/work-page/milk2.webp", w: 1022, h: 572, title: "Goodness", sub: "A2 milk carton" },
  { src: "/work-page/verity.webp", w: 1050, h: 792, title: "Verity", sub: "Perfume" },
  { src: "/work-page/vigor.webp", w: 1083, h: 720, title: "Urban Vigor", sub: "Hair care" },
  { src: "/work-page/clear.webp", w: 1083, h: 720, title: "Body Lotion", sub: "Skin care" },
  { src: "/work-page/obrya.webp", w: 1400, h: 677, title: "Obrja Bites", sub: "Cookies" },
  { src: "/work-page/honey.webp", w: 1400, h: 677, title: "Organic Honey", sub: "Food" },
  { src: "/work-page/amla.webp", w: 1400, h: 677, title: "Amla Candy", sub: "Confectionery" },
  { src: "/work-page/chutney1.webp", w: 1400, h: 677, title: "Surabhi", sub: "Chutney pouch" },
  { src: "/work-page/pretzel.webp", w: 1400, h: 677, title: "Flat Pretzels", sub: "Snacks" },
];

const IDENTITY = [
  {
    title: "7 High",
    sub: "Restaurant",
    shots: [
      { src: "/work-page/high1.webp", w: 1095, h: 550 },
      { src: "/work-page/high2.webp", w: 1094, h: 550 },
      { src: "/work-page/high3.webp", w: 1800, h: 302 },
    ],
  },
  {
    title: "Pump Chew",
    sub: "Energy gum",
    shots: [{ src: "/work-page/pump.webp", w: 1400, h: 588 }],
  },
  {
    title: "Noble Hospital",
    sub: "Brand applications",
    shots: [{ src: "/work-page/noble5.webp", w: 1800, h: 578 }],
  },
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

const SECTION_COPY = {
  campaigns: ["01", "Campaigns", "Ideas built to stop the eye, across magazines, hoardings and social media."],
  packaging: ["02", "Packaging", "Packs designed to stand out on the shelf and tell you what is inside."],
  identity: ["03", "Identity", "Logos and the things they live on, from uniforms to storefronts."],
  websites: ["04", "Websites", "Sites that carry each brand onto every screen."],
};

function ProjectRail({ project, onOpen }) {
  return (
    <article className="pj">
      <div className="pj-head">
        <h3>{project.title}</h3>
        <small>{project.sub}</small>
        <span>{project.shots.length} {project.shots.length === 1 ? "image" : "images"}</span>
      </div>
      <div className="wk-rail" tabIndex={0} aria-label={`${project.title} images`}>
        {project.shots.map((shot) => (
          <button
            key={shot.src}
            type="button"
            className="shot"
            onClick={() => onOpen(shot.src)}
          >
            <img loading="lazy" src={shot.src} width={shot.w} height={shot.h} alt={project.title} />
          </button>
        ))}
      </div>
    </article>
  );
}

export default function WorkPage({ onContact }) {
  const rootRef = useRef(null);
  const navRef = useRef(null);
  const barRef = useRef(null);

  const [activeNav, setActiveNav] = useState("campaigns");
  const [shotIndex, setShotIndex] = useState(null);

  const allShots = useMemo(
    () => [
      ...CAMPAIGNS.flatMap((project) =>
        project.shots.map((shot) => ({ src: shot.src, caption: project.title }))
      ),
      ...PACKAGING_ITEMS.map((item) => ({
        src: item.src,
        caption: `${item.title} · ${item.sub}`,
      })),
      ...IDENTITY.flatMap((project) =>
        project.shots.map((shot) => ({ src: shot.src, caption: project.title }))
      ),
    ],
    []
  );

  useEffect(() => {
    const updateBar = () => {
      if (!barRef.current) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      barRef.current.style.transform = `scaleX(${window.scrollY / max})`;
    };
    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
    return () => {
      window.removeEventListener("scroll", updateBar);
      window.removeEventListener("resize", updateBar);
    };
  }, [activeNav]);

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
  }, [activeNav]);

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

  const selectCategory = (id) => {
    setActiveNav(id);
    const nav = navRef.current;
    if (!nav) return;
    const headerH = document.querySelector("header")?.getBoundingClientRect().height || 78;
    const top = nav.getBoundingClientRect().top + window.scrollY - headerH;
    if (window.scrollY > top + 8) {
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const currentShot = shotIndex !== null ? allShots[shotIndex] : null;
  const [sectionIndex, sectionTitle, sectionText] = SECTION_COPY[activeNav];

  return (
    <div ref={rootRef} className="wk-page">
      <div ref={barRef} className="wk-bar" aria-hidden="true" />

      <div className="wk-hero">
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
            aria-pressed={activeNav === id}
            onClick={() => selectCategory(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      <section className={`s${activeNav === "packaging" ? " dark" : ""}${activeNav === "websites" ? " wk-websites" : ""}`} id={activeNav}>
        <div className="sh">
          <i>{sectionIndex}</i>
          <h2>{sectionTitle}</h2>
          <p>{sectionText}</p>
        </div>

        {activeNav === "campaigns"
          ? CAMPAIGNS.map((project) => (
              <ProjectRail key={project.title} project={project} onOpen={openShotBySrc} />
            ))
          : null}

        {activeNav === "packaging" ? (
          <div className="packs">
            {PACKAGING_ITEMS.map((item) => (
              <figure key={item.src} className="pk">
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
        ) : null}

        {activeNav === "identity"
          ? IDENTITY.map((project) => (
              <ProjectRail key={`${project.title}-${project.sub}`} project={project} onOpen={openShotBySrc} />
            ))
          : null}

        {activeNav === "websites" ? (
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
        ) : null}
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
