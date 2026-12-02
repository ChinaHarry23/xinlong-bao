"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { githubUrl, resumePath } from "@/lib/bio";

const links = [
  { href: "/work", label: "Work" },
  { href: "/live", label: "Live" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="header-inner">
        <Link href="/" className="logo" aria-label="Xinlong Bao — home" onClick={() => setOpen(false)}>
          <span className="logo-mark" aria-hidden="true">xb</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="primary-navigation" aria-label="Main navigation" className="primary-nav" data-open={open}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a className="nav-extra" href={resumePath} onClick={() => setOpen(false)}>Résumé</a>
          <a className="nav-extra" href={githubUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>GitHub</a>
        </nav>
        <div className="header-tools">
          <a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          <a href={resumePath}>Résumé</a>
        </div>
      </div>
    </header>
  );
}
