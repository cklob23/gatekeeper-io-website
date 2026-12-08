"use client";

import { Logo } from "@/components/Logo";

function closeMenu() {
  const el = document.getElementById("mt") as HTMLInputElement | null;
  if (el) el.checked = false;
}

export function Header() {
  return (
    <header className="nav" id="top">
      <div className="wrap">
        <Logo href="/" gradientId="logo-nav" />
        <input type="checkbox" id="mt" className="mt" aria-label="Open menu" />
        <label htmlFor="mt" className="burger" aria-hidden="true">
          <i />
          <i />
          <i />
        </label>
        <nav className="links" aria-label="Main">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#how" onClick={closeMenu}>
            How it works
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#services" onClick={closeMenu}>
            Services
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#faq" onClick={closeMenu}>
            FAQ
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="btn btn-primary btn-nav" href="/#services">
          See services
        </a>
      </div>
    </header>
  );
}
