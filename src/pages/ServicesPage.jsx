import { useEffect, useRef } from "react";
import "./ServicesPage.css";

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
              <small>AI &amp; intelligent automation</small>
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
            src="/services-page/brand.webp"
            alt="Marble philosophers planning around a table"
          />
        </div>
        <div className="copy">
          <em>01</em>
          <h2>Branding &amp; creative design</h2>
          <p>Your name, logo and look, so people recognise you.</p>
          <ul>
            <li>Brand strategy and positioning</li>
            <li>Logo design and brand identity</li>
            <li>Corporate branding</li>
          </ul>
          <a
            className="btn"
            href="#contact"
            data-s="Branding & creative design"
            onClick={onContact}
          >
            Talk to us about this <span>→</span>
          </a>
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
            src="/services-page/digital.webp"
            alt="Three colourful statues working on a laptop"
          />
        </div>
        <div className="copy">
          <em>02</em>
          <h2>Digital marketing</h2>
          <p>We run your social pages so the right people find you.</p>
          <ul>
            <li>Social media strategy and management</li>
            <li>Content planning and calendars</li>
            <li>Social media creatives</li>
          </ul>
          <a
            className="btn"
            href="#contact"
            data-s="Digital marketing"
            onClick={onContact}
          >
            Talk to us about this <span>→</span>
          </a>
        </div>
      </section>

      <section id="web" className="ex">
        <div className="stage web">
          <div className="arch"></div>
          <div className="browser" aria-hidden="true">
            <s></s>
            <s></s>
            <s></s>
            <u></u>
            <u></u>
            <u></u>
          </div>
          <img
            src="/services-page/web.webp"
            alt="Statue relaxing on a red lounger with a laptop"
          />
        </div>
        <div className="copy">
          <em>03</em>
          <h2>Website design</h2>
          <p>A website that looks good and works on every screen.</p>
          <ul>
            <li>Website development</li>
            <li>UI/UX design</li>
            <li>Responsive website design</li>
          </ul>
          <a
            className="btn"
            href="#contact"
            data-s="Website design"
            onClick={onContact}
          >
            Talk to us about this <span>→</span>
          </a>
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
            src="/services-page/ai.webp"
            alt="Purple figure with flower goggles"
          />
        </div>
        <div className="copy">
          <em>04</em>
          <h2>AI &amp; intelligent automation</h2>
          <p>Repeat tasks run on their own, so your team saves time.</p>
          <ul>
            <li>AI-powered automation</li>
            <li>Business process automation</li>
            <li>Workflow automation</li>
          </ul>
          <a
            className="btn"
            href="#contact"
            data-s="AI & intelligent automation"
            onClick={onContact}
          >
            Talk to us about this <span>→</span>
          </a>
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
            src="/services-page/video.webp?v=original"
            alt="Statue with headphones blowing a bubble"
          />
        </div>
        <div className="copy">
          <em>05</em>
          <h2>Video &amp; UGC content</h2>
          <p>Real, creator-style videos that show your product in use.</p>
          <ul>
            <li>UGC video production</li>
            <li>Creator-style videos</li>
            <li>Product reviews and demonstrations</li>
          </ul>
          <a
            className="btn"
            href="#contact"
            data-s="Video & UGC content"
            onClick={onContact}
          >
            Talk to us about this <span>→</span>
          </a>
        </div>
      </section>

      <section id="pack" className="ex rev">
        <div className="stage pack">
          <div className="arch"></div>
          <b className="box one" aria-hidden="true"></b>
          <b className="box two" aria-hidden="true"></b>
          <img
            src="/services-page/pack.webp"
            alt="Purple leopard holding a can"
          />
        </div>
        <div className="copy">
          <em>06</em>
          <h2>Package design</h2>
          <p>Packaging that gets noticed on the shelf before it is opened.</p>
          <ul>
            <li>Product packaging design</li>
            <li>Label and sleeve design</li>
            <li>Pouches, boxes and crates</li>
          </ul>
          <a
            className="btn"
            href="#contact"
            data-s="Package design"
            onClick={onContact}
          >
            Talk to us about this <span>→</span>
          </a>
        </div>
      </section>

      <section id="contact" className="svc-cta">
        <h2>Not sure which one you need?</h2>
        <a className="btn" href="#contact" onClick={onContact}>
          Ask us →
        </a>
      </section>
    </div>
  );
}
