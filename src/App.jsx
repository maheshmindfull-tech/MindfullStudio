import { useEffect, useMemo, useState } from "react";
import AppLink from "./components/AppLink";
import ContactModal from "./components/ContactModal";
import { CASES } from "./data/cases";
import { SERVICES } from "./data/services";
import { CONTACT, MARQUEE_WORDS, NAV_LINKS, PAGE_TITLES } from "./data/site";
import { WORK } from "./data/work";
import AboutPage from "./pages/AboutPage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import CaseStudyDetailPage from "./pages/CaseStudyDetailPage";
import CorporatePage from "./pages/CorporatePage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ServicesPage from "./pages/ServicesPage";
import WorkPage from "./pages/WorkPage";
import { caseSlug, groupWork, isNavActive, normalizePath } from "./utils/routing";

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactService, setContactService] = useState("");
  const workGroups = useMemo(() => groupWork(WORK), []);
  const marqueeItems = useMemo(
    () => [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS],
    []
  );
  const serviceSlug = path.startsWith("/services/") ? path.slice("/services/".length) : "";
  const service = SERVICES.find((item) => item.slug === serviceSlug);
  const caseStudySlug = path.startsWith("/case-studies/")
    ? path.slice("/case-studies/".length)
    : "";
  const caseStudy = CASES.find(([client]) => caseSlug(client) === caseStudySlug);

  useEffect(() => {
    const onPop = () => {
      setPath(normalizePath(window.location.pathname));
      setMenuOpen(false);
      setLightbox(null);
      setContactOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const darkSection = document.querySelector(".home-services");
      if (!darkSection) {
        setOverDark(false);
        return;
      }
      const r = darkSection.getBoundingClientRect();
      const headerH = document.querySelector("header")?.getBoundingClientRect().height || 78;
      setOverDark(r.top <= headerH && r.bottom > headerH);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.title = service
      ? `${service.title} · Mindfull`
      : caseStudy
        ? `${caseStudy[0]} · Mindfull`
        : PAGE_TITLES[path] || "Page not found · Mindfull";
  }, [path, service, caseStudy]);

  useEffect(() => {
    const revealNodes = document.querySelectorAll(".head,.card,section>.wrap>img");
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
          setTimeout(() => entry.target.classList.remove("rv", "in"), 1100);
        });
      },
      { threshold: 0.12 }
    );

    revealNodes.forEach((el, i) => {
      el.classList.add("rv");
      el.style.transitionDelay = `${(i % 3) * 120}ms`;
      io.observe(el);
    });

    return () => {
      io.disconnect();
    };
  }, [path]);

  useEffect(() => {
    if (window.location.hash === "#contact") {
      setContactOpen(true);
    }
  }, [path]);

  const goContact = (eventOrService, maybeService) => {
    if (typeof eventOrService === "string") {
      setContactService(eventOrService);
    } else {
      eventOrService?.preventDefault?.();
      const fromAttr = eventOrService?.currentTarget?.dataset?.s || "";
      setContactService(typeof maybeService === "string" ? maybeService : fromAttr);
    }
    setMenuOpen(false);
    setContactOpen(true);
  };

  const closeContact = () => {
    setContactOpen(false);
    setContactService("");
  };

  let page = <HomePage marqueeItems={marqueeItems} onOpen={setLightbox} />;
  if (path === "/about") page = <AboutPage onContact={goContact} />;
  else if (path === "/services") page = <ServicesPage onContact={goContact} />;
  else if (service) {
    page = (
      <ServiceDetailPage service={service} onOpen={setLightbox} onContact={goContact} />
    );
  } else if (path === "/case-studies") page = <CaseStudiesPage onContact={goContact} />;
  else if (caseStudy) {
    page = (
      <CaseStudyDetailPage
        study={caseStudy}
        onOpen={setLightbox}
        onContact={goContact}
      />
    );
  } else if (path === "/work") page = <WorkPage onContact={goContact} />;
  else if (path === "/corporate") page = <CorporatePage onContact={goContact} />;
  else if (path !== "/") page = <NotFoundPage />;

  return (
    <>
      {!caseStudy ? (
        <header
          id="top"
          className={[
            scrolled ? "s" : "",
            menuOpen ? "open" : "",
            overDark && !menuOpen ? "dark" : "",
            path === "/work" ? "work-header" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <div className="wrap">
            <nav>
              <AppLink className="logo" href="/" onClick={() => setMenuOpen(false)} aria-label="Mindfull home">
                <img src="/images/mindfull-logo.png" alt="Mindfull — Design · Digital · Branding" />
              </AppLink>
              <ul className={menuOpen ? "open" : undefined}>
                {NAV_LINKS.map(([label, href]) => (
                  <li key={href}>
                    <AppLink
                      href={href}
                      className={isNavActive(path, href) ? "on" : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {label}
                    </AppLink>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className={contactOpen ? "on" : undefined}
                    onClick={goContact}
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
              <div className="nav-end">
                <button
                  className={`menu-btn${menuOpen ? " on" : ""}`}
                  type="button"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  <span></span>
                  <span></span>
                  <span></span>
                </button>
              </div>
            </nav>
          </div>
        </header>
      ) : null}

      <main>{page}</main>

      {path !== "/" && !service && !caseStudy && !PAGE_TITLES[path] ? (
        <div className="not-found-actions wrap">
          <AppLink className="btn" href="/">
            Back home
          </AppLink>
          <AppLink className="btn o" href="/services">
            View services
          </AppLink>
        </div>
      ) : null}

      <ContactModal open={contactOpen} onClose={closeContact} initialService={contactService} />

      <footer>
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-brand">
              <AppLink href="/" aria-label="Mindfull home">
                <img
                  className="foot-logo"
                  src="/images/mindfull-logo-white.png"
                  alt="Mindfull — Design · Digital · Branding"
                />
              </AppLink>
              <p>Branding, digital, websites &amp; AI automation crafted with purpose.</p>
            </div>
            <nav aria-label="Footer">
              {NAV_LINKS.map(([label, href]) => (
                <AppLink href={href} key={href}>
                  {label}
                </AppLink>
              ))}
              <a href="#contact" onClick={goContact}>
                Contact Us
              </a>
            </nav>
            <div className="foot-contact">
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© {new Date().getFullYear()} Mindfull. All rights reserved.</span>
            <span>Design · Digital · Branding</span>
          </div>
        </div>
      </footer>

      <div
        className={`lb${lightbox ? " on" : ""}`}
        id="lb"
        role="dialog"
        aria-label="Project preview"
        onClick={() => setLightbox(null)}
      >
        <img alt="" src={lightbox?.src || ""} />
        <p>{lightbox?.title || ""}</p>
      </div>
    </>
  );
}
