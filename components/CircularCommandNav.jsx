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

/* Quiet top-right portfolio header navigation (desktop only).
   No modal, no overlay, no blur of the page. */
export default function CircularCommandNav() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onKey = (event) => {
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

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed right-6 top-5 z-50 hidden md:block lg:right-8 lg:top-6"
    >
      <ul className="flex items-center gap-1 rounded-md border border-[rgba(143,175,145,0.28)] bg-[#0B1410]/70 px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-keyshortcuts={item.keyHint}
                className={clsx(
                  "relative flex items-center gap-1.5 rounded-sm px-3 py-1.5 outline-none transition-colors duration-200 focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807] motion-reduce:transition-none",
                  active
                    ? "text-[#F3EBDD]"
                    : "text-[#9FA99A] hover:text-[#E8E2D4]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={clsx(
                    active ? "text-[#C0A66A]" : "text-[#C0A66A]/55"
                  )}
                >
                  [{item.keyHint}]
                </span>
                <span>{item.label}</span>
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-px h-px bg-[#C0A66A] shadow-[0_0_10px_rgba(192,166,106,0.55)]"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
