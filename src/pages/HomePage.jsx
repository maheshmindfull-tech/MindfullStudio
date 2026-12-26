import { useEffect, useRef } from "react";
import AppLink from "../components/AppLink";
import MethodDisc from "../components/MethodDisc";
import { SERVICES } from "../data/services";
import { STATS, STEPS } from "../data/site";

const SERVICE_CARD_IMAGES = {
  branding: "/images/services/branding.jpg",
  "digital-marketing": "/images/services/digital.jpg",
  "website-design": "/images/services/website.jpg",
  "ai-automation": "/images/services/ai.jpg",
  "video-ugc": "/images/services/video.jpg",
  "package-design": "/images/services/package.jpg",
};

export default function HomePage({ marqueeItems }) {
  const heroVideo = useRef(null);
  const observationVideo = useRef(null);
  const explorationVideo = useRef(null);
  const transformationVideo = useRef(null);
  const servicesSection = useRef(null);

  useEffect(() => {
    const videos = [
      heroVideo.current,
      observationVideo.current,
      explorationVideo.current,
      transformationVideo.current,
    ].filter(Boolean);
    if (!videos.length) return undefined;
    const cleanups = videos.map((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      const play = () => {
        const attempt = video.play();
        if (attempt) attempt.catch(() => { });
      };
      play();
      video.addEventListener("ended", play);
      return () => video.removeEventListener("ended", play);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  useEffect(() => {
    const section = servicesSection.current;
    if (!section) return undefined;
    const cards = Array.from(section.querySelectorAll(".planet-service"));
    let raf = 0;

    const updateOrbit = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollable = Math.max(1, rect.height - vh);
      const raw = -rect.top / scrollable;
      const progress = Math.max(0, Math.min(1, raw));
      const count = cards.length;
      const spacing = 28;
      const loop = count * spacing;
      const half = loop / 2;
      const focus = progress * Math.max(0, count - 1);

      cards.forEach((card, index) => {
        let angle = (index - focus) * spacing;
        angle = ((angle % loop) + loop) % loop;
        if (angle > half) angle -= loop;
        const dist = Math.abs(angle);
        const clarity = Math.max(0, Math.min(1, 1 - dist / 22));
        const fade = Math.max(0, Math.min(1, (half - dist) / 16));
        const boxOpacity = fade * Math.max(0.34, 1 - dist / 78);
        const textOpacity = boxOpacity > 0.08 ? 1 : 0;

        card.style.setProperty("--angle", `${angle.toFixed(2)}deg`);
        card.style.setProperty("--box-opacity", boxOpacity.toFixed(3));
        card.style.setProperty("--text-opacity", textOpacity.toFixed(3));
        card.style.zIndex = String(Math.round(clarity * 10) + 1);
        card.style.pointerEvents = boxOpacity < 0.2 ? "none" : "auto";
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateOrbit);
    };

    updateOrbit();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="hero">
        <video
          ref={heroVideo}
          className="art"
          id="art"
          src="/videos/hero.mp4"
          poster="/images/hero-art.jpg?v=full"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Marble statue with a glowing eye, surrounded by relief symbols of time, space and thought"
        />
        <div className="txt">
          <h1 className="gt">· DESIGN · BRANDING · DIGITAL · AI ·</h1>
        </div>
      </div>

      <div className="band" aria-hidden="true">
        <div id="mq">
          {marqueeItems.map((word, index) => (
            <span key={`${word}-${index}`}>{word}</span>
          ))}
        </div>
      </div>

      <section id="about">
        <div className="wrap">
          <div className="stats" aria-label="Studio numbers">
            {STATS.map(([value, label]) => (
              <div key={label}>
                <strong className="gt">{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="head">
            <h2>Why Mindfull</h2>
            <p>
              We are thinkers, creators and brand builders. We look deeper than
              the brief, so every identity we make carries meaning.
            </p>
          </div>
          <div className="why">
            <figure>
              <div className="why-stage">
                <video
                  ref={observationVideo}
                  className="why-motion why-observation"
                  src="/videos/why-observation.mp4?v=pad"
                  poster="/images/why-observation.jpg?v=pad"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Observation"
                />
              </div>
              <h3>Observation</h3>
              <p>
                We watch, listen and learn how your brand lives in the world
                before we design anything.
              </p>
            </figure>
            <figure>
              <div className="why-stage">
                <video
                  ref={explorationVideo}
                  className="why-motion why-exploration"
                  src="/videos/exploration.mp4?v=full"
                  poster="/images/why-exploration-poster.jpg?v=full"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Exploration"
                />
              </div>
              <h3>Exploration</h3>
              <p>
                We test ideas widely and connect strategy, creativity and
                technology into one thought.
              </p>
            </figure>
            <figure>
              <div className="why-stage">
                <video
                  ref={transformationVideo}
                  className="why-motion why-transformation"
                  src="/videos/why-transformation.mp4?v=pad"
                  poster="/images/why-transformation.jpg?v=pad"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Transformation"
                />
              </div>
              <h3>Transformation</h3>
              <p>
                We turn the best idea into an identity, a story and a presence
                people remember.
              </p>
            </figure>
          </div>
          <div className="pill">
            <div>
              <img className="pill-art" src="/images/pill-depth.jpeg" alt="Depth" loading="lazy" />
              <h3>Depth</h3>
              <p>We go beyond the brief to find the real opportunity.</p>
            </div>
            <div>
              <img className="pill-art pill-art-xl" src="/images/pill-integration.jpeg" alt="Integration" loading="lazy" />
              <h3>Integration</h3>
              <p>We connect what others keep separate.</p>
            </div>
            <div>
              <img className="pill-art pill-art-lg" src="/images/pill-purpose.jpeg" alt="Purpose" loading="lazy" />
              <h3>Purpose</h3>
              <p>We create with intention, for lasting value.</p>
            </div>
          </div>
          <div className="home-more">
            <AppLink className="btn o" href="/about">
              About the studio
            </AppLink>
          </div>
        </div>
      </section>

      <section id="method" className="soft">
        <div className="wrap">
          <div className="head about-think-head">
            <h2>How we work.</h2>
            <p>A thoughtful process, from first question to finished creation.</p>
          </div>
          <div className="steps" id="st">
            {STEPS.map((name) => (
              <div key={name}>
                <MethodDisc name={name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-services" ref={servicesSection}>
        <div className="home-services-sticky">
          <div className="home-services-stage">
            <div className="planet-orbit" aria-label="Services">
              {SERVICES.map((service) => (
                <AppLink
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="planet-service"
                >
                  <img
                    src={SERVICE_CARD_IMAGES[service.slug]}
                    alt={service.title}
                  />
                </AppLink>
              ))}
            </div>
          </div>
          <div className="wrap home-more">
            <AppLink className="btn o" href="/services">
              Browse all services
            </AppLink>
          </div>
        </div>
      </section>

      <section className="home-collab">
        <div className="wrap">
          <img
            src="/images/collab-grow.jpg"
            alt="Understand. Connect. Grow."
          />
        </div>
      </section>
    </>
  );
}
