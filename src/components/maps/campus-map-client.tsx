"use client";

import * as React from "react";

const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.492317375867!2d72.45024156344518!3d34.854573690265056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dc3b368dd6e289%3A0x484dd07c2cd13216!2sAcademic%20Block%20C%2C%20University%20of%20Swat!5e1!3m2!1sen!2s!4v1796388483580!5m2!1sen!2s";

export default function CampusMapClient() {
  return (
    <div className="isolate overflow-hidden rounded-lg border border-line bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-3">
        <div>
          <p className="text-sm font-semibold text-charcoal">Academic Block C</p>
          <p className="text-xs text-ink-soft">University of Swat · Charbagh, Swat</p>
        </div>
        <p className="text-xs text-ink-soft">Google Maps embed</p>
      </div>
      <iframe
        title="Academic Block C, University of Swat on Google Maps"
        src={GOOGLE_MAPS_EMBED}
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-[280px] w-full border-0 sm:h-[320px] lg:h-[450px]"
      />
    </div>
  );
}
