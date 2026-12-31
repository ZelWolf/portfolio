"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { navigation } from "../content/portfolio";
import { Icon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

export function Navigation({
  isContactPage = false,
}: {
  isContactPage?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      let current = "";
      for (const { id } of navigation) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 170) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest(".site-header"))
        setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header className="site-header">
      <nav className="nav-inner shell" aria-label="Main navigation">
        <Link href="/" className="wordmark" aria-label="Ananay Chaudhry, home">
          ac<span>.</span>
          <span className="wordmark-note">
            ENGINEERING
            <br />& OTHER INTERESTS
          </span>
        </Link>
        <div
          id="navigation-links"
          className={`nav-links ${open ? "is-open" : ""}`}
        >
          {navigation.map(({ id, label }) => (
            <Link
              key={id}
              href={isContactPage ? `/#${id}` : `#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="nav-contact"
            aria-current={isContactPage ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            Contact <Icon name="arrow" size={13} />
          </Link>
        </div>
        <div className="nav-controls">
          <ThemeToggle />
          <button
            ref={toggle}
            type="button"
            className={`menu-toggle ${open ? "is-open" : ""}`}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="navigation-links"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}

export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.04 },
    );
    document
      .querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((element) => {
        if (element.getBoundingClientRect().top > window.innerHeight)
          element.classList.add("will-reveal");
        observer.observe(element);
      });
    return () => observer.disconnect();
  }, []);
  return null;
}
