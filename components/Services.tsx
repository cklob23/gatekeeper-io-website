import { ExternalLink } from "@/components/ExternalLink";
import { aiRollout, audit, type Tier } from "@/lib/site";

function ServiceBlock({
  title,
  desc,
  url,
  tiers,
  addons,
}: {
  title: string;
  desc: string;
  url: string;
  tiers: readonly Tier[];
  addons: readonly string[];
}) {
  return (
    <div className="svc">
      <div className="svc-head">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
      <div className="tiers">
        {tiers.map((tier) => (
          <article
            key={tier.name}
            className={`tier glass${tier.featured ? " feat" : ""}`}
          >
            {tier.featured ? <span className="badge">Recommended</span> : null}
            <div className="tlevel">{tier.level}</div>
            <div className="tname">{tier.name}</div>
            <p className="tdesc">{tier.size}</p>
            <div className="price">
              {tier.price}
              <small>fixed price</small>
            </div>
            <p className="delivery">
              <span className="mono">Delivery:</span> {tier.days}
            </p>
            <ul>
              {tier.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ExternalLink
              href={url}
              className={`btn ${tier.featured ? "btn-primary" : "btn-ghost"}`}
            >
              Book on Upwork
            </ExternalLink>
          </article>
        ))}
      </div>
      <div className="addons">
        <span className="addons-label mono">Optional add-ons on Upwork</span>
        <ul>
          {addons.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Services</p>
          <h2>Two services, fixed prices</h2>
          <p className="lead">
            Pick a tier and book it on Upwork. Tiers, prices and delivery times
            match my Upwork listings.
          </p>
        </div>
        <ServiceBlock
          title={audit.title}
          desc={audit.desc}
          url={audit.url}
          tiers={audit.tiers}
          addons={audit.addons}
        />
        <ServiceBlock
          title={aiRollout.title}
          desc={aiRollout.desc}
          url={aiRollout.url}
          tiers={aiRollout.tiers}
          addons={aiRollout.addons}
        />
      </div>
    </section>
  );
}
