"use client";

import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { SirahEvent, SirahPeriod } from "@/types/sirah";

// Fix untuk leaflet icons di Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface MapComponentProps {
  events: SirahEvent[];
  selectedEvent: SirahEvent | null;
  onSelectEvent: (event: SirahEvent) => void;
  showHijrahRoute?: boolean;
  isDetailOpen?: boolean;
}

const PERIOD_COLORS: Record<SirahPeriod, string> = {
  Mekah: "#10B981", // Hijau Zamrud
  Hijrah: "#F59E0B", // Kuning Emas
  Madinah: "#3B82F6", // Biru Safir
  "Khulafaur Rasyidin": "#8B5CF6", // Ungu Royal
};

// Rute geografis perjalanan Hijrah (Mekah -> Gua Tsur -> Jalur Pesisir Laut Merah -> Quba -> Madinah)
const HIJRAH_ROUTE_COORDINATES: [number, number][] = [
  [21.4225, 39.8262], // Mekah
  [21.3772, 39.8497], // Gua Tsur
  [21.9333, 39.3500], // Wilayah Usfan
  [22.3333, 39.1500], // Wilayah Qudaid
  [22.8000, 39.0500], // Wilayah Al-Kharrar
  [23.9500, 39.3000], // Lembah Aqiq
  [24.4392, 39.6173], // Masjid Quba
  [24.4672, 39.6111], // Madinah
];

const DEFAULT_CENTER: [number, number] = [25.8, 40.5];
const DEFAULT_ZOOM = 5;

function createCustomPinIcon(period: SirahPeriod, isSelected: boolean): L.DivIcon {
  const color = PERIOD_COLORS[period] || "#10B981";
  const size = isSelected ? 38 : 30;

  return L.divIcon({
    className: "custom-sirah-pin",
    html: `
      <div style="
        position: relative;
        width: ${size}px;
        height: ${size}px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.25s ease;
      ">
        ${
          isSelected
            ? `<span style="
                position: absolute;
                width: ${size + 12}px;
                height: ${size + 12}px;
                border-radius: 9999px;
                background-color: ${color};
                opacity: 0.35;
                animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
              "></span>`
            : ""
        }
        <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" stroke="#FFFFFF" stroke-width="2" style="filter: drop-shadow(0 3px 4px rgba(0,0,0,0.35));">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 4],
  });
}

// Component untuk render marker dengan access ke map
function EventMarker({
  event,
  isSelected,
  onSelectEvent,
}: {
  event: SirahEvent;
  isSelected: boolean;
  onSelectEvent: (event: SirahEvent) => void;
}) {
  const map = useMap();

  return (
    <Marker
      position={event.coordinates}
      icon={createCustomPinIcon(event.period, isSelected)}
      eventHandlers={{
        click: () => onSelectEvent(event),
      }}
    >
      <Popup>
        <div className="min-w-[180px] p-0.5 font-sans">
          <span
            className="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold text-white mb-1"
            style={{ backgroundColor: PERIOD_COLORS[event.period] }}
          >
            {event.period} • {event.yearHijri}
          </span>
          <h4 className="text-sm font-bold text-slate-800 leading-snug">
            {event.title}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {event.locationName}
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              map.closePopup();
              onSelectEvent(event);
            }}
            className="mt-2 w-full rounded bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-700 transition cursor-pointer"
          >
            Buka Materi Pedagogis
          </button>
        </div>
      </Popup>
    </Marker>
  );
}

function MapCameraController({
  selectedEvent,
  events,
  isDetailOpen,
}: {
  selectedEvent: SirahEvent | null;
  events: SirahEvent[];
  isDetailOpen?: boolean;
}) {
  const map = useMap();

  // ResizeObserver untuk handle resize kontainer peta
  useEffect(() => {
    const container = map.getContainer();
    if (!container) return;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, [map]);

  // Handle camera movement dengan offset untuk center saat panel terbuka
  useEffect(() => {
    map.invalidateSize({ animate: false });

    if (selectedEvent) {
      const targetZoom = 7;
      const targetPoint = map.project(selectedEvent.coordinates, targetZoom);

      // Geser titik pusat kamera +210px ke kanan saat panel kanan (420px) terbuka di desktop,
      // sehingga pin tampil tepat di tengah ruang peta sebelah kiri. Jika panel tertutup, offset = 0 (tengah layar penuh).
      const offsetX = isDetailOpen && window.innerWidth >= 640 ? 210 : 0;
      const adjustedPoint = L.point(targetPoint.x + offsetX, targetPoint.y);
      const adjustedLatLng = map.unproject(adjustedPoint, targetZoom);

      map.flyTo(adjustedLatLng, targetZoom, {
        animate: true,
        duration: 1.0,
      });
    } else if (events.length > 0) {
      const bounds = L.latLngBounds(events.map((ev) => ev.coordinates));
      map.fitBounds(bounds, {
        padding: [60, 60],
        maxZoom: 6,
        animate: true,
      });
    }
  }, [selectedEvent, isDetailOpen, events, map]);

  return null;
}

export default function MapComponent({
  events,
  selectedEvent,
  onSelectEvent,
  showHijrahRoute = true,
  isDetailOpen = false,
}: MapComponentProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapCameraController 
          selectedEvent={selectedEvent} 
          events={events}
          isDetailOpen={isDetailOpen}
        />

        {showHijrahRoute && (
          <Polyline
            positions={HIJRAH_ROUTE_COORDINATES}
            pathOptions={{
              color: "#F59E0B",
              weight: 3.5,
              dashArray: "8, 8",
              opacity: 0.85,
            }}
          />
        )}

        {events.map((event) => {
          const isSelected = selectedEvent?.id === event.id;
          return (
            <EventMarker
              key={event.id}
              event={event}
              isSelected={isSelected}
              onSelectEvent={onSelectEvent}
            />
          );
        })}
      </MapContainer>

      {/* Legenda Fase Sejarah */}
      <div className="absolute bottom-4 left-4 z-[400] rounded-lg bg-white/95 p-3 shadow-md backdrop-blur-sm border border-slate-200 text-xs">
        <p className="font-semibold text-slate-700 mb-2">Fase Sejarah Islam</p>
        <div className="space-y-1.5">
          {(Object.keys(PERIOD_COLORS) as SirahPeriod[]).map((period) => (
            <div key={period} className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full inline-block shrink-0"
                style={{ backgroundColor: PERIOD_COLORS[period] }}
              />
              <span className="text-slate-600">{period}</span>
            </div>
          ))}
          {showHijrahRoute && (
            <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
              <span className="w-4 border-t-2 border-dashed border-amber-500 inline-block shrink-0" />
              <span className="text-slate-600">Jalur Rute Hijrah</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}