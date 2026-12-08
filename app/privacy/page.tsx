import type { Metadata } from "next";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} handles information on this marketing site.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="legal">
      <div className="wrap">
        <p className="eyebrow">Legal</p>
        <h1>Privacy</h1>
        <p>
          {site.name} is an independent Microsoft 365 identity and security
          practice run by {site.engineer}. This website is a static marketing
          site. It does not have user accounts, and it does not run a contact
          form backend.
        </p>
        <p>
          If you email {site.email}, that message is handled as ordinary
          business correspondence. If you book work through Upwork, payment and
          project communication follow Upwork&apos;s terms and privacy policy.
        </p>
        <p>
          Hosting providers may collect standard request logs such as IP
          address, user agent, and pages requested. This site does not add a
          separate analytics or advertising tracker of its own.
        </p>
        <p>
          Questions: <a href={mailto}>{site.email}</a>.
        </p>
      </div>
    </article>
  );
}
