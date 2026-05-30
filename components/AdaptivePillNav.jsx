"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import clsx from "clsx";

export const NAV_ITEMS = [
  { href: "/home", keyHint: "H", label: "Home" },
  { href: "/archives", keyHint: "A", label: "Archives" },
  { href: "/profile", keyHint: "P", label: "Profile" },
  { href: "/skills", keyHint: "S", label: "Skills" },
  { href: "/contact", keyHint: "C", label: "Contact" }
];

function isTypingTarget(target) {
  const tag = target?.tagName?.toLowerCase();
  return (
    tag === "input" ||
    tag === "textarea" ||
    tag === "select" ||
    target?.isContentEditable
  );
}

// Single top-aligned guild bar. Replaces the previous pill + bottom tray
// across all post-landing pages (Home / Archives / Profile / Skills /
// Contact). Landing does not render this component.
export default function AdaptivePillNav({ mobileClassName }) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      if (isTypingTarget(event.target)) return;

      const item = NAV_ITEMS.find(
        (entry) => entry.keyHint.toLowerCase() === event.key.toLowerCase()
      );

      if (item) {
        event.preventDefault();
        router.push(item.href);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <nav
      aria-label="Primary navigation"
      className={clsx("guild-nav", mobileClassName)}
    >
      <Link
        className="guild-nav__brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807]"
        href="/home"
      >
        <span>Syed Ali Fathima</span>
        <span aria-hidden="true" className="guild-nav__brand-sub">
          · Atelier
        </span>
      </Link>

      <ul className="guild-nav__list">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);

          return (
            <li key={item.href}>
              <Link
                aria-current={active ? "page" : undefined}
                aria-keyshortcuts={item.keyHint}
                className="guild-nav__link focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807]"
                data-active={active ? "true" : undefined}
                href={item.href}
              >
                <span aria-hidden="true" className="guild-nav__key">
                  [{item.keyHint}]
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
