"use client";

import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import sirahData from "@/data/sirahData.json";
import { SirahEvent, SirahPeriod } from "@/types/sirah";

const MapComponent = dynamic(
  () => import("@/components/MapComponent"),
  { ssr: false, loading: () => <div className="flex items-center justify-center h-full bg-slate-100">Memuat Peta...</div> }
);

const PERIODS: SirahPeriod[] = [
  "Mekah",
  "Hijrah",
  "Madinah",
  "Khulafaur Rasyidin",
];

const PERIOD_COLORS: Record<SirahPeriod, string> = {
  Mekah: "#10B981",
  Hijrah: "#F59E0B",
  Madinah: "#3B82F6",
  "Khulafaur Rasyidin": "#8B5CF6",
};

export default function Home() {
  const [selectedPeriod, setSelectedPeriod] = useState<SirahPeriod | "Semua">(
    "Semua"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<SirahEvent | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Filter events berdasarkan periode dan search query
  const filteredEvents = useMemo(() => {
    return (sirahData as SirahEvent[]).filter((event) => {
      const matchesPeriod =
        selectedPeriod === "Semua" || event.period === selectedPeriod;
      const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.locationName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesPeriod && matchesSearch;
    });
  }, [selectedPeriod, searchQuery]);

  // Urutkan events berdasarkan order
  const sortedEvents = useMemo(() => {
    return [...filteredEvents].sort((a, b) => a.order - b.order);
  }, [filteredEvents]);

  const handleSelectEvent = (event: SirahEvent) => {
    setSelectedEvent(event);
    setIsDetailOpen(true);
  };

  const handleTimelineCardClick = (event: SirahEvent) => {
    handleSelectEvent(event);
  };

  return (
    <div className="relative w-full max-w-[100vw] h-screen overflow-hidden flex flex-col bg-slate-50">
      {/* Header dengan Pencarian & Filter */}
      <header className="relative flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white border-b border-slate-200 shadow-sm z-[1002]">
        {/* Sisi Kiri - Branding */}
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            SirahMap PGSD
          </h1>
          <p className="text-xs text-slate-500">
            Peta Interaktif Sirah Nabawiyah & Khulafaur Rasyidin
          </p>
        </div>

        {/* Sisi Kanan - Pencarian, Filter, & Tombol Kuis */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari peristiwa atau lokasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-56 pl-10 pr-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedPeriod("Semua");
                setSelectedEvent(null);
              }}
              className={`px-3 py-2 rounded-full text-xs font-medium transition ${
                selectedPeriod === "Semua"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Semua
            </button>
            {PERIODS.map((period) => (
              <button
                key={period}
                onClick={() => {
                  setSelectedPeriod(period);
                  setSelectedEvent(null);
                }}
                className={`px-3 py-2 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
                  selectedPeriod === period
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: PERIOD_COLORS[period] }}
                />
                {period}
              </button>
            ))}
          </div>

          {/* Tombol Kuis */}
          <a
            href="/kuis"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
          >
            Mulai Kuis
          </a>
        </div>
      </header>

      {/* Main Content - Full Width Map */}
      <div className="flex-1 flex overflow-hidden w-full max-w-full min-w-0">
        {/* Full Width Map Area */}
        <div className="flex-1 flex flex-col relative w-full max-w-full min-w-0 overflow-hidden">
          <div className="flex-1 relative w-full max-w-full min-w-0 overflow-hidden">
            <MapComponent
              events={filteredEvents}
              selectedEvent={selectedEvent}
              onSelectEvent={handleSelectEvent}
              showHijrahRoute={true}
              isDetailOpen={isDetailOpen}
            />
          </div>

          {/* Bottom Timeline */}
          <div className="bg-white border-t border-slate-200 shadow-lg w-full max-w-full min-w-0 overflow-hidden">
            <div className="px-4 py-3 overflow-x-auto timeline-scroll">
              {sortedEvents.length > 0 ? (
                <div className="flex gap-3 pb-2 min-w-min">
                  {sortedEvents.map((event) => (
                    <div
                      key={event.id}
                      onClick={() => handleTimelineCardClick(event)}
                      className={`flex-shrink-0 w-56 p-3 rounded-lg border-2 cursor-pointer transition ${
                        selectedEvent?.id === event.id
                          ? "border-slate-900 bg-blue-50 shadow-md"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div
                        className="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold text-white mb-1"
                        style={{ backgroundColor: PERIOD_COLORS[event.period] }}
                      >
                        {event.yearHijri}
                      </div>
                      <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 leading-tight">
                        {event.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                        📍 {event.locationName}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center py-6">
                  <div className="text-center bg-slate-50 rounded-lg px-6 py-4 border border-slate-200">
                    <p className="text-sm text-slate-600 mb-3">
                      Tidak ada peristiwa yang cocok dengan filter atau kata kunci pencarian.
                    </p>
                    <button
                      onClick={() => {
                        setSelectedPeriod("Semua");
                        setSearchQuery("");
                        setSelectedEvent(null);
                      }}
                      className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-700 transition"
                    >
                      Reset Filter
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Detail Panel as Floating Drawer */}
        {isDetailOpen && selectedEvent && (
          <div className="fixed top-[68px] right-0 h-[calc(100vh-68px)] w-full sm:w-[420px] z-[1001] bg-white shadow-2xl border-l border-slate-200 flex flex-col">
            {/* Close Button */}
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between flex-shrink-0">
              <h2 className="text-lg font-bold text-slate-900">Detail Peristiwa</h2>
              <button
                onClick={() => setIsDetailOpen(false)}
                className="p-1 hover:bg-slate-100 rounded-lg transition"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Badge Periode & Tahun */}
              <div className="flex gap-2 flex-wrap">
                <span
                  className="inline-block rounded-full px-3 py-1 text-xs font-semibold text-white"
                  style={{ backgroundColor: PERIOD_COLORS[selectedEvent.period] }}
                >
                  {selectedEvent.period}
                </span>
                <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-700">
                  {selectedEvent.yearHijri}
                </span>
                <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-700">
                  {selectedEvent.yearGregorian}
                </span>
              </div>

              {/* Judul & Lokasi */}
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {selectedEvent.title}
                </h3>
                <p className="text-sm text-slate-600 flex items-center gap-2">
                  <span>📍</span>
                  {selectedEvent.locationName}
                </p>
              </div>

              {/* Ringkasan Sejarah */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2">
                  Ringkasan Sejarah
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedEvent.summary}
                </p>
              </div>

              {/* Tokoh Kunci */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2">
                  Tokoh Kunci
                </h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  {selectedEvent.keyFigures.map((figure, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      {figure}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pedagogis PGSD */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-3">
                <h4 className="text-sm font-bold text-blue-900 mb-3">
                  💡 Hikmah untuk Siswa SD
                </h4>
                <div className="space-y-3">
                  {/* Nilai Karakter */}
                  <div>
                    <p className="text-xs font-semibold text-blue-900 uppercase mb-1">
                      Nilai Karakter Utama
                    </p>
                    <p className="text-sm text-blue-800">
                      {selectedEvent.pgsdPedagogy.characterValue}
                    </p>
                  </div>

                  {/* Analogi untuk SD */}
                  <div>
                    <p className="text-xs font-semibold text-blue-900 uppercase mb-1">
                      Analogi Sederhana
                    </p>
                    <p className="text-sm text-blue-800">
                      {selectedEvent.pgsdPedagogy.sdAnalogy}
                    </p>
                  </div>

                  {/* Pertanyaan Pemantik */}
                  <div>
                    <p className="text-xs font-semibold text-blue-900 uppercase mb-1">
                      Pertanyaan Pemantik Diskusi
                    </p>
                    <p className="text-sm text-blue-800 italic">
                      "{selectedEvent.pgsdPedagogy.discussionPrompt}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Button ke Halaman Kuis */}
              <div className="pt-2">
                <a
                  href="/kuis"
                  className="block w-full bg-slate-900 text-white text-center py-2.5 rounded-lg font-semibold hover:bg-slate-800 transition"
                >
                  Ke Halaman Evaluasi
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
