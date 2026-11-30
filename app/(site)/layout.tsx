import { organizationJsonLd } from "@/lib/seo";
import { getSettings, setting } from "@/lib/content";
import { currentSite } from "@/lib/site";
import { JsonLd, NavCloser, NavToggle, RevealObserver } from "@/lib/ui";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavLinks } from "../_components/nav-links";

const NAV = [
  { href: "/format", label: "Format" },
  { href: "/seasons", label: "Seasons" },
  { href: "/teams", label: "Teams" },
  { href: "/qualifiers", label: "Qualifiers" },
  { href: "/rules", label: "Rules" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/about", label: "About" },
];

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const site = currentSite();
  const email = setting(await getSettings(site), "contact_email");
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap masthead">
          <Link href="/" className="logo" aria-label="MPCS home">
            <img src="/brand/symbol-dark.svg" alt="" width={34} height={34} />
            <img
              src="/brand/wordmark-dark.svg"
              alt="MPCS"
              width={104}
              height={32}
              className="logo-word"
            />
          </Link>
          <p className="masthead-name">Minecraft PvP Championship Series</p>
          <Link className="header-contact" href="/partners">
            Partner with MPCS
          </Link>
          <NavToggle />
        </div>
        <nav id="site-nav" className="site-nav" aria-label="Main">
          <div className="wrap nav-row">
            <NavLinks items={NAV} />
            <Link href="/teams#register" className="participate-link">
              Participate
            </Link>
          </div>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div className="footer-brand">
            <img
              src="/brand/wordmark-dark.svg"
              alt="MPCS"
              width={292}
              height={72}
            />
            <p>
              The Minecraft PvP Championship Series. Season 1 in development.
            </p>
            {email && <a href={`mailto:${email}`}>{email}</a>}
          </div>
          <div className="footer-index">
            <div>
              <h2 className="footer-h">Competition</h2>
              <ul>
                <li>
                  <Link href="/format">Competition format</Link>
                </li>
                <li>
                  <Link href="/seasons">Seasons</Link>
                </li>
                <li>
                  <Link href="/rules">Rulebook</Link>
                </li>
                <li>
                  <Link href="/hall-of-fame">Hall of Fame</Link>
                </li>
                <li>
                  <Link href="/teams">Teams</Link>
                </li>
                <li>
                  <Link href="/qualifiers">Qualifiers</Link>
                </li>
                <li>
                  <Link href="/teams#register">Participation</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="footer-h">MPCS</h2>
              <ul>
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/news">Announcements</Link>
                </li>
                <li>
                  <Link href="/partners">Partners</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="wrap footer-base">
          <span>
            © {new Date().getFullYear()} Minecraft PvP Championship Series · Not
            affiliated with Mojang or Microsoft.
          </span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </footer>
      <JsonLd data={organizationJsonLd()} />
      <RevealObserver />
      <NavCloser />
    </>
  );
}
