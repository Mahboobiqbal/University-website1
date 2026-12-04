"use client";

import dynamic from "next/dynamic";

const CampusMapClient = dynamic(() => import("./campus-map-client"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[280px] items-center justify-center rounded-lg border border-line bg-paper text-sm text-ink-soft sm:h-[320px] lg:h-[360px]">
      Loading interactive campus map…
    </div>
  ),
});

export function CampusMapLoader() {
  return <CampusMapClient />;
}
