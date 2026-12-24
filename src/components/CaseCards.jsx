import AppLink from "./AppLink";
import { CASES } from "../data/cases";
import { caseSlug } from "../utils/routing";

export default function CaseCards() {
  return (
    <div className="cases">
      {CASES.map(([client, title, copy, src]) => (
        <AppLink
          className="case-card"
          href={`/case-studies/${caseSlug(client)}`}
          key={client}
        >
          <div className="case-logo">
            <img src={src} alt={`${client} logo`} />
          </div>
          <div>
            <small>{client}</small>
            <h3>{title}</h3>
            <p>{copy}</p>
            <span className="case-more">View the work</span>
          </div>
        </AppLink>
      ))}
    </div>
  );
}
