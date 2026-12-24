export default function PageHero({ kicker, title, copy }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {kicker ? <small>{kicker}</small> : null}
        <h1>{title}</h1>
        {copy ? <p>{copy}</p> : null}
      </div>
    </section>
  );
}
