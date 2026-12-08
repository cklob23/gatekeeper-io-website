import { site } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    email: site.email,
    description: site.description,
    founder: {
      "@type": "Person",
      name: site.engineer,
    },
    serviceType: [
      "Microsoft 365 security audit",
      "Entra ID security",
      "Safe AI rollout for Copilot and Claude",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
