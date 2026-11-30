"use client";

import dynamic from "next/dynamic";

const CampusMapClient = dynamic(() => import("./campus-map-client"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[600px] items-center justify-center rounded-lg border border-line bg-paper text-sm text-ink-soft">
      Loading interactive campus map…
    </div>
  ),
});

export function CampusMapLoader() {
  return <CampusMapClient />;
}
