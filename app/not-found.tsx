import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <article className="legal">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>This gate does not open here</h1>
        <p>That page is missing. Head back to the GatekeeperIO home page.</p>
        <p>
          <Link className="btn btn-primary" href="/">
            Back to home
          </Link>
        </p>
      </div>
    </article>
  );
}
