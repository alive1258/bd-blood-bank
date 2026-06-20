"use client";

import React from "react";
import { Users, Radio, ArrowRight, Zap } from "lucide-react";

interface LiveDoctorTickerItem {
  id: string;
  name: string;
  specialty: string;
  chamber: string;
  location: string;
  queueStatus: string;
  isActiveNow: boolean;
}

const SAMPLE_LIVE_DOCTORS: LiveDoctorTickerItem[] = [
  {
    id: "live-1",
    name: "Dr. Mahbub Rahman",
    specialty: "Cardiology",
    chamber: "National Heart Foundation",
    location: "Mirpur",
    queueStatus: "3 Patients in Queue",
    isActiveNow: true,
  },
  {
    id: "live-2",
    name: "Prof. Dr. Nasrin Sultana",
    specialty: "Gynecology",
    chamber: "Labaid Specialized Hospital",
    location: "Dhanmondi",
    queueStatus: "Next Slot: 15 Mins",
    isActiveNow: true,
  },
  {
    id: "live-3",
    name: "Dr. Asif Ahmed",
    specialty: "Neurology",
    chamber: "Popular Diagnostic Center",
    location: "Uttara",
    queueStatus: "5 Patients in Queue",
    isActiveNow: true,
  },
  {
    id: "live-4",
    name: "Dr. Tanzina Khan",
    specialty: "Pediatrics",
    chamber: "Evercare Hospital",
    location: "Bashundhara",
    queueStatus: "Chamber Open Now",
    isActiveNow: true,
  },
];

export default function LiveConsultationTicker() {
  // Double-map the data dataset arrays to construct a completely seamless loop cycle
  const doubleLoopedItems = [...SAMPLE_LIVE_DOCTORS, ...SAMPLE_LIVE_DOCTORS];

  return (
    <div
      className="w-full bg-slate-50 border-b border-slate-200 py-3.5 overflow-hidden select-none relative"
      aria-label="Real-time doctor chamber queue and immediate availability tracking ticker"
    >
      <div className="container flex flex-col lg:flex-row items-start lg:items-center gap-4">
        {/* Fixed Title Tag Node Label */}
        <div className="flex items-center gap-2 shrink-0 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg text-emerald-800 text-xs font-black uppercase tracking-widest">
          <Radio
            size={13}
            className="text-emerald-600 animate-pulse"
            aria-hidden="true"
          />
          <span>Chambers Active Now</span>
        </div>

        {/* The Marquee Stream Track */}
        <div className="w-full overflow-hidden relative mask-linear-gradient">
          <div className="flex gap-6 whitespace-nowrap animate-marquee-slide min-w-full">
            {doubleLoopedItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="inline-flex items-center gap-3.5 bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 shadow-xs hover:border-emerald-300 transition-colors duration-150 shrink-0 group cursor-pointer"
                onClick={() =>
                  alert(
                    `Redirecting directly to the real-time queue management console for ${item.name}`,
                  )
                }
              >
                {/* Indicator Beacon dot */}
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>

                {/* Doctor Identity details */}
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-900 font-extrabold">
                    {item.name}
                  </span>
                  <span className="text-slate-400 font-medium text-[11px]">
                    ({item.specialty})
                  </span>
                </div>

                <span className="w-1 h-1 rounded-full bg-slate-200" />

                {/* Chamber tracking locations */}
                <span className="text-slate-500 font-semibold text-[11px]">
                  {item.chamber}, {item.location}
                </span>

                {/* Live Real-time Status Badge parameters */}
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black uppercase bg-emerald-50 text-emerald-700 border border-emerald-100">
                  <Users size={10} />
                  {item.queueStatus}
                </span>

                {/* Quick Join Instant Navigation Prompt Arrow */}
                <span className="text-slate-300 group-hover:text-emerald-600 transition-colors pl-1">
                  <ArrowRight
                    size={12}
                    className="transform group-hover:translate-x-0.5 transition-transform"
                  />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Rapid Immediate Digital Consult Bypass CTA Link */}
        <button
          type="button"
          onClick={() =>
            alert(
              "Initiating express remote video consultation intake matching flow...",
            )
          }
          className="hidden xl:inline-flex items-center gap-1.5 shrink-0 px-3 py-1 text-slate-900 font-black text-xs uppercase tracking-wider bg-white border border-slate-200 hover:border-slate-900 rounded-lg transition-colors cursor-pointer outline-hidden"
        >
          <Zap size={12} className="text-amber-500 fill-amber-500" />
          <span>Instant Video Match</span>
        </button>
      </div>
    </div>
  );
}
