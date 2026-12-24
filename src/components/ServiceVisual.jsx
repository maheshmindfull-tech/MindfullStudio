export default function ServiceVisual({ service, home = false }) {
  const src = home && service.homeImage ? service.homeImage : service.image;
  const alt = home && service.homeAlt ? service.homeAlt : service.alt;

  if (!src) {
    return (
      <div className="im chat" aria-hidden="true">
        <span>Hi! I’d like a quote.</span>
        <span className="r">Sure. Which service?</span>
        <span>Website + logo</span>
        <span className="r">Booked. Our team will call you.</span>
      </div>
    );
  }

  return (
    <div className="im">
      <img src={src} alt={alt} />
      {service.slug === "video-ugc" ? <i className="pl"></i> : null}
    </div>
  );
}
