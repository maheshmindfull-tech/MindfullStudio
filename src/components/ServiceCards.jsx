import AppLink from "./AppLink";
import ServiceVisual from "./ServiceVisual";
import { SERVICES } from "../data/services";

export default function ServiceCards({ compact = false }) {
  return (
    <div className={`sv${compact ? " sv-home" : ""}`}>
      {SERVICES.map((service) => (
        <AppLink className="svc-card" href={`/services/${service.slug}`} key={service.slug}>
          <ServiceVisual service={service} home={compact} />
          <small>{service.number}</small>
          <h3>{service.title}</h3>
          <p>{service.short}</p>
          <span className="svc-more">View service</span>
        </AppLink>
      ))}
    </div>
  );
}
