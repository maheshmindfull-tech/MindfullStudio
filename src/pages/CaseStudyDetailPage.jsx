import AppLink from "../components/AppLink";
import { CASE_STUDY_DETAILS } from "../data/caseStudiesShowcase";
import { IMAGES } from "../data/work";
import { caseSlug, workForClient } from "../utils/routing";
import "./CaseShowcase.css";

export default function CaseStudyDetailPage({ study, onOpen }) {
  const [client, title, copy, logoSrc] = study;
  const slug = caseSlug(client);
  const detail = CASE_STUDY_DETAILS[slug];

  if (!detail) {
    const items = workForClient(client);
    return (
      <div
        className="cs-detail"
        style={{ "--c": "#2460b9", "--s": "#f4f5f9", "--a": "#ffffff" }}
      >
        <div className="hero">
          <div className="in">
            <AppLink className="back" href="/case-studies">
              ← All case studies
            </AppLink>
            <div className="cols">
              <div>
                <img className="lg" src={logoSrc} alt={`${client} logo`} />
                <h1>{client}</h1>
                <p>{copy}</p>
              </div>
              {items[0] ? (
                <img
                  className="art"
                  src={IMAGES[items[0][0]]}
                  alt={items[0][1]}
                />
              ) : null}
            </div>
          </div>
        </div>
        <section className="ch">
          <div className="ch-head">
            <small>Selected work</small>
            <h2>{title}</h2>
            <p>{copy}</p>
          </div>
          <div className={`g ${items.length >= 2 ? "two" : "one"}`}>
            {items.map(([key, itemTitle]) => (
              <button
                key={key}
                className="shot"
                type="button"
                onClick={() => onOpen({ src: IMAGES[key], title: itemTitle })}
              >
                <img loading="lazy" src={IMAGES[key]} alt={itemTitle} />
              </button>
            ))}
          </div>
        </section>
        <AppLink
          className="next"
          href="/case-studies/the-organic-fork"
          style={{ "--c": "#0f4a2a" }}
        >
          <small>Next case study</small>
          <strong>The Organic Fork →</strong>
        </AppLink>
      </div>
    );
  }

  return (
    <div
      className={`cs-detail${detail.isTlwcLogo ? " cs-detail-tlwc" : ""}`}
      style={detail.theme}
    >
      <div className="hero">
        <div className="in">
          <AppLink className="back" href="/case-studies">
            ← All case studies
          </AppLink>
          <div className="cols">
            <div>
              <img className="lg" src={detail.logo} alt={detail.logoAlt} />
              <h1>{detail.title}</h1>
              <p>{detail.description}</p>
              <ul>
                {detail.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {detail.visit ? (
                <a
                  className="visit"
                  href={detail.visit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {detail.visit.label}
                </a>
              ) : null}
            </div>
            <img
              className="art"
              src={detail.heroArt}
              alt={detail.heroArtAlt}
            />
          </div>
        </div>
      </div>

      {detail.sections.map((section) => {
        if (section.type === "mascot") {
          return (
            <section className="mascot" key={section.kicker}>
              <img src={section.img} alt={section.imgAlt} />
              <div>
                <small>{section.kicker.replace(/^\d+\s*·\s*/, "")}</small>
                <h2>{section.title}</h2>
                <p>{section.copy}</p>
              </div>
            </section>
          );
        }

        return (
          <section className="ch" key={section.kicker}>
            <div className="ch-head">
              <small>{section.kicker.replace(/^\d+\s*·\s*/, "")}</small>
              <h2>{section.title}</h2>
              <p>{section.copy}</p>
            </div>
            <div className={`g ${section.layout}`}>
              {section.shots.map((shot) => (
                <button
                  key={shot.src}
                  className={`shot${shot.paper ? " paper" : ""}`}
                  type="button"
                  onClick={() => onOpen({ src: shot.src, title: shot.alt })}
                >
                  <img loading="lazy" src={shot.src} alt={shot.alt} />
                </button>
              ))}
            </div>
          </section>
        );
      })}

      <AppLink
        className="next"
        href={`/case-studies/${detail.next.slug}`}
        style={{ "--c": detail.next.color }}
      >
        <small>Next case study</small>
        <strong>{detail.next.title} →</strong>
      </AppLink>
    </div>
  );
}
