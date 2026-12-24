import PageHero from "../components/PageHero";
import ServiceCards from "../components/ServiceCards";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Services that carry your brand everywhere."
        copy="From the first logo to the last lead, one team handles every touchpoint. Open a service to see what it includes and how the work moves."
      />
      <section id="services" className="soft">
        <div className="wrap">
          <ServiceCards />
        </div>
      </section>
    </>
  );
}
