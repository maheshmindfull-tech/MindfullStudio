import AppLink from "../components/AppLink";
import PageHero from "../components/PageHero";
import { IMAGES } from "../data/work";
import { workForClient } from "../utils/routing";

export default function CaseStudyDetailPage({ study, onOpen }) {
  const [client, title, copy, src] = study;
  const items = workForClient(client);

  return (
    <>
      <section className="page-hero case-detail-hero">
        <div className="wrap case-detail-split">
          <div>
            <small>Case Studies · {client}</small>
            <h1>{title}</h1>
            <p>{copy}</p>
            <div className="acts start">
              <AppLink className="btn o" href="/case-studies">
                All case studies
              </AppLink>
            </div>
          </div>
          <div className="case-logo">
            <img src={src} alt={`${client} logo`} />
          </div>
        </div>
      </section>
      <section className="soft work-page case-detail-work">
        <div className="wrap">
          <div className="head">
            <h2>{client} work.</h2>
            <p>Identities, campaigns, websites and social pieces from this brand. Tap any project to view it larger.</p>
          </div>
          <div className={`grid g${Math.min(items.length, 2)}`}>
            {items.map(([key, itemTitle]) => (
              <button
                className="card"
                key={key}
                type="button"
                onClick={() => onOpen({ src: IMAGES[key], title: itemTitle })}
              >
                <img loading="lazy" src={IMAGES[key]} alt={itemTitle} />
                <b>{itemTitle}</b>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
