import { aiRollout, audit, faq, site, type Tier } from "@/lib/site";

function usdAmount(price: string) {
  return price.replace(/[$,]/g, "");
}

function offersFromTiers(tiers: readonly Tier[]) {
  const offers = tiers.map((tier) => ({
    "@type": "Offer",
    name: `${tier.level}: ${tier.name}`,
    price: usdAmount(tier.price),
    priceCurrency: "USD",
  }));
  const amounts = offers.map((offer) => Number(offer.price));
  return {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: String(Math.min(...amounts)),
    highPrice: String(Math.max(...amounts)),
    offerCount: offers.length,
    offers,
  };
}

export function JsonLd() {
  const orgId = `${site.url}/#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": orgId,
        name: site.name,
        url: site.url,
        email: site.email,
        logo: `${site.url}/icon.svg`,
        image: `${site.url}/opengraph-image`,
        description: site.description,
        founder: {
          "@type": "Person",
          name: site.engineer,
        },
        areaServed: { "@type": "State", "name": "Georgia" },
        knowsAbout: [
          "Microsoft 365 security",
          "Entra ID",
          "Conditional Access",
          "Microsoft 365 Copilot",
          "Claude for Microsoft 365",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": orgId },
        inLanguage: "en-US",
      },
      {
        "@type": "Service",
        "@id": `${site.url}/#m365-security-audit`,
        name: audit.title,
        serviceType: "Microsoft 365 security audit",
        provider: { "@id": orgId },
        url: `${site.url}/#services`,
        offers: offersFromTiers(audit.tiers),
      },
      {
        "@type": "Service",
        "@id": `${site.url}/#safe-ai-rollout`,
        name: aiRollout.title,
        serviceType: "AI rollout readiness and pilot planning",
        provider: { "@id": orgId },
        url: `${site.url}/#services`,
        offers: offersFromTiers(aiRollout.tiers),
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
