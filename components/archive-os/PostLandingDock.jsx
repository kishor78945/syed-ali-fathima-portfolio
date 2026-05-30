"use client";

import AdaptivePillNav, { NAV_ITEMS } from "@/components/AdaptivePillNav";

export const DOCK_ITEMS = NAV_ITEMS;

export default function PostLandingDock({ className }) {
  return <AdaptivePillNav mobileClassName={className} />;
}
