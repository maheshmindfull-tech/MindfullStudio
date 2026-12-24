import PageHero from "../components/PageHero";
import CaseCards from "../components/CaseCards";

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        kicker="Case Studies"
        title="Case studies."
        copy="A closer look at how thought, design and digital work came together for each brand."
      />
      <section id="cases">
        <div className="wrap">
          <CaseCards />
        </div>
      </section>
    </>
  );
}
