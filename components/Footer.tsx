import { Logo } from "@/components/Logo";
import { footerFine, mailto, site } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Logo href="/" gradientId="logo-foot" />
          <p className="fine" style={{ marginTop: 10 }}>
            {footerFine}
          </p>
        </div>
        <nav className="flinks" aria-label="Footer">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#how">How it works</a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#services">Services</a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#faq">FAQ</a>
          <a href="/privacy">Privacy</a>
          <a href={mailto}>{site.email}</a>
        </nav>
      </div>
      <div className="wrap" style={{ marginTop: 8 }}>
        <p className="fine">© 2026 {site.name}</p>
      </div>
    </footer>
  );
}
