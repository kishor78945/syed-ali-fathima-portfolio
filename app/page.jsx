"use client";

import { useCallback } from "react";
import Landing from "@/components/Landing";

const TARGET_ROUTES = {
  contact: "/contact",
  profile: "/profile",
  projects: "/archives",
  skills: "/skills"
};

export default function Page() {
  const handleEnter = useCallback(
    (target = null) => {
      window.location.assign(TARGET_ROUTES[target] ?? "/home");
    },
    []
  );

  return <Landing onEnter={handleEnter} />;
}
