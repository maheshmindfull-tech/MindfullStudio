import { useState } from "react";
import AppLink from "./AppLink";
import { SERVICES } from "../data/services";

const PROFILE_IMAGES = {
  branding: "/images/services/branding-hero.jpg",
  "digital-marketing": "/images/services/digital-hero.jpg",
  "website-design": "/images/services/website-hero.jpg",
  "ai-automation": "/images/services/ai-hero.jpg",
  "video-ugc": "/images/services/video-hero.jpg",
  "package-design": "/images/services/package-hero.jpg",
};

export default function ServiceCards() {
  const [active, setActive] = useState(0);

  return (
    <div className="svc-creative">
      <div className="svc-accordion" aria-label="Services gallery">
        {SERVICES.map((service, index) => {
          const isOpen = index === active;
          const imgSrc =
            PROFILE_IMAGES[service.slug] || service.heroImage || service.image;
          return (
            <AppLink
              key={service.slug}
              href={`/services/${service.slug}`}
              className={`svc-panel${isOpen ? " on" : ""}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <img
                src={imgSrc}
                alt={service.heroAlt || service.alt || service.title}
                loading="lazy"
              />
              <span className="svc-panel-num">{service.number}</span>
              <span className="svc-panel-rail" aria-hidden="true">
                {service.title}
              </span>
              <div className="svc-panel-content">
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <span className="svc-panel-cta">Explore service →</span>
              </div>
            </AppLink>
          );
        })}
      </div>

      <div className="svc-index-grid" aria-label="Service capabilities">
        {SERVICES.map((service, index) => (
          <AppLink
            key={service.slug}
            href={`/services/${service.slug}`}
            className={`svc-index-item${index === active ? " on" : ""}`}
            onMouseEnter={() => setActive(index)}
          >
            <div className="svc-index-top">
              <span>{service.number}</span>
              <h3>{service.title}</h3>
            </div>
            <p>{service.includes.slice(0, 3).join(" · ")}</p>
          </AppLink>
        ))}
      </div>
    </div>
  );
}
