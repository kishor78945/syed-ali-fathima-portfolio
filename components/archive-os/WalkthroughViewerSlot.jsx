"use client";

import dynamic from "next/dynamic";

const ResidentialWalkthroughViewer = dynamic(
  () => import("@/components/archive-os/ResidentialWalkthroughViewer"),
  {
    ssr: false,
    loading: () => (
      <div className="walkthrough-viewer grid min-h-[22rem] place-items-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B9B09D]">
          Loading walkthrough viewer
        </p>
      </div>
    )
  }
);

export default function WalkthroughViewerSlot({ className = "", modelUrl, title }) {
  return (
    <ResidentialWalkthroughViewer
      className={className}
      modelUrl={modelUrl}
      title={title}
    />
  );
}
