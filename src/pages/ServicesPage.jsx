import { useEffect, useRef } from "react";
import AppLink from "../components/AppLink";
import "./ServicesPage.css";

function WebBrowser() {
  return (
    <div className="cue cue-web browser" aria-hidden="true">
      <header>
        <s className="dot-r"></s>
        <s className="dot-y"></s>
        <s className="dot-g"></s>
        <span className="url">mindfull.studio</span>
      </header>
      <div className="site">
        <nav>
          <b>Mindfull</b>
          <i></i>
          <i></i>
          <span>Start</span>
        </nav>
        <div className="hero">
          <strong>Websites that feel alive</strong>
          <small>Design, build, and launch</small>
          <span className="cta">View work</span>
        </div>
        <div className="cards">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <svg className="pointer" viewBox="0 0 16 16">
          <path d="M2.2 1.4 13.4 8.2l-4.6.8 2.7 5.4-1.8.9-2.7-5.4-3.6 2.6z" />
        </svg>
      </div>
    </div>
  );
}

export default function ServicesPage({ onContact }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;

    root.classList.add("js");
    const sections = root.querySelectorAll(".ex");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="svc-page">
      <div className="svc-hero">
        <img
          className="svc-hero-photo"
          src="/services-page/hero-bg.jpg"
          alt=""
        />
        <div className="svc-hero-inner">
          <h1>Our services</h1>
          <p>What do you need today? Pick one.</p>
          <nav aria-label="Services navigation">
            <a href="#brand">
              <span>I need an identity</span>
              <small>Branding &amp; creative design</small>
            </a>
            <a href="#digital">
              <span>I need more reach</span>
              <small>Digital marketing</small>
            </a>
            <a href="#web">
              <span>I need a website</span>
              <small>Website design</small>
            </a>
            <a href="#ai">
              <span>I need to save time</span>
              <small>AI &amp; Automation</small>
            </a>
            <a href="#video">
              <span>I need videos</span>
              <small>Video &amp; UGC content</small>
            </a>
            <a href="#pack">
              <span>I need packaging</span>
              <small>Package design</small>
            </a>
          </nav>
        </div>
      </div>

      <section id="brand" className="ex">
        <div className="stage brand">
          <div className="arch"></div>
          <img
            src="/services-page/service-1.jpeg"
            alt="Marble philosophers planning around a table"
          />
        </div>
        <div className="copy">
          <h2>
            Branding &amp;
            <br />
            creative design
          </h2>
          <p>
            Your name, logo and look,
            <br />
            so people recognise you.
          </p>
          <ul>
            <li>Brand strategy and positioning</li>
            <li>Logo design and brand identity</li>
            <li>Corporate branding</li>
          </ul>
          <AppLink className="btn" href="/services/branding">
            More
          </AppLink>
        </div>
      </section>

      <section id="digital" className="ex rev">
        <div className="stage digital">
          <div className="arch"></div>
          <b className="float like" aria-hidden="true">
            ♥
          </b>
          <b className="float plus" aria-hidden="true">
            ↗
          </b>
          <img
            src="/services-page/service-2.jpeg"
            alt="Three colourful statues working on a laptop"
          />
        </div>
        <div className="copy">
          <h2>Digital marketing</h2>
          <p>We run your social pages so the right people find you.</p>
          <ul>
            <li>Social media strategy and management</li>
            <li>Content planning and calendars</li>
            <li>Social media creatives</li>
          </ul>
          <AppLink className="btn" href="/services/digital-marketing">
            More
          </AppLink>
        </div>
      </section>

      <section id="web" className="ex">
        <div className="stage web">
          <div className="arch"></div>
          <WebBrowser />
          <img
            src="/services-page/service-3-cutout.png"
            alt="Statue relaxing on a red lounger with a laptop"
          />
        </div>
        <div className="copy">
          <h2>Website design</h2>
          <p>
            A website that looks good and works
            <br />
            on every screen.
          </p>
          <ul>
            <li>Website development</li>
            <li>UI/UX design</li>
            <li>Responsive website design</li>
          </ul>
          <AppLink className="btn" href="/services/website-design">
            More
          </AppLink>
        </div>
      </section>

      <section id="ai" className="ex rev">
        <div className="stage ai">
          <div className="arch"></div>
          <svg className="nodes" viewBox="0 0 400 400" aria-hidden="true">
            <path d="M30 90H90L130 140M370 120H310L270 170M40 290H100L150 260M360 300H300L260 260" />
            <circle cx="30" cy="90" r="9" />
            <circle cx="370" cy="120" r="9" />
            <circle cx="40" cy="290" r="9" />
            <circle cx="360" cy="300" r="9" />
          </svg>
          <img
            src="/services-page/service-4.jpeg"
            alt="Purple figure with flower goggles"
          />
        </div>
        <div className="copy">
          <h2>AI &amp; Automation</h2>
          <p>Repeat tasks run on their own, so your team saves time.</p>
          <ul>
            <li>AI-powered automation</li>
            <li>Business process automation</li>
            <li>Workflow automation</li>
          </ul>
          <AppLink className="btn" href="/services/ai-automation">
            More
          </AppLink>
        </div>
      </section>

      <section id="video" className="ex">
        <div className="stage video">
          <div className="arch"></div>
          <div className="orbit" aria-hidden="true">
            <i style={{ "--a": "0deg" }}></i>
            <i style={{ "--a": "45deg" }}></i>
            <i style={{ "--a": "90deg" }}></i>
            <i style={{ "--a": "135deg" }}></i>
            <i style={{ "--a": "180deg" }}></i>
            <i style={{ "--a": "225deg" }}></i>
            <i style={{ "--a": "270deg" }}></i>
            <i style={{ "--a": "315deg" }}></i>
          </div>
          <img
            src="/services-page/service-5.jpeg"
            alt="Statue with headphones blowing a bubble"
          />
        </div>
        <div className="copy">
          <h2>Video &amp; UGC content</h2>
          <p>Real, creator-style videos that show your product in use.</p>
          <ul>
            <li>UGC video production</li>
            <li>Creator-style videos</li>
            <li>Product reviews and demonstrations</li>
          </ul>
          <AppLink className="btn" href="/services/video-ugc">
            More
          </AppLink>
        </div>
      </section>

      <section id="pack" className="ex rev">
        <div className="stage pack">
          <div className="arch"></div>
          <b className="box one" aria-hidden="true"></b>
          <b className="box two" aria-hidden="true"></b>
          <img
            src="/services-page/service-6.jpeg"
            alt="Purple leopard holding a can"
          />
        </div>
        <div className="copy">
          <h2>Package design</h2>
          <p>Packaging that gets noticed on the shelf before it is opened.</p>
          <ul>
            <li>Product packaging design</li>
            <li>Label and sleeve design</li>
            <li>Pouches, boxes and crates</li>
          </ul>
          <AppLink className="btn" href="/services/package-design">
            More
          </AppLink>
        </div>
      </section>

      <section id="contact" className="svc-cta">
        <h2>Not sure which one you need?</h2>
        <a className="btn" href="#contact" onClick={onContact}>
          Ask us
        </a>
      </section>
    </div>
  );
}
