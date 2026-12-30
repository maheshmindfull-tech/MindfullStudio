import AppLink from "../components/AppLink";
import PageHero from "../components/PageHero";
import ServiceVisual from "../components/ServiceVisual";
import { SERVICES } from "../data/services";
import { IMAGES } from "../data/work";

export default function ServiceDetailPage({ service, onOpen, onContact }) {
  const gallery = service.gallery || [];

  return (
    <>
      {service.heroImage ? (
        <section className={`svc-hero-art${service.heroPhoto ? " is-photo" : ""}`}>
          <h1 className="sr-only">{service.title}</h1>
          <img src={service.heroImage} alt={service.heroAlt} />
        </section>
      ) : (
        <PageHero kicker={`Services · ${service.number}`} title={service.title} copy={service.lead} />
      )}
      <section className="svc-detail">
        <div className="wrap svc-intro">
          <ServiceVisual service={service} />
          <div>
            <small>Who it is for</small>
            <h2>Built for the brief in front of you.</h2>
            <p>{service.forWhom}</p>
            <div className="acts start">
              <button
                className="btn"
                type="button"
                onClick={(event) => onContact(event, service.title)}
              >
                Enquire about this
              </button>
              <AppLink className="btn o" href="/services">
                All services
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {gallery.length ? (
        <section className="svc-work">
          <div className="wrap">
            <div className="svc-work-grid">
              {gallery.map(([src, title]) => (
                <button
                  className="svc-work-item"
                  key={src}
                  type="button"
                  aria-label={title}
                  onClick={() => onOpen({ src, title: "" })}
                >
                  <img src={src} alt={title} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
