"use client";

import * as React from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import Link from "next/link";
import { ArrowUpRight, Navigation, Search } from "lucide-react";
import "leaflet/dist/leaflet.css";
import {
  CAMPUS_CENTRE,
  CAMPUS_PINS,
  CAMPUS_ZOOM,
  PIN_TYPE_LABELS,
  type CampusPin,
  type CampusPinType,
} from "@/data/campus-map";
import { cn } from "@/lib/utils";

function pinIcon(pin: CampusPin, selected: boolean) {
  const width = 96;
  const height = 44;
  const label = pin.name
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  // No box, no background: just readable text sitting directly on the map.
  return L.divIcon({
    className: "",
    html: `<div style="width:${width}px;text-align:center;color:${selected ? "#facc15" : "#ffffff"};font:600 10px/1.2 Arial,sans-serif;text-shadow:0 1px 3px rgba(0,0,0,.95),0 0 6px rgba(0,0,0,.75);white-space:normal;overflow-wrap:break-word;pointer-events:none;padding:2px 0;">${label}</div>`,
    iconSize: [width, height],
    iconAnchor: [width / 2, height / 2],
    popupAnchor: [0, -height / 2],
  });
}

function FlyToSelected({ pin }: { pin: CampusPin | null }) {
  const map = useMap();
  React.useEffect(() => {
    if (pin) map.flyTo([pin.lat, pin.lng], 17, { duration: 1 });
  }, [pin, map]);
  return null;
}

type Layer = "osm" | "satellite" | "google";

export default function CampusMapClient() {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState("");
  const [typeFilter, setTypeFilter] = React.useState<CampusPinType | "all">("all");
  const [layer, setLayer] = React.useState<Layer>("osm");

  const visiblePins = CAMPUS_PINS.filter((pin) => {
    const matchesText = `${pin.name} ${pin.shortName} ${pin.detail}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesType = typeFilter === "all" || pin.type === typeFilter;
    return matchesText && matchesType;
  });
  const selected = CAMPUS_PINS.find((pin) => pin.id === selectedId) ?? null;

  return (
    <div className="isolate overflow-hidden rounded-lg border border-line bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-line p-3">
        <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-line px-3 py-2 focus-within:border-brand">
          <Search aria-hidden="true" size={16} className="text-ink-soft" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search campus locations"
            placeholder="Search a department, office or facility…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-soft"
          />
        </label>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTypeFilter("all")}
            aria-pressed={typeFilter === "all"}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              typeFilter === "all"
                ? "border-brand bg-brand text-white"
                : "border-line text-ink-soft hover:border-brand hover:text-brand"
            )}
          >
            All ({CAMPUS_PINS.length})
          </button>
          {(Object.keys(PIN_TYPE_LABELS) as CampusPinType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTypeFilter(type)}
              aria-pressed={typeFilter === type}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                typeFilter === type
                  ? "border-brand bg-brand text-white"
                  : "border-line text-ink-soft hover:border-brand hover:text-brand"
              )}
            >
              {PIN_TYPE_LABELS[type]}
            </button>
          ))}
        </div>

        <div className="flex gap-1 rounded-lg bg-paper p-1">
          {(["osm", "satellite", "google"] as Layer[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setLayer(value)}
              aria-pressed={layer === value}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                layer === value ? "bg-brand text-white" : "text-ink-soft hover:text-brand"
              )}
            >
              {value === "osm" ? "Map" : value === "satellite" ? "Satellite" : "Google (Live)"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 bg-paper px-4 py-2">
        <p className="text-xs text-ink-soft">
          Showing {visiblePins.length} of {CAMPUS_PINS.length} mapped locations · coordinates
          supplied by the UoS team
        </p>
        <p className="hidden text-xs text-ink-soft sm:block">
          {layer === "google"
            ? "Live Google Maps view — switch to Map or Satellite for labelled pins"
            : "Click a label for details and directions"}
        </p>
      </div>

      {layer === "google" ? (
        <iframe
          title="Live Google Map of University of Swat"
          src={`https://www.google.com/maps?q=${CAMPUS_CENTRE[0]},${CAMPUS_CENTRE[1]}&z=16&output=embed`}
          className="h-[280px] w-full border-0 sm:h-[320px] lg:h-[360px]"
          loading="lazy"
        />
      ) : (
        <MapContainer
          center={CAMPUS_CENTRE}
          zoom={CAMPUS_ZOOM}
          scrollWheelZoom={false}
          className="h-[280px] w-full sm:h-[320px] lg:h-[360px]"
        >
          {layer === "osm" ? (
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          ) : (
            <TileLayer
              attribution="Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics"
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          )}

          <FlyToSelected pin={selected} />

          {visiblePins.map((pin) => (
            <Marker
              key={pin.id}
              position={[pin.lat, pin.lng]}
              icon={pinIcon(pin, selectedId === pin.id)}
              eventHandlers={{ click: () => setSelectedId(pin.id) }}
            >
              <Popup>
                <div className="min-w-[190px] p-1 font-sans">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#74201e]">
                    {PIN_TYPE_LABELS[pin.type].replace(/s$/, "")}
                  </p>
                  <h4 className="mt-1 text-sm font-semibold text-[#1a1a1a]">{pin.name}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b4f58]">{pin.detail}</p>
                  {pin.phone && (
                    <p className="mt-2 text-xs font-medium text-[#1f3624]">{pin.phone}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {pin.href && (
                      <Link
                        href={pin.href}
                        className="inline-flex items-center gap-1 rounded bg-[#74201e] px-2 py-1 text-xs font-medium text-white"
                      >
                        Details <ArrowUpRight size={12} />
                      </Link>
                    )}
                    <a
                      href={`https://www.google.com/maps?q=${pin.lat},${pin.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded border border-[#e7e5df] px-2 py-1 text-xs font-medium text-[#1a1a1a]"
                    >
                      <Navigation size={12} /> Directions
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  );
}
