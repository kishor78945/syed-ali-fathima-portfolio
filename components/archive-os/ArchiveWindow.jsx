"use client";

import { useRouter } from "next/navigation";
import clsx from "clsx";

export default function ArchiveWindow({
  children,
  className,
  contentClassName,
  onClose,
  title
}) {
  const router = useRouter();

  const closeWindow = () => {
    if (onClose) {
      onClose();
      return;
    }
    router.push("/home");
  };

  return (
    <section
      className={clsx(
        "flex min-h-0 flex-1 flex-col overflow-hidden border border-moss-50/20 bg-void-900/78 text-moss-50/90",
        className
      )}
    >
      <div className="flex h-10 max-h-10 shrink-0 items-center justify-between border-b border-moss-50/14 px-4">
        <p className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-moss-100/56">
          {title}
        </p>
        <button
          type="button"
          onClick={closeWindow}
          className="ml-4 inline-flex h-7 items-center border border-moss-50/18 px-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-moss-100/58 transition hover:border-moss-50/38 hover:text-moss-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-moss-50/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void-900 motion-reduce:transition-none"
          aria-label="Close window and return home"
        >
          Close
        </button>
      </div>
      <div
        className={clsx(
          "min-h-0 flex-1 overflow-hidden p-6",
          contentClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
