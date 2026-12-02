"use client";

import { useEffect, useState } from "react";

type NavLink = { href: string; label: string };

export function SiteNav({ links }: { links: NavLink[] }) {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  // Highlight whichever section is currently in the top part of the viewport.
  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    `text-sm transition-colors hover:text-ink ${
      active === href ? "text-ink font-medium underline decoration-accent decoration-2 underline-offset-8" : "text-muted"
    }`;

  return (
    <header className="intro-drop sticky top-0 z-20 border-b border-line bg-surface/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a href="#top" className="text-sm font-semibold tracking-tight">
          Fanuel Wara<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className={linkClass(link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="rounded-md border border-line px-3 py-1.5 text-sm text-muted md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-surface px-6 py-4 md:hidden"
        >
          <ul className="grid gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={linkClass(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
