import AppLink from "../components/AppLink";
import PageHero from "../components/PageHero";

export default function NotFoundPage() {
  return (
    <PageHero
      kicker="Page not found"
      title="This page is not on the site."
      copy="The link may be old. Return home, or open Services to find the work you need."
    />
  );
}
