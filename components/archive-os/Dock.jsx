"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const DOCK_ITEMS = [
  { href: "/archives", icon: "A", label: "Archives" },
  { href: "/profile", icon: "P", label: "Profile" },
  { href: "/skills", icon: "S", label: "Skills" },
  { href: "/contact", icon: "C", label: "Contact" }
];

export default function Dock({ className }) {
  const pathname = usePathname();

  return (
    <nav
      className={clsx(
        "z-40 font-mono uppercase tracking-[0.16em]",
        className
      )}
      aria-label="Archive OS navigation"
    >
      <ul className="grid grid-cols-4 gap-2 border border-moss-50/16 bg-void-900/88 p-2 backdrop-blur-md md:inline-grid md:w-auto">
        {DOCK_ITEMS.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "group flex min-h-12 flex-col items-center justify-center gap-1 border border-transparent px-3 py-2 text-center text-[9px] text-moss-100/62 transition hover:border-moss-50/20 hover:text-moss-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-moss-50/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void-900 md:min-w-24 motion-reduce:transition-none",
                  active && "border-moss-50/24 bg-moss-900/36 text-moss-50"
                )}
              >
                <span className="grid h-5 w-5 place-items-center border border-moss-50/20 text-[10px] leading-none text-moss-50/72 group-hover:border-moss-50/36">
                  {item.icon}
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
