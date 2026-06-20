"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  MapPin,
  Stethoscope,
  SlidersHorizontal,
  HelpCircle,
} from "lucide-react";

// 1. Definition matrices for the 64 districts grouping structure
const BANGLADESH_GEO_DATA: Record<string, string[]> = {
  Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Tangail", "Faridpur"],
  Rajshahi: ["Sirajganj", "Bogura", "Rajshahi", "Pabna", "Naogaon"],
  Chittagong: ["Chittagong", "Cox's Bazar", "Comilla", "Feni", "Rangamati"],
  Khulna: ["Khulna", "Jessore", "Satkhira", "Kushtia", "Bagerhat"],
};

const SPECIALTIES = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Gynecology",
  "Orthopedics",
  "Dermatology",
];

export default function DoctorSearchHeader() {
  // Core Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [isFiltersActive, setIsFiltersActive] = useState(false);

  // Dynamic tracking to update available districts based on selected division
  const availableDistricts = useMemo(() => {
    if (!selectedDivision) return [];
    return BANGLADESH_GEO_DATA[selectedDivision] || [];
  }, [selectedDivision]);

  // Reset district if it doesn't belong to the newly chosen division
  const handleDivisionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDivision(e.target.value);
    setSelectedDistrict(""); // Reset downstream parameter
  };

  return (
    <div className="w-full bg-white text-slate-900 pt-12 pb-8 border-b border-slate-200 relative">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 space-y-2">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-slate-900">
            Find & Book Specialist Doctors
          </h1>
          <p className="text-sm sm:text-base text-slate-500 font-medium">
            Search across verified rosters across all 64 districts. Filter by
            specialty, region, or hospital availability instantly.
          </p>
        </div>

        {/* The Master Search & Filter Console Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-4">
          {/* Main Controls Grid Array */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Input 1: Free Text Search (4 Columns) */}
            <div className="col-span-1 md:col-span-4 relative">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search doctor name, hospital, degrees..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all font-medium"
              />
            </div>

            {/* Input 2: Specialty Selector dropdown (3 Columns) */}
            <div className="col-span-1 md:col-span-3 relative">
              <Stethoscope
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={16}
              />
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-semibold focus:outline-hidden cursor-pointer focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all appearance-none"
              >
                <option value="">All Specialties</option>
                {SPECIALTIES.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            {/* Input 3: Regional Division Dropdown (3 Columns) */}
            <div className="col-span-1 md:col-span-3 relative">
              <MapPin
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={16}
              />
              <select
                value={selectedDivision}
                onChange={handleDivisionChange}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-semibold focus:outline-hidden cursor-pointer focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all appearance-none"
              >
                <option value="">All Divisions</option>
                {Object.keys(BANGLADESH_GEO_DATA).map((div) => (
                  <option key={div} value={div}>
                    {div} Division
                  </option>
                ))}
              </select>
            </div>

            {/* Button 4: Advanced Filter Toggle Action Node (2 Columns) */}
            <div className="col-span-1 md:col-span-2">
              <button
                type="button"
                onClick={() => setIsFiltersActive(!isFiltersActive)}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all cursor-pointer outline-hidden focus:ring-2 focus:ring-offset-2 ${
                  isFiltersActive
                    ? "bg-slate-900 border-slate-900 text-white focus:ring-slate-900"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 focus:ring-slate-200"
                }`}
                aria-expanded={isFiltersActive}
              >
                <SlidersHorizontal size={14} />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Collapsible Secondary Filter Array Block (Conditional Rendering) */}
          {isFiltersActive && (
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in">
              {/* Secondary Input A: District Filter dependent on current division selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Target District
                </label>
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  disabled={!selectedDivision}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-semibold focus:outline-hidden cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="">
                    {selectedDivision
                      ? "All Districts"
                      : "Select Division First"}
                  </option>
                  {availableDistricts.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>

              {/* Secondary Input B: Practitioner Gender Demographics */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Practitioner Gender
                </label>
                <select
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-semibold focus:outline-hidden cursor-pointer"
                  defaultValue="All"
                >
                  <option value="All">No Preference</option>
                  <option value="Male">Male Practitioner</option>
                  <option value="Female">Female Practitioner</option>
                </select>
              </div>

              {/* Secondary Input C: Timing Window Availability Check */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Availability Schedule
                </label>
                <select
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-semibold focus:outline-hidden cursor-pointer"
                  defaultValue="Anytime"
                >
                  <option value="Anytime">Any Window</option>
                  <option value="Today">Available Today</option>
                  <option value="Tomorrow">Available Tomorrow</option>
                  <option value="Weekend">Weekend Chambers</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Real-Time Search Metric Feedback Descriptor */}
        <div className="mt-4 flex items-center justify-between gap-4 text-xs font-semibold text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>2,480 BMDC Registered Practitioners Found Matrix</span>
          </div>
          <div className="flex items-center gap-1 hover:text-slate-600 transition-colors cursor-pointer">
            <HelpCircle size={13} />
            <span>How we verify credentials</span>
          </div>
        </div>
      </div>
    </div>
  );
}
