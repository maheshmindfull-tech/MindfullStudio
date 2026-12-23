import { useEffect, useMemo, useRef, useState } from "react";

const WORK = [
  ["of_id", "The Organic Fork · Brand identity & merchandise", "brand"],
  ["of_logo", "The Organic Fork · Logo journey", "brand"],
  ["of_bb", "The Organic Fork · Outdoor campaign", "creative"],
  ["of_mas", "The Organic Fork · Brand mascot", "brand"],
  ["of_soc", "The Organic Fork · Social media grid", "creative"],
  ["of_web", "The Organic Fork · Website", "web"],
  ["tl_cat", "TLWC · Premium catalogue", "creative"],
  ["tl_cam", "TLWC · Creative campaign", "creative"],
  ["tl_dig", "TLWC · Social & website", "web"],
  ["fc_ad", "Financial Clinik · Print & collaterals", "creative"],
  ["fc_cr", "Financial Clinik · Social campaign", "creative"],
  ["fc_web", "Financial Clinik · Website & Instagram", "web"],
  ["dg", "Devnik Ghana · Social creatives", "creative"],
  ["pc", "Pump Chew · Brand identity & campaign", "brand"],
  ["h7", "7 High Restaurant · Campaign", "creative"],
  ["h7b", "7 High Restaurant · Brand identity", "brand"],
];

const HOME_WORK = ["of_id", "tl_cat", "fc_ad", "pc", "h7b", "dg"];

const HOME_WORK_IMAGES = {
  h7b: "/images/home-work/h7b.jpg",
};

const IMAGES = {
  of_id: "/images/of_id.jpg",
  of_logo: "/images/of_logo.jpg",
  of_bb: "/images/of_bb.jpg",
  of_mas: "/images/of_mas.jpg",
  of_soc: "/images/of_soc.jpg",
  of_web: "/images/of_web.jpg",
  tl_cat: "/images/tl_cat.jpg",
  tl_cam: "/images/tl_cam.jpg",
  tl_dig: "/images/tl_dig.jpg",
  fc_ad: "/images/fc_ad.jpg",
  fc_cr: "/images/fc_cr.jpg",
  fc_web: "/images/fc_web.jpg",
  dg: "/images/dg.jpg",
  pc: "/images/pc.jpg",
  h7: "/images/h7.jpg",
  h7b: "/images/h7b.jpg",
};

const MARQUEE_WORDS = [
  "Branding",
  "Logo design",
  "Websites",
  "Social media",
  "Ad films",
  "Campaigns",
  "AI automation",
  "Packaging",
  "Performance ads",
];

function MethodDisc({ name }) {
  const [flipped, setFlipped] = useState(false)
  const flipping = useRef(false)
  const face = (
    <>
      <i aria-hidden="true" className={name.toLowerCase()} />
      <b>{name}</b>
    </>
  )
  const startFlip = () => {
    if (flipping.current) return
    flipping.current = true
    setFlipped(true)
  }
  const endFlip = (event) => {
    if (event.target !== event.currentTarget) return
    flipping.current = false
    setFlipped(false)
  }
  return (
    <span
      className={`disc-flip${flipped ? " flipped" : ""}`}
      onMouseEnter={startFlip}
      onAnimationEnd={endFlip}
    >
      <span className="disc">{face}</span>
      <span className="disc" aria-hidden="true">{face}</span>
    </span>
  )
}

const STEPS = ["Research","Planning","Strategy","Design","Execution"];

const NAV_LINKS = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Case Studies", "/case-studies"],
  ["Work", "/work"],
  ["Corporate", "/corporate"],
];

const CONTACT = {
  email: "hello@mindfull.com",
  phone: "+91 79800 09725",
  phoneHref: "tel:+917980009725",
  whatsapp: "https://wa.me/917980009725",
};

const STATS = [
  ["150+", "Happy clients"],
  ["12+", "Years of experience"],
  ["15+", "Team members"],
  ["200+", "Projects completed"],
];

const CASES = [
  [
    "The Organic Fork",
    "Brand identity, mascot and digital world",
    "A farm-to-table identity built around nature, care and a friendly mascot, then carried through campaign, social and website.",
    "/images/logos/organic-fork.png",
  ],
  [
    "TLWC",
    "Premium catalogue and luxury campaign",
    "A rose-gold visual language for a salon and medspa, designed for catalogues, ads and a consistent digital presence.",
    "/images/logos/tlwc.png",
  ],
  [
    "Financial Clinik",
    "Financial storytelling across print and digital",
    "Traditional stories and modern investment ideas turned into a clear campaign, collaterals, social presence and website.",
    "/images/logos/financial-clinik.png",
  ],
  [
    "7 High Restaurant",
    "Brand identity and campaign",
    "A restaurant identity with a confident line, The Height of Good Taste, expressed through campaign and brand applications.",
    "/images/logos/7high.png",
  ],
];

const SERVICES = [
  {
    slug: "branding",
    number: "01",
    title: "Branding & creative design",
    short:
      "Identities, campaigns and design systems that make a brand recognisable and consistent.",
    image: "/images/svc-branding-home.jpg",
    alt: "TLWC catalogue cover, Celebrating the Hands Behind Beauty",
    homeImage: "/images/svc-branding-home.jpg",
    homeAlt: "TLWC catalogue cover, Celebrating the Hands Behind Beauty",
    heroImage: "/images/services/branding-hero.jpg",
    heroAlt:
      "Branding and design artwork with marble figures around a table, the line We build brands with purpose, and the Mindfull logo",
    lead: "Branding is more than a logo. It defines identity, personality and market presence, and gives people a reason to remember the business.",
    forWhom:
      "Founders launching a company, teams refreshing an identity, and brands that need one look across packaging, print, social and space.",
    includes: [
      "Brand strategy and positioning",
      "Logo design and brand identity",
      "Corporate branding",
      "Graphic design",
      "Brochure and catalogue design",
      "Advertising and hoarding design",
      "Packaging design",
      "Marketing collaterals",
      "Creative campaign design",
    ],
    needs: [
      "The name you will use, and any names already ruled out",
      "Who the brand is for, and the competitors it should not be confused with",
      "Where the identity has to live: packaging, website, office, social and print",
      "Marks, colours or words that must stay",
    ],
    outcomes: [
      "A logo and brand marks that hold up small and large",
      "Colour, type and a visual language the team can repeat",
      "Guidelines so later work stays consistent",
      "First applications for the surfaces you actually use",
    ],
    steps: [
      ["Learn the business", "We start with the offer, the audience and every place the brand has to appear."],
      ["Set the direction", "A visual and verbal direction is agreed before the final marks are drawn."],
      ["Design the system", "Logo, colour, type and the rules that keep them together."],
      ["Apply it", "The identity goes onto packaging, profiles and the materials you will use first."],
    ],
    gallery: [
      ["/images/services/branding-story.jpg", "Every brand has a story"],
      ["/images/services/branding-logo.jpg", "Why branding matters more than just a logo"],
      ["/images/services/of-logo.jpg", "The Organic Fork logo journey"],
      ["/images/services/of-illustration.jpg", "The Organic Fork illustration and colour"],
      ["/images/services/of-stationery.jpg", "The Organic Fork stationery"],
      ["/images/services/of-identity.jpg", "The Organic Fork brand identity"],
      ["/images/services/of-mascot.jpg", "The Organic Fork mascot development"],
      ["/images/services/of-campaign-line.jpg", "The Organic Fork campaign line"],
      ["/images/services/branding-process.jpg", "Branding and design process"],
      ["/images/services/tl-catalogue.jpg", "TLWC premium catalogue"],
      ["/images/services/fc-print.jpg", "Financial Clinik print and collaterals"],
      ["/images/services/pc-brand.jpg", "Pump Chew brand identity"],
      ["/images/services/h7-campaign.jpg", "7 High Restaurant campaign visuals"],
      ["/images/services/h7-identity.jpg", "7 High Restaurant brand identity"],
    ],
  },
  {
    slug: "digital-marketing",
    number: "02",
    title: "Digital marketing",
    short:
      "Social, campaigns and paid media that keep the brand visible and bring in real enquiries.",
    image: "/images/svc-digital.jpg?v=1610",
    alt: "Social media content on a laptop and phone",
    homeImage: "/images/of_soc.jpg",
    homeAlt: "The Organic Fork social media grid",
    heroImage: "/images/services/digital-hero.jpg",
    heroAlt:
      "Digital branding artwork with marble figures using phones and laptops, and the line We connect brands to the world",
    lead: "We connect brands to the world through strategic digital work: social presence, campaigns and performance marketing that turn attention into conversations.",
    forWhom:
      "Businesses that need a steady digital presence, a campaign with a clear job, or paid media judged by leads rather than empty reach.",
    includes: [
      "Social media strategy and management",
      "Content planning and calendars",
      "Social media creatives",
      "Page management and audience engagement",
      "Meta Ads and Google Ads",
      "Lead generation campaigns",
      "Campaign optimisation and performance analytics",
      "SEO and online reputation",
      "Digital campaigns",
    ],
    needs: [
      "The offer, audience and the action you want people to take",
      "Brand assets, product photos and any existing social accounts",
      "Monthly budget range for organic work, ads, or both",
      "How enquiries should arrive: call, WhatsApp, form or all three",
    ],
    outcomes: [
      "A planned social presence with a clear voice",
      "Campaign creative that looks like the brand",
      "Paid activity aimed at conversations and enquiries",
      "Reporting you can use to decide the next month",
    ],
    steps: [
      ["Read the market", "We study the audience, the offer and what a useful enquiry looks like."],
      ["Plan the calendar", "Themes, formats and campaign moments are agreed before production."],
      ["Create and publish", "Posts, ads and landing paths are made as one system."],
      ["Measure and refine", "We watch what responds and adjust the work so it keeps earning attention."],
    ],
    gallery: [
      ["/images/services/of-outdoor.jpg", "The Organic Fork outdoor campaign"],
      ["/images/services/of-mascot-ads.jpg", "The Organic Fork mascot campaign"],
      ["/images/services/of-social.jpg", "The Organic Fork social media grid"],
      ["/images/services/tl-campaign.jpg", "TLWC creative campaign"],
      ["/images/services/tl-digital.jpg", "TLWC social and website"],
      ["/images/services/fc-campaign-1.jpg", "Financial Clinik social campaign"],
      ["/images/services/fc-campaign-2.jpg", "Financial Clinik campaign creatives"],
      ["/images/services/fc-digital.jpg", "Financial Clinik website and Instagram"],
      ["/images/services/dg-social.jpg", "Devnik Ghana social creatives"],
    ],
  },
  {
    slug: "website-design",
    number: "03",
    title: "Website design",
    short:
      "Clear, responsive websites that present the brand and make it easy to get in touch.",
    image: "/images/svc-website.jpg",
    alt: "Website design",
    lead: "A website should explain who you are, show the work and invite the next conversation. We design and build sites that stay clear on every screen.",
    forWhom:
      "Companies that need a stronger digital home, a campaign landing page, or a site that finally matches the quality of the brand.",
    includes: [
      "Website development",
      "UI/UX design",
      "Responsive website design",
      "E-commerce development",
      "Landing page development",
      "Business websites",
      "Website maintenance",
      "Custom web solutions",
    ],
    needs: [
      "The pages you need, and the one action each page should invite",
      "Copy, photos and project material you already have",
      "Domain, hosting, or access to set them up",
      "How enquiries should arrive: form, call, WhatsApp or all three",
    ],
    outcomes: [
      "A site that explains the business and shows the work",
      "Layouts that stay clear on a phone",
      "A fast path from a visit to a conversation",
      "A digital home the team can send people to with confidence",
    ],
    steps: [
      ["Scope the site", "Pages, content and the enquiry path are agreed before design starts."],
      ["Design the pages", "Structure and layout are set so the story is obvious on desktop and mobile."],
      ["Build", "The site is developed, filled and checked against the agreed pages."],
      ["Launch", "Domain, forms and handover are finished so the team can use it."],
    ],
    gallery: [
      ["/images/services/of-website.jpg", "The Organic Fork website"],
      ["/images/services/tl-digital.jpg", "TLWC website"],
      ["/images/services/fc-digital.jpg", "Financial Clinik website"],
    ],
  },
  {
    slug: "ai-automation",
    number: "04",
    title: "AI & intelligent automation",
    short:
      "Chatbots, workflows and lead systems that answer faster and keep the team organised.",
    image: "",
    alt: "AI chat and automation",
    lead: "We use automation to take repetitive work off the team: enquiries, follow-ups, reporting and the small tasks that slow a growing business down.",
    forWhom:
      "Teams that lose leads in chat, repeat the same replies every day, or need CRM and reporting to run without constant manual work.",
    includes: [
      "AI-powered automation",
      "Business process automation",
      "Workflow automation",
      "WhatsApp automation",
      "Telegram bot automation",
      "Lead management automation",
      "CRM integration",
      "AI chatbots",
      "Automated reporting",
    ],
    needs: [
      "The process you want to automate, from first message to handover",
      "The tools you already use: WhatsApp, CRM, sheets or email",
      "Who should receive a lead, and how quickly",
      "Any rules, FAQs or replies the system must follow",
    ],
    outcomes: [
      "Faster first replies on the channels customers already use",
      "Leads captured, tagged and passed to the right person",
      "Fewer repeated manual steps for the team",
      "Reports that arrive without someone building them by hand",
    ],
    steps: [
      ["Map the work", "We list the repeated steps, the tools and the moments where leads currently drop."],
      ["Design the flow", "Triggers, replies and handovers are agreed before anything is built."],
      ["Connect the tools", "Chat, CRM and reporting are joined into one working path."],
      ["Test and hand over", "The team tries real scenarios, then we refine the replies and alerts."],
    ],
    gallery: [],
  },
  {
    slug: "video-ugc",
    number: "05",
    title: "Video & UGC content",
    short:
      "Ad films, creator-style videos and social reels that show the brand in motion.",
    image: "/images/svc-video.jpg",
    alt: "Creator filming UGC content with a smartphone and ring light",
    homeImage: "/images/svc-video-home.jpg",
    homeAlt: "Film clapperboard on a video production set",
    heroImage: "/images/services/video-hero.jpg",
    heroPhoto: true,
    heroAlt: "Film crew shooting a brand video with camera, sound and clapperboard",
    lead: "From UGC and reels to cinematic brand films, we make video that feels native to the platform and still looks like the brand.",
    forWhom:
      "Brands that need social video, product stories, testimonials or a film that can carry a campaign.",
    includes: [
      "UGC video production",
      "Creator-style videos",
      "Product reviews and demonstrations",
      "Testimonial videos",
      "Lifestyle content and social reels",
      "Brand and product advertisement films",
      "Corporate and promotional videos",
      "Real estate and cinematic brand films",
      "Concept, storyboarding, editing and post production",
    ],
    needs: [
      "The product, place or story the film has to show",
      "Where it will run: Instagram, ads, website, events or all of these",
      "Brand assets, product access and any must-say lines",
      "Timeline, locations and who needs to approve the cut",
    ],
    outcomes: [
      "A clear concept and storyboard before the shoot",
      "Edited films sized for the platforms you actually use",
      "UGC and reels that feel current without losing the brand",
      "A set of cuts the team can keep publishing",
    ],
    steps: [
      ["Find the story", "We agree the audience, the feeling and the one thing the film must leave behind."],
      ["Plan the shoot", "Script, locations, talent and shot list are set before production."],
      ["Make the film", "Shoot, edit, sound and grade are handled as one piece of work."],
      ["Deliver the cuts", "Platform versions are finished and ready to publish."],
    ],
    gallery: [
      ["/images/services/video-ugc.jpg", "Creator filming UGC with a ring light"],
      ["/images/services/video-clapper.jpg", "Clapperboard on a video shoot"],
      ["/images/services/video-crew.jpg", "Film crew shooting a brand video"],
      ["/images/services/video-camera.jpg", "Camera operator on a production set"],
      ["/images/services/video-unbox.jpg", "Smartphone filming a product unboxing"],
      ["/images/services/video-edit.jpg", "Video editing timeline and sound mix"],
      ["/images/services/video-studio.jpg", "Studio crew filming a product scene"],
    ],
  },
  {
    slug: "package-design",
    number: "06",
    title: "Package design",
    short:
      "Packs, labels and unboxing that carry the brand from the shelf to the customer’s hands.",
    image: "/images/svc-package.jpg",
    alt: "Product boxes packed in a branded mailer",
    heroImage: "/images/services/package-hero.jpg",
    heroPhoto: true,
    heroAlt: "Open product packaging with boxes, labels and protective fill",
    lead: "Packaging is the brand in the hand. We design packs, labels and unboxing that stay clear on the shelf and still feel like the identity.",
    forWhom:
      "Food, retail and product brands that need packaging, labels or gift boxes to look as considered as the rest of the identity.",
    includes: [
      "Product packaging design",
      "Label and sleeve design",
      "Pouches, boxes and crates",
      "Gift and hamper packaging",
      "Print-ready artwork and dielines",
      "Material and finish guidance",
      "On-pack brand application",
    ],
    needs: [
      "The product, pack format and any size or material already chosen",
      "Brand assets, product photos and legal or ingredient copy",
      "Where the pack will be seen: shelf, delivery, gifting or all three",
      "Print partner constraints, if a printer is already appointed",
    ],
    outcomes: [
      "A pack that is recognisable from a distance and clear up close",
      "Artwork ready for the printer, with the brand applied correctly",
      "Labels and variants that stay consistent across the range",
      "A packaging system the team can extend to the next product",
    ],
    steps: [
      ["Study the pack", "We look at the product, the shelf and how the pack is opened and kept."],
      ["Set the structure", "Format, hierarchy and the information the pack must carry are agreed first."],
      ["Design the artwork", "Brand, photography and copy are composed for the real pack, not a flat mock-up alone."],
      ["Prepare for print", "Dielines, finishes and printer files are checked before production."],
    ],
    gallery: [
      ["/images/svc-package.jpg", "Product boxes packed in a branded mailer"],
      ["/images/services/package-coffee.jpg", "Coffee pouches with illustrated labels"],
      ["/images/services/package-labels.jpg", "Stacked tins with printed product labels"],
      ["/images/services/package-bags.jpg", "Kraft bags with blank label panels"],
      ["/images/services/package-gift.jpg", "Gift box packaging with fragrance vials"],
      ["/images/services/package-unbox.jpg", "Unboxing a kraft pack with inserts and cards"],
      ["/images/services/package-mailer.jpg", "Mailer box with a printed shipping label"],
      ["/images/services/package-box.jpg", "Cardboard gift box with sleeve and tag"],
    ],
  },
];

const CORP_FILTERS = ["All", "Apparel", "Coffee Mugs", "Bottles", "Diaries", "Bags & Kits"];

const CORP_PRODUCTS = [
  {
    category: "Apparel",
    name: "Custom cotton tees",
    title: "Custom T-Shirts, Hoodies & Polos",
    detail: "100% Bio-Wash Cotton · Screen / DTF / Embroidery",
    image: "/corporate/corp-tshirts.jpg",
  },
  {
    category: "Apparel",
    name: "Tipping collar polo",
    title: "Cotton & Tipping Collar Polo T-Shirt",
    detail: "240 GSM Matty Pique · Cooltex & Cotton Polos",
    image: "/corporate/polo-tee.jpg",
  },
  {
    category: "Apparel",
    name: "Fleece hoodie",
    title: "Unisex Corporate Pullover Hoodie",
    detail: "320 GSM Brushed Fleece · Embroidery & Print",
    image: "/corporate/hoodie-camel.jpg",
  },
  {
    category: "Coffee Mugs",
    name: "Two-tone mug",
    title: "Two-Tone Branded Coffee Mug",
    detail: "330 ml Ceramic · Custom Logo & Name Print",
    image: "/corporate/corp-mug.jpg",
  },
  {
    category: "Bottles",
    name: "Matte steel flask",
    title: "Insulated Matte Steel Flask",
    detail: "500 ml Hot & Cold Double-Wall · Laser Engraved",
    image: "/corporate/bottle-steel.jpg",
  },
  {
    category: "Diaries",
    name: "Diary & pen set",
    title: "Executive Leather Diary & Pen Set",
    detail: "Textured Leatherette + Metal Pen · Debossed Logo",
    image: "/corporate/corp-diary.jpg",
  },
  {
    category: "Bags & Kits",
    name: "Laptop bags",
    title: "Personalized Corporate Laptop Bags",
    detail: "Water-Resistant Nylon & Leatherette · Custom Crest",
    image: "/corporate/corp-bags.jpg",
  },
  {
    category: "Bags & Kits",
    name: "Welcome box",
    title: "Employee Onboarding Gift Box",
    detail: "Diary + Mug + Pen + Custom Branded Box",
    image: "/corporate/gift-hamper.jpg",
  },
];

const CORP_REASONS = [
  [
    "01",
    "Choose your materials",
    "Start with how your team will use each piece. Choose breathable cotton for event tees, brushed fleece for hoodies or double-wall steel for everyday drinkware."
  ],
  [
    "02",
    "Match the branding method",
    "Screen printing works well for bold graphics. Embroidery adds texture to a polo, while laser engraving gives a steel flask a crisp, permanent mark."
  ],
  [
    "03",
    "Review your sample",
    "Check the logo placement, colours and finish on a sample before the full run. For kits, review how the pieces look together."
  ],
  [
    "04",
    "Pack and deliver",
    "We check the finished pieces, assemble your gift boxes and coordinate delivery across India for onboarding days, events and client gifts."
  ]
];

const PAGE_TITLES = {
  "/": "Mindfull — Design · Digital · Branding",
  "/about": "About · Mindfull",
  "/services": "Services · Mindfull",
  "/case-studies": "Case Studies · Mindfull",
  "/work": "Work · Mindfull",
  "/corporate": "Corporate · Mindfull",
};

function groupWork(items) {
  const groups = {};
  items.forEach((item) => {
    const client = item[1].split(" · ")[0];
    (groups[client] = groups[client] || []).push(item);
  });
  return Object.values(groups);
}

function caseSlug(client) {
  return client
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function workForClient(client) {
  return WORK.filter(([, title]) => title.split(" · ")[0] === client);
}

function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

function navigate(to) {
  const next = normalizePath(to);
  if (normalizePath(window.location.pathname) === next && !to.includes("#")) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.history.pushState({}, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function isNavActive(path, href) {
  if (href === "/services") return path === "/services" || path.startsWith("/services/");
  if (href === "/case-studies") {
    return path === "/case-studies" || path.startsWith("/case-studies/");
  }
  return path === href;
}

function CaseCards() {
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

function AppLink({ href, className, onClick, children }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (
          href.startsWith("/") &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          event.button === 0
        ) {
          event.preventDefault();
          navigate(href);
        }
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}

function PageHero({ kicker, title, copy }) {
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

function ServiceVisual({ service, home = false }) {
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

function ServiceCards({ compact = false }) {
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

function HomePage({ marqueeItems }) {
  const heroVideo = useRef(null);
  const observationVideo = useRef(null);
  const explorationVideo = useRef(null);
  const transformationVideo = useRef(null);

  useEffect(() => {
    const videos = [
      heroVideo.current,
      observationVideo.current,
      explorationVideo.current,
      transformationVideo.current,
    ].filter(Boolean);
    if (!videos.length) return undefined;
    const cleanups = videos.map((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      const play = () => {
        const attempt = video.play();
        if (attempt) attempt.catch(() => {});
      };
      play();
      video.addEventListener("ended", play);
      return () => video.removeEventListener("ended", play);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <>
      <div className="hero">
        <video
          ref={heroVideo}
          className="art"
          id="art"
          src="/videos/hero.mp4"
          poster="/images/hero-art.jpg?v=full"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Marble statue with a glowing eye, surrounded by relief symbols of time, space and thought"
        />
        <div className="txt">
          <h1 className="gt">· DESIGN · BRANDING · DIGITAL · AI</h1>
        </div>
      </div>

      <div className="band" aria-hidden="true">
        <div id="mq">
          {marqueeItems.map((word, index) => (
            <span key={`${word}-${index}`}>{word}</span>
          ))}
        </div>
      </div>

      <section id="about">
        <div className="wrap">
          <div className="stats" aria-label="Studio numbers">
            {STATS.map(([value, label]) => (
              <div key={label}>
                <strong className="gt">{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="head">
            <h2>Why Mindfull</h2>
            <p>
              We are thinkers, creators and brand builders. We look deeper than
              the brief, so every identity we make carries meaning.
            </p>
          </div>
          <div className="why">
            <figure>
              <div className="why-stage">
                <video
                  ref={observationVideo}
                  className="why-motion why-observation"
                  src="/videos/why-observation.mp4?v=pad"
                  poster="/images/why-observation.jpg?v=pad"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Observation"
                />
              </div>
              <h3>Observation</h3>
              <p>
                We watch, listen and learn how your brand lives in the world
                before we design anything.
              </p>
            </figure>
            <figure>
              <div className="why-stage">
                <video
                  ref={explorationVideo}
                  className="why-motion why-exploration"
                  src="/videos/exploration.mp4?v=full"
                  poster="/images/why-exploration-poster.jpg?v=full"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Exploration"
                />
              </div>
              <h3>Exploration</h3>
              <p>
                We test ideas widely and connect strategy, creativity and
                technology into one thought.
              </p>
            </figure>
            <figure>
              <div className="why-stage">
                <video
                  ref={transformationVideo}
                  className="why-motion why-transformation"
                  src="/videos/why-transformation.mp4?v=pad"
                  poster="/images/why-transformation.jpg?v=pad"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Transformation"
                />
              </div>
              <h3>Transformation</h3>
              <p>
                We turn the best idea into an identity, a story and a presence
                people remember.
              </p>
            </figure>
          </div>
          <div className="pill">
            <div>
              <h3>Depth</h3>
              <p>We go beyond the brief to find the real opportunity.</p>
            </div>
            <div>
              <h3>Integration</h3>
              <p>We connect what others keep separate.</p>
            </div>
            <div>
              <h3>Purpose</h3>
              <p>We create with intention, for lasting value.</p>
            </div>
          </div>
          <div className="home-more">
            <AppLink className="btn o" href="/about">
              About the studio
            </AppLink>
          </div>
        </div>
      </section>

      <section id="method" className="soft">
        <div className="wrap">
          <div className="head">
            <h2>How we work.</h2>
            <p>A thoughtful process, from first question to finished creation.</p>
          </div>
          <div className="steps" id="st">
            {STEPS.map((name) => (
              <div key={name}>
                <MethodDisc name={name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-services">
        <div className="wrap">
          <div className="head">
            <h2>Services that carry your brand everywhere.</h2>
            <p>Each service has its own page. Open one to see the related work.</p>
          </div>
          <ServiceCards compact />
          <div className="home-more">
            <AppLink className="btn o" href="/services">
              Browse all services
            </AppLink>
          </div>
        </div>
      </section>

      <section className="home-collab">
        <div className="wrap">
          <img
            src="/images/collab-grow.jpg"
            alt="Understand. Connect. Grow."
          />
        </div>
      </section>
    </>
  );
}

function AboutPage({ onContact }) {
  const observationVideo = useRef(null);
  const transformationVideo = useRef(null);

  useEffect(() => {
    const videos = [observationVideo.current, transformationVideo.current].filter(Boolean);
    if (!videos.length) return undefined;
    const cleanups = videos.map((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      const play = () => {
        const attempt = video.play();
        if (attempt) attempt.catch(() => {});
      };
      play();
      video.addEventListener("ended", play);
      return () => video.removeEventListener("ended", play);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <>
      <section className="page-hero about-page-hero">
        <div className="about-hero-art-wrap">
          <img
            className="about-hero-art"
            src="/images/about-hero.png"
            width="1808"
            height="857"
            alt="Mindfull artwork of a cosmic marble figure with the studio mark and the line We Are Believers."
          />
        </div>
        <div className="wrap about-hero-copy">
          <div>
            <small>About</small>
            <h1>Every great brand begins with a thought.</h1>
          </div>
          <div className="about-hero-aside">
            <p>
              At Mindfull, we turn ideas into meaningful identities through
              creativity, strategy and purposeful design.
            </p>
            <div className="acts start">
              <button className="btn" type="button" onClick={onContact}>
                Contact Us
              </button>
              <AppLink className="btn o" href="/work">
                View our work
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="soft">
        <div className="wrap about-story">
          <div>
            <small>Who we are</small>
            <h2>We are thinkers, creators and brand builders.</h2>
            <p>
              Mindfull is a creative agency bringing together branding, digital
              and design to build a meaningful brand experience. We look deeper
              than the brief, so every identity we make carries meaning.
            </p>
          </div>
          <div>
            <small>Our philosophy</small>
            <h2>Think beyond ordinary. Create with purpose.</h2>
            <p>
              We transform visions into identities, ideas into experiences and
              businesses into powerful brands.
            </p>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="wrap">
          <div className="head">
            <h2>The way Mindfull thinks.</h2>
            <p>
              Observation, exploration and transformation guide every brief,
              from the first conversation to the finished brand.
            </p>
          </div>
          <div className="why">
            <figure>
              <div className="why-stage">
                <video
                  ref={observationVideo}
                  className="why-motion why-observation"
                  src="/videos/why-observation.mp4?v=pad"
                  poster="/images/why-observation.jpg?v=pad"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Observation"
                />
              </div>
              <h3>Observation</h3>
              <p>
                We watch, listen and learn how your brand lives in the world
                before we design anything.
              </p>
            </figure>
            <figure>
              <div className="why-stage">
                <img
                  className="why-exploration"
                  src="/images/why-exploration.jpg?v=full"
                  alt="Exploration"
                />
              </div>
              <h3>Exploration</h3>
              <p>
                We test ideas widely and connect strategy, creativity and
                technology into one thought.
              </p>
            </figure>
            <figure>
              <div className="why-stage">
                <video
                  ref={transformationVideo}
                  className="why-motion why-transformation"
                  src="/videos/why-transformation.mp4?v=pad"
                  poster="/images/why-transformation.jpg?v=pad"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Transformation"
                />
              </div>
              <h3>Transformation</h3>
              <p>
                We turn the best idea into an identity, a story and a presence
                people remember.
              </p>
            </figure>
          </div>
          <div className="pill">
            <div>
              <h3>Depth</h3>
              <p>
                We go beyond the brief. We look deeper to uncover the true
                opportunity behind every brand.
              </p>
            </div>
            <div>
              <h3>Integration</h3>
              <p>
                We connect what others keep separate. We bring strategy,
                creativity, design and technology together.
              </p>
            </div>
            <div>
              <h3>Purpose</h3>
              <p>
                We create with intention. Every creation is designed to deliver
                meaning, impact and lasting value.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="soft">
        <div className="wrap">
          <div className="head">
            <h2>How we work.</h2>
            <p>A thoughtful process, from first question to finished creation.</p>
          </div>
          <div className="steps">
            {STEPS.map((name) => (
              <div key={name}>
                <MethodDisc name={name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-collab">
        <div className="wrap">
          <img
            src="/images/collab-grow.jpg"
            alt="Understand. Connect. Grow."
          />
        </div>
      </section>

      <section className="soft">
        <div className="wrap">
          <div className="head">
            <h2>What we do.</h2>
            <p>
              Branding, packaging, digital, websites, automation and film,
              handled as one brand system.
            </p>
          </div>
          <div className="about-services">
            {SERVICES.map((service) => (
              <AppLink href={`/services/${service.slug}`} key={service.slug}>
                <small>{service.number}</small>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="wrap">
          <h2>Start a conversation.</h2>
          <p>
            Share the brief. We will come back with a clear next step for the
            brand, the campaign or the website.
          </p>
          <div className="acts">
            <button className="btn" type="button" onClick={onContact}>
              Contact Us
            </button>
            <AppLink className="btn o" href="/case-studies">
              See case studies
            </AppLink>
          </div>
          <div className="about-contact">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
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

function ServiceDetailPage({ service, onOpen, onContact }) {
  const gallery = service.gallery || [];

  return (
    <>
      {service.heroImage ? (
        <section className={`svc-hero-art${service.heroPhoto ? " is-photo" : ""}`}>
          <h1 className="sr-only">{service.title}</h1>
          <img src={service.heroImage} alt={service.heroAlt} />
        </section>
      ) : (
        <PageHero kicker={`Services · ${service.number}`} title={service.title} copy={service.lead} />
      )}
      <section className="svc-detail">
        <div className="wrap svc-intro">
          <ServiceVisual service={service} />
          <div>
            <small>Who it is for</small>
            <h2>Built for the brief in front of you.</h2>
            <p>{service.forWhom}</p>
            <div className="acts start">
              <button className="btn" type="button" onClick={onContact}>
                Enquire about this
              </button>
              <AppLink className="btn o" href="/services">
                All services
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {gallery.length ? (
        <section className="svc-work">
          <div className="wrap">
            <div className="svc-work-grid">
              {gallery.map(([src, title]) => (
                <button
                  className="svc-work-item"
                  key={src}
                  type="button"
                  aria-label={title}
                  onClick={() => onOpen({ src, title: "" })}
                >
                  <img src={src} alt={title} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

function CaseStudiesPage() {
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

function CaseStudyDetailPage({ study, onOpen }) {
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

const WORK_FILTERS = [
  ["all", "All work"],
  ["brand", "Brand identity"],
  ["creative", "Campaigns & print"],
  ["web", "Web & digital"],
];

// Choose the opening artwork for each client without changing the shared portfolio.
const WORK_COVERS = ["of_web", "tl_dig", "pc", "fc_ad", "h7b", "dg"];

// Individual artworks from the studio profile, grouped by the original project.
const ARTWORK = {
  of_id: [868, 869, 867, 872, 871, 870],
  of_logo: ["of_logo"],
  of_bb: [927, 928, 929],
  of_mas: ["mascot"],
  of_soc: [979],
  of_web: [968],
  tl_cat: [1012, 1013, 1014],
  tl_cam: [1053, 1047, 1041, 1065, 1071],
  tl_dig: [1096, 1095],
  fc_ad: [1130, 1131, 1132],
  fc_cr: [1163, 1188, 1213],
  fc_web: [1378, 1379],
  dg: [1396, 1400, 1404, 1408],
  pc: [1423, 1425, 1426, 1424, 1421, 1422],
  h7: [1436, 1437],
  h7b: [1449, 1448, 1447],
};

const FRAME_RATIOS = {
  "867": 1.2145,
  "868": 0.9182,
  "869": 2.0941,
  "870": 1.3403,
  "871": 1.7769,
  "872": 1.7789,
  "927": 1.7779,
  "928": 1.7779,
  "929": 1.7752,
  "968": 1.8745,
  "979": 1.0942,
  "1012": 0.9137,
  "1013": 0.9137,
  "1014": 1.5,
  "1041": 0.7497,
  "1047": 0.7509,
  "1053": 0.7509,
  "1065": 0.8007,
  "1071": 0.8007,
  "1095": 1.5,
  "1096": 1.5,
  "1130": 0.9006,
  "1131": 0.8391,
  "1132": 1.5011,
  "1163": 0.9144,
  "1188": 1,
  "1213": 1.001,
  "1378": 1.5011,
  "1379": 1.6279,
  "1396": 1,
  "1400": 1,
  "1404": 1,
  "1408": 1,
  "1421": 0.4194,
  "1422": 0.2279,
  "1423": 1.7791,
  "1424": 1.7791,
  "1425": 0.8001,
  "1426": 1.3343,
  "1436": 1.998,
  "1437": 1.998,
  "1447": 2,
  "1448": 2,
  "1449": 2,
  "of_logo": 2.092,
  "mascot": 2.0893
};

function projectFrames([key, title]) {
  const ids = ARTWORK[key] || [key];
  return ids.map((id, index) => ({
    ratio: FRAME_RATIOS[id],
    src: IMAGES[id] || `/images/portfolio/${id}.jpg`,
    title: ids.length > 1 ? `${title} (${index + 1}/${ids.length})` : title,
  }));
}

const DECK_INTERVALS = {
  "the-organic-fork": 5800,
  tlwc: 6700,
  "pump-chew": 5400,
  "financial-clinik": 6200,
  "7-high-restaurant": 7100,
  "devnik-ghana": 6100,
};

function ProjectDeck({ frames, brand, playing }) {
  const stage = useRef(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const count = frames.length;
  const interval = DECK_INTERVALS[brand] ?? 6000;
  const running = playing && inView && count > 1;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= .25);
    }, { threshold: .25 });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      const next = stage.current?.querySelector('[data-depth="1"] img');
      // Keep the current artwork on screen until its successor is decoded.
      if (next) await next.decode().catch(() => {});
      if (!cancelled) setActive(index => (index + 1) % count);
    }, interval);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [active, running, count, interval]);

  return (
    <article className="project-deck" data-brand={brand}>
      <div ref={stage} className="print-stage" data-running={running}>
        <div className="print-orbit" aria-hidden="true" />
        <div className="print-stack">
          {Array.from({ length: Math.min(count, 4) }, (_, depth) => {
            const offset = depth === 3 ? count - 1 : depth;
            const frame = frames[(active + offset) % count];
            return (
              <div className="folio-print" key={frame.src} data-depth={depth}
                style={{ "--ratio": frame.ratio }} aria-hidden={depth > 0}>
                <img src={frame.src} alt={depth ? "" : frame.title} draggable="false" />
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}

function WorkPage({ workGroups }) {
  const [playing, setPlaying] = useState(() =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  const [filter, setFilter] = useState("all");
  const groups = WORK_COVERS.map(cover => {
    const group = workGroups.find(items => items.some(([key]) => key === cover));
    return group.filter(([, , type]) => filter === "all" || type === filter)
      .sort(([a], [b]) => Number(b === cover) - Number(a === cover));
  }).filter(group => group.length);
  const decks = groups.map(group => group.flatMap(projectFrames));

  function followPointer(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const eyes = event.currentTarget.querySelector(".folio-eyes");
    const box = eyes.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    const distance = Math.max(100, Math.hypot(x, y));
    eyes.style.setProperty("--dx", (x / distance * 8) + "px");
    eyes.style.setProperty("--dy", (y / distance * 10) + "px");
  }

  return (
    <section className="folio" id="work" onPointerMove={followPointer}>
      <div className="folio-inner">
        <div className="folio-title">
          <h1>Selected <span>work.
            <svg viewBox="0 0 390 165" aria-hidden="true">
              <path d="M324 24C246 -6 32 24 13 96S309 168 371 82C421 11 180 -1 69 56"/>
            </svg>
          </span></h1>
          <svg className="folio-eyes" viewBox="0 0 210 145" aria-hidden="true">
            <g transform="rotate(10 105 72)" stroke="#16141e" strokeWidth="4">
              {[69,139].map(x => <g key={x}>
                <ellipse cx={x} cy="74" rx="36" ry="55" fill="white"/>
                <g className="pupil" stroke="none">
                  <ellipse cx={x} cy="76" rx="21" ry="34" fill="#16141e"/>
                  <circle cx={x-6} cy="62" r="6" fill="white"/>
                </g>
              </g>)}
            </g>
            <path d="M167 20l8-14m7 24 17-8m-12 22 17 2" fill="none" stroke="#5033ec" strokeWidth="6" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="folio-tools">
          <div role="group" aria-label="Filter portfolio">
            {WORK_FILTERS.map(([id,label]) => (
              <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="project-wall">
          {groups.map((group, index) => (
            <ProjectDeck key={filter + group[0][0]} frames={decks[index]} playing={playing}
              brand={caseSlug(group[0][1].split(" \u00b7 ")[0])} />
          ))}
        </div>
        <div className="folio-end">
          <h2>Behind the <em>work.</em></h2>
          <AppLink href="/case-studies">Explore case studies &#8599;</AppLink>
        </div>
      </div>
    </section>
  );
}

function CorporatePage({ onContact }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [sent, setSent] = useState(false);
  const [slide, setSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(() =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const features = [2, 4, 7].map(index => CORP_PRODUCTS[index]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setAutoPlay(!motion.matches);
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!autoPlay || selected) return;
    const timer = setTimeout(() => setSlide((slide + 1) % features.length), 5000);
    return () => clearTimeout(timer);
  }, [slide, autoPlay, selected, features.length]);
  const [shared, setShared] = useState(null);

  useEffect(() => {
    const product = new URLSearchParams(location.search).get("product");
    const match = CORP_PRODUCTS.find(item => item.image === product);
    if (match) setSelected(match);
  }, []);

  async function shareProduct(item) {
    const url = new URL("/corporate", location.origin);
    url.searchParams.set("product", item.image);
    try {
      if (navigator.share) {
        await navigator.share({title:item.title, url:url.href});
      } else {
        await navigator.clipboard.writeText(url.href);
        setShared(item);
        setTimeout(() => setShared(null), 2400);
      }
    } catch (error) {
      if (error.name !== "AbortError") window.prompt("Copy product link", url.href);
    }
  }

  const [layout, setLayout] = useState("Grid");
  const [step, setStep] = useState("01");
  const products = [1, 3, 2, 5, 7, 4, 0, 6].map(index => CORP_PRODUCTS[index]).filter(
    (item) => filter === "All" || item.category === filter
  );

  const closeEnquiry = () => {
    setSelected(null);
    setSent(false);
  };

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") closeEnquiry();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <section className="lookbook" aria-label="Corporate merchandise">
        <div className="look-layout">
          <div className="look-intro">
            <div className="look-label"><i /> Corporate merchandise</div>
            <h1>Brand it.<br /><span>Gift it.
              <svg viewBox="0 0 330 38" aria-hidden="true">
                <path d="M5 32 Q130 -6 322 11 Q170 9 70 34" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span></h1>
            <p>From team hoodies to client gift boxes, put your brand on pieces people reach for every day.</p>
            <div className="look-links">
              <a href="#catalog">Browse the range</a>
              <button onClick={onContact}>Get a quote</button>
            </div>
          </div>
          <div className="look-gallery" role="group" aria-label="Featured designs">
            <div className="look-stack">
              {features.map((item,index) => {
                const position = (index - slide + features.length) % features.length;
                return (
                  <button key={item.image} className={"look-photo pos-" + position}
                    aria-label={(position ? "Show " : "Enquire about ") + item.title}
                    onClick={() => position ? setSlide(index) : setSelected(item)}>
                    <img src={item.image} alt="" />
                    <span>0{index+1} / {item.category}<b>&#8599;</b></span>
                  </button>
                );
              })}
              <svg className="look-stamp" viewBox="0 0 120 120" aria-hidden="true">
                <defs><path id="stamp-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" /></defs>
                <circle cx="60" cy="60" r="59" fill="#e3ff57"/>
                <text fontSize="11" fontWeight="700" fontFamily="Arial">
                  <textPath href="#stamp-ring" textLength="275">CUSTOM MADE &#10022; MINDFULL STUDIO &#10022; </textPath>
                </text>
                <g stroke="currentColor" strokeWidth="10">
                  {[0,45,90,135].map(angle => <path key={angle} transform={"rotate("+angle+" 60 60)"} d="M60 29v62"/>)}
                </g>
              </svg>
            </div>
            <div className="look-controls">
              <button aria-label="Previous design" onClick={() => setSlide((slide+features.length-1)%features.length)}>&larr;</button>
              <span aria-live={autoPlay ? "off" : "polite"}>0{slide+1} / 0{features.length}<span className="look-sr"> {features[slide].title}</span></span>
              <button aria-label="Next design" onClick={() => setSlide((slide+1)%features.length)}>&rarr;</button>
            </div>
          </div>
        </div>
      </section>
      <div className="look-strip" aria-hidden="true">
        {["Screen printing","Embroidery","Laser engraving","Debossing","Custom packaging"].map(label => <span key={label}>{label}</span>)}
      </div>

      <section className="corp-catalog" id="catalog" aria-label="Product catalog">
        <div className="edit-wrap">
          <div className="edit-heading">
            <h2>The merch edit<span>.</span></h2>
            <div className="edit-toggle" role="group" aria-label="Catalog view">
              {["Grid", "List"].map(view => (
                <button key={view} aria-label={view + " view"} title={view + " view"}
                  aria-pressed={layout === view} onClick={() => setLayout(view)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={view === "Grid" ? "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" : "M3 4h18v3H3zM3 11h18v3H3zM3 18h18v3H3z"} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
          <div className="edit-tools">
            <div className="corp-filters" role="group" aria-label="Filter collection">
              {CORP_FILTERS.map(item => (
                <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
                  {item === "All" ? "All products" : item}
                </button>
              ))}
            </div>
            <span aria-live="polite">{products.length} {products.length === 1 ? "design" : "designs"}</span>
          </div>
          <div className={"edit-products " + (layout === "List" ? "edit-list" : "")}>
            {products.map(item => (
              <article key={item.image}>
                <div className="edit-image">
                  <img src={item.image} alt="" loading="lazy" />
                </div>
                <div className="edit-copy">
                  <small>{item.category}</small>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
                <button className="edit-enquire" aria-label={"Enquire about " + item.title} onClick={() => setSelected(item)}>
                  <span>Enquire</span> &#8599;
                </button>
                <button className="edit-share" title="Share design" aria-label={"Share " + item.title} onClick={() => shareProduct(item)}>
                  {shared === item ? "Copied!" : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/>
                      <path d="M8.5 10.5l7-4m-7 7 7 4" />
                    </svg>
                  )}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="corp-why" aria-label="The Mindfull process">
        <div className="edit-wrap">
          <div className="process-art">
            <small>The Mindfull process</small>
            <h2>From brief<br />to <em>box.</em></h2>
            <svg viewBox="0 0 400 225" aria-hidden="true">
              <g stroke="#171421" strokeWidth="3" strokeLinejoin="round">
                <path fill="#8d79ff" d="M90 81l125-47 111 40-129 53z"/>
                <path fill="#b3a5fb" d="M90 81l107 46v87L90 162z"/>
                <path fill="#ded7ff" d="M197 127l129-53v86l-129 54z"/>
                <path fill="#c7bbff" d="M90 81l-42 26 106 52 43-32zM197 127l129-53 36 31-125 55z"/>
                <path fill="#edeaff" d="M90 81L69 48 195 5l20 29zM215 34l36-25 109 38-34 27z"/>
                <path d="M251 174l49-21m-49 29 31-13"/>
                <path fill="#e3ff57" d="M177 90l-24-18 29 4-1-32 17 26 23-24-9 32 33 2-31 12 17 24-30-15-10 23-4-25-29 6z"/>
              </g>
              <path stroke="#e3ff57" strokeWidth="4" fill="none" d="M41 40l17 18M23 73l25 3m299 71 26-8m-27 24 27 10"/>
            </svg>
          </div>
          <div className="edit-steps">
            {CORP_REASONS.map(([num,title,copy]) => (
              <div key={num}>
                <h3><button aria-expanded={step === num} aria-controls={"step-"+num} onClick={() => setStep(step === num ? null : num)}>
                  <small>{num}</small>{title}<span aria-hidden="true">{step === num ? "-" : "+"}</span>
                </button></h3>
                <p id={"step-"+num} hidden={step !== num}>{copy}</p>
              </div>
            ))}
            <button className="edit-quote" onClick={onContact}>Discuss your project &#8599;</button>
          </div>
        </div>
      </section>

      {selected ? (
        <div
          className="enquiry"
          role="dialog"
          aria-modal="true"
          aria-label="Corporate enquiry"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeEnquiry();
          }}
        >
          <div className="enquiry-card">
            <button
              className="enquiry-close"
              type="button"
              aria-label="Close enquiry window"
              onClick={closeEnquiry}
            >
              ×
            </button>
            {sent ? (
              <div className="enquiry-done">
                <h2>Enquiry received.</h2>
                <p>
                  Thank you. We will come back with samples, pricing and a
                  timeline for {selected.title}.
                </p>
                <button className="btn" type="button" onClick={closeEnquiry}>
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
              >
                <small>Corporate Enquiry</small>
                <h2>Request a quote for this design.</h2>
                <div className="enquiry-pick">
                  <b>{selected.title}</b>
                  <span>
                    Category: {selected.category} · {selected.detail}
                  </span>
                </div>
                <label>
                  Your Name *
                  <input name="name" required autoComplete="name" />
                </label>
                <label>
                  Company / Brand Name *
                  <input name="company" required autoComplete="organization" />
                </label>
                <label>
                  Work Email *
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                  />
                </label>
                <label>
                  Phone / WhatsApp *
                  <input name="phone" required autoComplete="tel" />
                </label>
                <label>
                  Estimated Quantity
                  <input name="qty" type="number" min="1" defaultValue="50" />
                </label>
                <label>
                  Additional Notes
                  <textarea
                    name="notes"
                    rows="3"
                    placeholder="Sizes, delivery timeline, or packaging preferences..."
                  ></textarea>
                </label>
                <button className="btn" type="submit">
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}

function ContactModal({ open, onClose }) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) {
      setSent(false);
      return undefined;
    }
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="enquiry contact-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Us"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="enquiry-card">
        <button
          className="enquiry-close"
          type="button"
          aria-label="Close contact window"
          onClick={onClose}
        >
          ×
        </button>
        {sent ? (
          <div className="enquiry-done">
            <h2>Message sent.</h2>
            <p>Thank you. We will get back to you shortly.</p>
            <button className="btn" type="button" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form
            className="contact-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <h2>Contact Us</h2>
            <div className="contact-meta">
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              <a href={CONTACT.whatsapp}>WhatsApp</a>
            </div>
            <label>
              Name *
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email *
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Phone *
              <input name="phone" required autoComplete="tel" />
            </label>
            <label>
              Service
              <select name="service" defaultValue="">
                <option value="">Select a service</option>
                {SERVICES.map((service) => (
                  <option key={service.slug} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Corporate">Corporate</option>
              </select>
            </label>
            <label>
              Project details *
              <textarea
                name="message"
                rows="4"
                required
                placeholder="Tell us about your project"
              ></textarea>
            </label>
            <button className="btn" type="submit">
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <PageHero
      kicker="Page not found"
      title="This page is not on the site."
      copy="The link may be old. Return home, or open Services to find the work you need."
    />
  );
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const workGroups = useMemo(() => groupWork(WORK), []);
  const marqueeItems = useMemo(
    () => [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS],
    []
  );
  const serviceSlug = path.startsWith("/services/") ? path.slice("/services/".length) : "";
  const service = SERVICES.find((item) => item.slug === serviceSlug);
  const caseStudySlug = path.startsWith("/case-studies/")
    ? path.slice("/case-studies/".length)
    : "";
  const caseStudy = CASES.find(([client]) => caseSlug(client) === caseStudySlug);

  useEffect(() => {
    const onPop = () => {
      setPath(normalizePath(window.location.pathname));
      setMenuOpen(false);
      setLightbox(null);
      setContactOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.title = service
      ? `${service.title} · Mindfull`
      : caseStudy
        ? `${caseStudy[0]} · Mindfull`
        : PAGE_TITLES[path] || "Page not found · Mindfull";
  }, [path, service, caseStudy]);

  useEffect(() => {
    const revealNodes = document.querySelectorAll(".head,.card,section>.wrap>img");
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
          setTimeout(() => entry.target.classList.remove("rv", "in"), 1100);
        });
      },
      { threshold: 0.12 }
    );

    revealNodes.forEach((el, i) => {
      el.classList.add("rv");
      el.style.transitionDelay = `${(i % 3) * 120}ms`;
      io.observe(el);
    });

    return () => {
      io.disconnect();
    };
  }, [path]);

  useEffect(() => {
    if (window.location.hash === "#contact") {
      setContactOpen(true);
    }
  }, [path]);

  const goContact = (event) => {
    event?.preventDefault?.();
    setMenuOpen(false);
    setContactOpen(true);
  };

  const closeContact = () => setContactOpen(false);

  let page = <HomePage marqueeItems={marqueeItems} onOpen={setLightbox} />;
  if (path === "/about") page = <AboutPage onContact={goContact} />;
  else if (path === "/services") page = <ServicesPage />;
  else if (service) {
    page = (
      <ServiceDetailPage service={service} onOpen={setLightbox} onContact={goContact} />
    );
  } else if (path === "/case-studies") page = <CaseStudiesPage />;
  else if (caseStudy) {
    page = <CaseStudyDetailPage study={caseStudy} onOpen={setLightbox} />;
  } else if (path === "/work") page = <WorkPage workGroups={workGroups} />;
  else if (path === "/corporate") page = <CorporatePage onContact={goContact} />;
  else if (path !== "/") page = <NotFoundPage />;

  return (
    <>
      <header
        id="top"
        className={[scrolled ? "s" : "", menuOpen ? "open" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="wrap">
          <nav>
            <AppLink className="logo" href="/" onClick={() => setMenuOpen(false)} aria-label="Mindfull home">
              <img src="/images/mindfull-logo.png" alt="Mindfull — Design · Digital · Branding" />
            </AppLink>
            <ul className={menuOpen ? "open" : undefined}>
              {NAV_LINKS.map(([label, href]) => (
                <li key={href}>
                  <AppLink
                    href={href}
                    className={isNavActive(path, href) ? "on" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </AppLink>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className={contactOpen ? "on" : undefined}
                  onClick={goContact}
                >
                  Contact Us
                </a>
              </li>
            </ul>
            <div className="nav-end">
              <button
                className={`menu-btn${menuOpen ? " on" : ""}`}
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main>{page}</main>

      {path !== "/" && !service && !caseStudy && !PAGE_TITLES[path] ? (
        <div className="not-found-actions wrap">
          <AppLink className="btn" href="/">
            Back home
          </AppLink>
          <AppLink className="btn o" href="/services">
            View services
          </AppLink>
        </div>
      ) : null}

      <ContactModal open={contactOpen} onClose={closeContact} />

      <footer>
        <div className="wrap">
          <div>
            <img className="foot-logo" src="/images/mindfull-logo-white.png" alt="Mindfull — Design · Digital · Branding" />
          </div>
          <nav aria-label="Footer">
            {NAV_LINKS.map(([label, href]) => (
              <AppLink href={href} key={href}>
                {label}
              </AppLink>
            ))}
          </nav>
          <span>© {new Date().getFullYear()} Mindfull</span>
        </div>
      </footer>

      <div
        className={`lb${lightbox ? " on" : ""}`}
        id="lb"
        role="dialog"
        aria-label="Project preview"
        onClick={() => setLightbox(null)}
      >
        <img alt="" src={lightbox?.src || ""} />
        <p>{lightbox?.title || ""}</p>
      </div>
    </>
  );
}
