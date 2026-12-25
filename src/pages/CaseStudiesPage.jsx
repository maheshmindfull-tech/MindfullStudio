import AppLink from "../components/AppLink";
import { CASE_STUDY_LIST } from "../data/caseStudiesShowcase";
import "./CaseShowcase.css";

export default function CaseStudiesPage() {
  return (
    <div className="cs-list">
      <div className="top">
        <small>Mindfull · Selected work</small>
        <h1>Case Studies</h1>
        <p>Three brands, three different stories.</p>
      </div>

      <div className="works">
        {CASE_STUDY_LIST.map((item) => (
          <AppLink
            key={item.slug}
            className="work"
            href={`/case-studies/${item.slug}`}
          >
            <figure>
              <img src={item.cover} alt={item.title} />
            </figure>
            <div>
              <i>{item.roman}</i>
              <small>{item.category}</small>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              <em>{item.tagsLine}</em>
              <span>View case study</span>
            </div>
          </AppLink>
        ))}
      </div>
    </div>
  );
}
