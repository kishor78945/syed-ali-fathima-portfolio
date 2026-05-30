import ArchiveWindow from "@/components/archive-os/ArchiveWindow";
import Dock from "@/components/archive-os/Dock";

export default function WindowPending({ title }) {
  return (
    <main className="relative flex h-[100dvh] overflow-hidden bg-void-900 p-4 text-moss-50 md:p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_12%,rgba(64,99,86,0.2),transparent_50%),radial-gradient(ellipse_at_86%_80%,rgba(122,155,142,0.08),transparent_55%)]" />
      <ArchiveWindow
        title={title}
        className="relative z-10 w-full"
        contentClassName="flex items-center justify-center pb-28 md:pb-6"
      >
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.24em] text-moss-100/58">
          Select a portfolio route from the dock.
        </p>
      </ArchiveWindow>
      <Dock className="fixed inset-x-4 bottom-4 md:left-1/2 md:right-auto md:-translate-x-1/2" />
    </main>
  );
}
