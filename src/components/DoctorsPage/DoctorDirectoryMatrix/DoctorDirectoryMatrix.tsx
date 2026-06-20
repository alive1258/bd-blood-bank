"use client";

import React, { useState, useMemo } from "react";
import { CheckCircle2, MapPin, Calendar, Star, Filter } from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  degree: string;
  hospital: string;
  district: string;
  division: string;
  rating: number;
  reviews: number;
  fee: number;
  gender: "Male" | "Female";
  availability: "Today" | "Tomorrow" | "Weekend";
  bmdcVerified: boolean;
}

const SAMPLE_DOCTOR_DATASET: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Mahbub Rahman",
    specialty: "Cardiology",
    degree: "MBBS, FCPS (Cardiology)",
    hospital: "National Heart Foundation",
    district: "Dhaka",
    division: "Dhaka",
    rating: 4.9,
    reviews: 142,
    fee: 1000,
    gender: "Male",
    availability: "Today",
    bmdcVerified: true,
  },
  {
    id: "doc-2",
    name: "Prof. Dr. Nasrin Sultana",
    specialty: "Gynecology",
    degree: "MBBS, MS (OBGYN)",
    hospital: "Dhaka Medical College & Hospital",
    district: "Dhaka",
    division: "Dhaka",
    rating: 4.8,
    reviews: 98,
    fee: 1200,
    gender: "Female",
    availability: "Tomorrow",
    bmdcVerified: true,
  },
  {
    id: "doc-3",
    name: "Dr. Asif Ahmed",
    specialty: "Neurology",
    degree: "MBBS, MD (Neurology)",
    hospital: "National Institute of Neurosciences",
    district: "Dhaka",
    division: "Dhaka",
    rating: 4.9,
    reviews: 115,
    fee: 1000,
    gender: "Male",
    availability: "Today",
    bmdcVerified: true,
  },
  {
    id: "doc-4",
    name: "Dr. MD. Zahid Hasan",
    specialty: "Cardiology",
    degree: "MBBS, MD (Cardiology)",
    hospital: "Sirajganj 250 Bed General Hospital",
    district: "Sirajganj",
    division: "Rajshahi",
    rating: 4.7,
    reviews: 64,
    fee: 800,
    gender: "Male",
    availability: "Weekend",
    bmdcVerified: true,
  },
  {
    id: "doc-5",
    name: "Dr. Tanzina Khan",
    specialty: "Pediatrics",
    degree: "MBBS, MD (Pediatrics)",
    hospital: "Evercare Hospital",
    district: "Dhaka",
    division: "Dhaka",
    rating: 4.7,
    reviews: 84,
    fee: 1500,
    gender: "Female",
    availability: "Today",
    bmdcVerified: true,
  },
  {
    id: "doc-6",
    name: "Dr. S. M. Ali Reza",
    specialty: "Neurology",
    degree: "MBBS, FCPS (Neurology)",
    hospital: "Bogura Shaheed Ziaur Rahman Medical College",
    district: "Bogura",
    division: "Rajshahi",
    rating: 4.8,
    reviews: 73,
    fee: 800,
    gender: "Male",
    availability: "Tomorrow",
    bmdcVerified: true,
  },
];

const DISTINCT_DISTRICTS = ["All Districts", "Dhaka", "Sirajganj", "Bogura"];
const DISTINCT_SPECIALTIES = [
  "All Specialties",
  "Cardiology",
  "Neurology",
  "Gynecology",
  "Pediatrics",
];

export default function DoctorDirectoryMatrix() {
  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");
  const [selectedGender, setSelectedGender] = useState("All");
  const [selectedAvailability, setSelectedAvailability] = useState("Any");
  const [maxFee, setMaxFee] = useState(2000);

  // Filter Logic Matrix
  const filteredDoctors = useMemo(() => {
    return SAMPLE_DOCTOR_DATASET.filter((doc) => {
      const matchesSearch =
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.degree.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDistrict =
        selectedDistrict === "All Districts" ||
        doc.district === selectedDistrict;
      const matchesSpecialty =
        selectedSpecialty === "All Specialties" ||
        doc.specialty === selectedSpecialty;
      const matchesGender =
        selectedGender === "All" || doc.gender === selectedGender;
      const matchesAvailability =
        selectedAvailability === "Any" ||
        doc.availability === selectedAvailability;
      const matchesFee = doc.fee <= maxFee;

      return (
        matchesSearch &&
        matchesDistrict &&
        matchesSpecialty &&
        matchesGender &&
        matchesAvailability &&
        matchesFee
      );
    });
  }, [
    searchQuery,
    selectedDistrict,
    selectedSpecialty,
    selectedGender,
    selectedAvailability,
    maxFee,
  ]);

  return (
    <section className="w-full bg-white text-slate-900 py-12 border-b border-slate-200">
      <div className="container">
        {/* Real-time Search Box Block over Split Frame */}
        <div className="w-full mb-8 relative max-w-xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type doctor name, degree, or hospital keywords..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Sticky Filter Controls Widget (4 Columns) */}
          <aside className="lg:col-span-4 bg-slate-50/80 border border-slate-200 rounded-2xl p-5 lg:sticky lg:top-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 font-black text-sm uppercase tracking-wider text-slate-900">
                <Filter size={16} />
                <h3>Directory Filters</h3>
              </div>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDistrict("All Districts");
                  setSelectedSpecialty("All Specialties");
                  setSelectedGender("All");
                  setSelectedAvailability("Any");
                  setMaxFee(2000);
                }}
                className="text-[11px] font-bold text-blue-600 hover:underline cursor-pointer"
              >
                Clear Filter Matrix
              </button>
            </div>

            {/* Filter Group: District */}
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Target District
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-slate-900"
              >
                {DISTINCT_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Group: Medical Specialty */}
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Medical Specialty
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-slate-900"
              >
                {DISTINCT_SPECIALTIES.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Group: Doctor Demographics Gender */}
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Practitioner Gender
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["All", "Male", "Female"].map((gender) => (
                  <button
                    key={gender}
                    type="button"
                    onClick={() => setSelectedGender(gender)}
                    className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                      selectedGender === gender
                        ? "bg-slate-900 border-slate-900 text-white"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Group: Fee Optimization Range */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-wider text-slate-500">
                <span>Maximum Chamber Fee</span>
                <span className="text-slate-900 font-extrabold font-mono">
                  ৳{maxFee} BDT
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="2000"
                step="100"
                value={maxFee}
                onChange={(e) => setMaxFee(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
            </div>

            {/* Filter Group: Timing Windows */}
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Availability Window
              </label>
              <select
                value={selectedAvailability}
                onChange={(e) => setSelectedAvailability(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-slate-900"
              >
                <option value="Any">Any Day Window</option>
                <option value="Today">Available Today</option>
                <option value="Tomorrow">Available Tomorrow</option>
                <option value="Weekend">Weekend Chambers</option>
              </select>
            </div>
          </aside>

          {/* RIGHT COLUMN: Roster Doctor Cards Explorer (8 Columns) */}
          <main className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              <span>Roster Index Explorer</span>
              <span>{filteredDoctors.length} Doctors Filtered</span>
            </div>

            {filteredDoctors.length === 0 ? (
              <div className="bg-slate-50 rounded-2xl border border-slate-200/60 p-12 text-center">
                <p className="text-sm font-semibold text-slate-500">
                  No verified medical practitioners match your selected filter
                  matrices.
                </p>
                <button
                  onClick={() => {
                    setSelectedDistrict("All Districts");
                    setSelectedSpecialty("All Specialties");
                    setSelectedGender("All");
                    setSelectedAvailability("Any");
                    setMaxFee(2000);
                  }}
                  className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer"
                >
                  Reset Filter Array
                </button>
              </div>
            ) : (
              filteredDoctors.map((doc) => (
                <article
                  key={doc.id}
                  className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all hover:border-slate-300 hover:shadow-xs group"
                >
                  {/* Left Metadata Panel info */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-sm">
                        {doc.specialty}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                        <MapPin size={10} />
                        {doc.district} District
                      </span>
                    </div>

                    <h4 className="text-xl font-black text-slate-900 flex items-center gap-1.5">
                      {doc.name}
                      {doc.bmdcVerified && (
                        <CheckCircle2
                          size={16}
                          className="text-blue-500 fill-blue-500/10 shrink-0"
                          aria-label="BMDC Certified Practitioner Badge"
                        />
                      )}
                    </h4>

                    <p className="text-xs font-semibold text-slate-500">
                      {doc.degree}
                    </p>
                    <p className="text-xs font-bold text-slate-700">
                      {doc.hospital}
                    </p>

                    {/* Operational Rating Row */}
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 pt-1">
                      <div className="flex items-center text-amber-500">
                        <Star size={12} className="fill-amber-500" />
                      </div>
                      <span>{doc.rating}</span>
                      <span className="text-slate-400 font-medium">
                        ({doc.reviews} Patient Ratings)
                      </span>
                    </div>
                  </div>

                  {/* Right Action Matrix Block */}
                  <div className="w-full md:w-auto flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 border-slate-100 pt-4 md:pt-0 shrink-0">
                    <div className="text-left md:text-right space-y-1">
                      <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                        Chamber Fee
                      </div>
                      <div className="text-lg font-black text-slate-900 font-mono">
                        ৳{doc.fee} BDT
                      </div>
                      <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-xs">
                        <Calendar size={10} />
                        <span>Active: {doc.availability}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        alert(
                          `Launching immediate ticket confirmation registry form for ${doc.name}...`,
                        )
                      }
                      className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer outline-hidden shadow-xs"
                    >
                      Book Ticket
                    </button>
                  </div>
                </article>
              ))
            )}
          </main>
        </div>
      </div>
    </section>
  );
}
