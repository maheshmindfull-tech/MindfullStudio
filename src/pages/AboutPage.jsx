import { useEffect, useRef } from "react";
import AppLink from "../components/AppLink";
import MethodDisc from "../components/MethodDisc";
import { SERVICES } from "../data/services";
import { CONTACT, STEPS } from "../data/site";

export default function AboutPage({ onContact }) {
  const observationVideo = useRef(null);
  const explorationVideo = useRef(null);
  const transformationVideo = useRef(null);

  useEffect(() => {
    const videos = [observationVideo.current, explorationVideo.current, transformationVideo.current].filter(Boolean);
    if (!videos.length) return undefined;
    const cleanups = videos.map((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      const play = () => {
        const attempt = video.play();
        if (attempt) attempt.catch(() => {});
      };
      play();
      video.addEventListener("ended", play);
      return () => video.removeEventListener("ended", play);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <>
      <section className="page-hero about-page-hero">
        <div className="about-hero-art-wrap">
          <img
            className="about-hero-art"
            src="/images/about-hero.png"
            width="1808"
            height="857"
            alt="Mindfull artwork of a cosmic marble figure with the studio mark and the line We Are Believers."
          />
        </div>
        <div className="wrap about-hero-copy">
          <div>
            <small>About</small>
            <h1>
              Every great brand
              <br />
              begins with a thought.
            </h1>
          </div>
          <div className="about-hero-aside">
            <p>
              At Mindfull, we turn ideas into meaningful identities through
              creativity, strategy and purposeful design.
            </p>
            <div className="acts start">
              <button className="btn" type="button" onClick={onContact}>
                Contact Us
              </button>
              <AppLink className="btn o" href="/work">
                View our work
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap about-story about-story-split">
          <div>
            <small>Who we are</small>
            <h2>
              We are thinkers, creators
              <br />
              and brand builders.
            </h2>
            <p>
              Mindfull is a creative agency bringing together branding, digital
              and design to build a meaningful brand experience. We look deeper
              than the brief, so every identity we make carries meaning.
            </p>
          </div>
          <div className="about-story-art">
            <img
              src="/images/who-we-are.jpeg"
              alt="Marble thinker statue holding a golden apple"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="about-dark-band about-dark-sep">
        <div className="wrap about-story about-story-center">
          <div>
            <small>Our philosophy</small>
            <h2 className="about-single-line">
              Think beyond ordinary. Create with purpose.
            </h2>
            <p>
              We transform visions into identities, ideas into experiences and
              businesses into powerful brands.
            </p>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="wrap">
          <div className="head about-think-head">
            <h2>The way Mindfull thinks.</h2>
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
              <p>
                We go beyond the brief. We look deeper to uncover the true
                opportunity behind every brand.
              </p>
            </div>
            <div>
              <img className="pill-art pill-art-xl" src="/images/pill-integration.jpeg" alt="Integration" loading="lazy" />
              <h3>Integration</h3>
              <p>
                We connect what others keep separate. We bring strategy,
                creativity, design and technology together.
              </p>
            </div>
            <div>
              <img className="pill-art pill-art-lg" src="/images/pill-purpose.jpeg" alt="Purpose" loading="lazy" />
              <h3>Purpose</h3>
              <p>
                We create with intention. Every creation is designed to deliver
                meaning, impact and lasting value.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="soft">
        <div className="wrap">
          <div className="head about-think-head">
            <h2>How we work.</h2>
            <p>A thoughtful process, from first question to finished creation.</p>
          </div>
          <div className="steps">
            {STEPS.map((name) => (
              <div key={name}>
                <MethodDisc name={name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="soft">
        <div className="wrap">
          <div className="head">
            <h2>What we do.</h2>
            <p>
              Branding, packaging, digital, websites, automation and film,
              handled as one brand system.
            </p>
          </div>
          <div className="about-services">
            {SERVICES.map((service) => (
              <AppLink href={`/services/${service.slug}`} key={service.slug}>
                <small>{service.number}</small>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="wrap">
          <h2>Start a conversation.</h2>
          <p>
            Share the brief. We will come back with a clear next step for the
            brand, the campaign or the website.
          </p>
          <div className="acts">
            <button className="btn" type="button" onClick={onContact}>
              Contact Us
            </button>
            <AppLink className="btn o" href="/case-studies">
              See case studies
            </AppLink>
          </div>
          <div className="about-contact">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="about-cta-visual">
        <div className="wrap">
          <img
            src="/images/extra-conversation.jpeg"
            alt="Marble statue checking a smartphone notification"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
