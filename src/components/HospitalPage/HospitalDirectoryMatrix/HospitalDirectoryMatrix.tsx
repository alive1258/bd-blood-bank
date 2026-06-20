"use client";

import React, { useState, useMemo } from "react";

import {
  MapPin,
  Phone,
  Building2,
  ShieldCheck,
  Activity,
  Search,
} from "lucide-react";

export interface Hospital {
  id: string;
  name: string;
  type: "Government" | "Private";
  district: string;
  division: string;
  emergencyPhone?: string;
  bedCapacity?: number;
  hasICU: boolean;
}

export interface Hospital {
  id: string;
  name: string;
  type: "Government" | "Private";
  district: string;
  division: string;
  emergencyPhone?: string;
  bedCapacity?: number;
  hasICU: boolean;
}

export const BANGLADESH_HOSPITALS: Record<string, Hospital[]> = {
  Dhaka: [
    {
      id: "dh-gov-1",
      name: "Dhaka Medical College Hospital (DMCH)",
      type: "Government",
      district: "Dhaka",
      division: "Dhaka",
      emergencyPhone: "+8802223386000",
      hasICU: true,
    },
    {
      id: "dh-gov-2",
      name: "Sir Salimullah Medical College & Mitford Hospital",
      type: "Government",
      district: "Dhaka",
      division: "Dhaka",
      hasICU: true,
    },
    {
      id: "dh-pvt-1",
      name: "Evercare Hospital Dhaka",
      type: "Private",
      district: "Dhaka",
      division: "Dhaka",
      emergencyPhone: "10678",
      hasICU: true,
    },
    {
      id: "dh-pvt-2",
      name: "Square Hospitals Ltd.",
      type: "Private",
      district: "Dhaka",
      division: "Dhaka",
      emergencyPhone: "10616",
      hasICU: true,
    },
    {
      id: "gz-gov-1",
      name: "Shaheed Tajuddin Ahmad Medical College Hospital",
      type: "Government",
      district: "Gazipur",
      division: "Dhaka",
      hasICU: true,
    },
    {
      id: "ny-gov-1",
      name: "Narayanganj 300 Bed Hospital",
      type: "Government",
      district: "Narayanganj",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "ny-pvt-1",
      name: "Al-Baraka Hospital & Minilab",
      type: "Private",
      district: "Narayanganj",
      division: "Dhaka",
      hasICU: true,
    },
    {
      id: "fr-gov-1",
      name: "Bangabandhu Sheikh Mujib Medical College Hospital",
      type: "Government",
      district: "Faridpur",
      division: "Dhaka",
      hasICU: true,
    },
    {
      id: "gp-gov-1",
      name: "Gopalganj 250 Bed General Hospital",
      type: "Government",
      district: "Gopalganj",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "ks-gov-1",
      name: "Kishoreganj 250 Bed General Hospital",
      type: "Government",
      district: "Kishoreganj",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "md-gov-1",
      name: "Madaripur Sadar Hospital",
      type: "Government",
      district: "Madaripur",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "mk-gov-1",
      name: "Manikganj Sadar Hospital",
      type: "Government",
      district: "Manikganj",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "ms-gov-1",
      name: "Munshiganj General Hospital",
      type: "Government",
      district: "Munshiganj",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "nd-gov-1",
      name: "Narsingdi Sadar Hospital",
      type: "Government",
      district: "Narsingdi",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "rj-gov-1",
      name: "Rajbari Sadar Hospital",
      type: "Government",
      district: "Rajbari",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "sh-gov-1",
      name: "Shariatpur Sadar Hospital",
      type: "Government",
      district: "Shariatpur",
      division: "Dhaka",
      hasICU: false,
    },
    {
      id: "tg-gov-1",
      name: "Tangail General Hospital",
      type: "Government",
      district: "Tangail",
      division: "Dhaka",
      hasICU: true,
    },
  ],
  Chittagong: [
    {
      id: "ctg-gov-1",
      name: "Chittagong Medical College Hospital (CMCH)",
      type: "Government",
      district: "Chittagong",
      division: "Chittagong",
      emergencyPhone: "+88031616891",
      hasICU: true,
    },
    {
      id: "ctg-pvt-1",
      name: "Imperial Hospital Limited",
      type: "Private",
      district: "Chittagong",
      division: "Chittagong",
      emergencyPhone: "10659",
      hasICU: true,
    },
    {
      id: "cx-gov-1",
      name: "Cox's Bazar Sadar Hospital",
      type: "Government",
      district: "Cox's Bazar",
      division: "Chittagong",
      hasICU: true,
    },
    {
      id: "cm-gov-1",
      name: "Comilla Medical College Hospital",
      type: "Government",
      district: "Comilla",
      division: "Chittagong",
      hasICU: true,
    },
    {
      id: "cm-pvt-1",
      name: "Mainamoti Medical College Hospital",
      type: "Private",
      district: "Comilla",
      division: "Chittagong",
      hasICU: true,
    },
    {
      id: "bd-gov-1",
      name: "Bandarban Sadar Hospital",
      type: "Government",
      district: "Bandarban",
      division: "Chittagong",
      hasICU: false,
    },
    {
      id: "br-gov-1",
      name: "Brahmanbaria 250 Bed General Hospital",
      type: "Government",
      district: "Brahmanbaria",
      division: "Chittagong",
      hasICU: false,
    },
    {
      id: "cp-gov-1",
      name: "Chandpur 250 Bed General Hospital",
      type: "Government",
      district: "Chandpur",
      division: "Chittagong",
      hasICU: false,
    },
    {
      id: "fn-gov-1",
      name: "Feni General Hospital",
      type: "Government",
      district: "Feni",
      division: "Chittagong",
      hasICU: false,
    },
    {
      id: "kh-gov-1",
      name: "Khagrachari Modern Sadar Hospital",
      type: "Government",
      district: "Khagrachari",
      division: "Chittagong",
      hasICU: false,
    },
    {
      id: "lk-gov-1",
      name: "Lakshmipur Sadar Hospital",
      type: "Government",
      district: "Lakshmipur",
      division: "Chittagong",
      hasICU: false,
    },
    {
      id: "nc-gov-1",
      name: "Noakhali 250 Bed General Hospital",
      type: "Government",
      district: "Noakhali",
      division: "Chittagong",
      hasICU: true,
    },
    {
      id: "rt-gov-1",
      name: "Rangamati Sadar Hospital",
      type: "Government",
      district: "Rangamati",
      division: "Chittagong",
      hasICU: false,
    },
  ],
  Rajshahi: [
    {
      id: "raj-gov-1",
      name: "Rajshahi Medical College Hospital (RMCH)",
      type: "Government",
      district: "Rajshahi",
      division: "Rajshahi",
      hasICU: true,
    },
    {
      id: "raj-pvt-1",
      name: "Barind Medical College Hospital",
      type: "Private",
      district: "Rajshahi",
      division: "Rajshahi",
      hasICU: true,
    },
    {
      id: "bg-gov-1",
      name: "Shaheed Ziaur Rahman Medical College Hospital",
      type: "Government",
      district: "Bogura",
      division: "Rajshahi",
      hasICU: true,
    },
    {
      id: "bg-pvt-1",
      name: "TMSS Medical College & Hospital",
      type: "Private",
      district: "Bogura",
      division: "Rajshahi",
      hasICU: true,
    },
    {
      id: "sj-gov-1",
      name: "Sirajganj 250 Bed Bangamata Sheikh Fazilatunnessa Mujib General Hospital",
      type: "Government",
      district: "Sirajganj",
      division: "Rajshahi",
      hasICU: false,
    },
    {
      id: "sj-pvt-1",
      name: "North Bengal Medical College Hospital",
      type: "Private",
      district: "Sirajganj",
      division: "Rajshahi",
      hasICU: true,
    },
    {
      id: "jn-gov-1",
      name: "Joypurhat Modern Sadar Hospital",
      type: "Government",
      district: "Joypurhat",
      division: "Rajshahi",
      hasICU: false,
    },
    {
      id: "na-gov-1",
      name: "Naogaon Sadar Hospital",
      type: "Government",
      district: "Naogaon",
      division: "Rajshahi",
      hasICU: false,
    },
    {
      id: "nt-gov-1",
      name: "Natore Sadar Hospital",
      type: "Government",
      district: "Natore",
      division: "Rajshahi",
      hasICU: false,
    },
    {
      id: "cn-gov-1",
      name: "Chapai Nawabganj Sadar Hospital",
      type: "Government",
      district: "Chapai Nawabganj",
      division: "Rajshahi",
      hasICU: false,
    },
    {
      id: "pb-gov-1",
      name: "Pabna General Hospital",
      type: "Government",
      district: "Pabna",
      division: "Rajshahi",
      hasICU: false,
    },
  ],
  Sylhet: [
    {
      id: "syl-gov-1",
      name: "Sylhet M.A.G. Osmani Medical College Hospital",
      type: "Government",
      district: "Sylhet",
      division: "Sylhet",
      hasICU: true,
    },
    {
      id: "syl-pvt-1",
      name: "Jalalabad Ragib-Rabeya Medical College Hospital",
      type: "Private",
      district: "Sylhet",
      division: "Sylhet",
      hasICU: true,
    },
    {
      id: "hb-gov-1",
      name: "Habiganj Modern Sadar Hospital",
      type: "Government",
      district: "Habiganj",
      division: "Sylhet",
      hasICU: false,
    },
    {
      id: "mb-gov-1",
      name: "Moulvibazar 250 Bed General Hospital",
      type: "Government",
      district: "Moulvibazar",
      division: "Sylhet",
      hasICU: false,
    },
    {
      id: "sn-gov-1",
      name: "Sunamganj Sadar Hospital",
      type: "Government",
      district: "Sunamganj",
      division: "Sylhet",
      hasICU: false,
    },
  ],
  Khulna: [
    {
      id: "khl-gov-1",
      name: "Khulna Medical College Hospital",
      type: "Government",
      district: "Khulna",
      division: "Khulna",
      hasICU: true,
    },
    {
      id: "khl-pvt-1",
      name: "Gazi Medical College Hospital",
      type: "Private",
      district: "Khulna",
      division: "Khulna",
      hasICU: true,
    },
    {
      id: "bg-gov-2",
      name: "Bagerhat Sadar Hospital",
      type: "Government",
      district: "Bagerhat",
      division: "Khulna",
      hasICU: false,
    },
    {
      id: "cd-gov-1",
      name: "Chuadanga Sadar Hospital",
      type: "Government",
      district: "Chuadanga",
      division: "Khulna",
      hasICU: false,
    },
    {
      id: "js-gov-1",
      name: "Jessore 250 Bed General Hospital",
      type: "Government",
      district: "Jessore",
      division: "Khulna",
      hasICU: true,
    },
    {
      id: "jh-gov-1",
      name: "Jhenaidah Sadar Hospital",
      type: "Government",
      district: "Jhenaidah",
      division: "Khulna",
      hasICU: false,
    },
    {
      id: "ks-gov-2",
      name: "Kushtia General Hospital",
      type: "Government",
      district: "Kushtia",
      division: "Khulna",
      hasICU: false,
    },
    {
      id: "mg-gov-1",
      name: "Magura Sadar Hospital",
      type: "Government",
      district: "Magura",
      division: "Khulna",
      hasICU: false,
    },
    {
      id: "me-gov-1",
      name: "Meherpur Sadar Hospital",
      type: "Government",
      district: "Meherpur",
      division: "Khulna",
      hasICU: false,
    },
    {
      id: "nr-gov-1",
      name: "Narail Sadar Hospital",
      type: "Government",
      district: "Narail",
      division: "Khulna",
      hasICU: false,
    },
    {
      id: "st-gov-1",
      name: "Satkhira 250 Bed General Hospital",
      type: "Government",
      district: "Satkhira",
      division: "Khulna",
      hasICU: false,
    },
  ],
  Barisal: [
    {
      id: "bar-gov-1",
      name: "Sher-e-Bangla Medical College Hospital (SBMCH)",
      type: "Government",
      district: "Barisal",
      division: "Barisal",
      hasICU: true,
    },
    {
      id: "bh-gov-1",
      name: "Bhola 250 Bed General Hospital",
      type: "Government",
      district: "Bhola",
      division: "Barisal",
      hasICU: false,
    },
    {
      id: "bg-gov-3",
      name: "Barguna Sadar Hospital",
      type: "Government",
      district: "Barguna",
      division: "Barisal",
      hasICU: false,
    },
    {
      id: "jl-gov-1",
      name: "Jhalokathi Sadar Hospital",
      type: "Government",
      district: "Jhalokathi",
      division: "Barisal",
      hasICU: false,
    },
    {
      id: "pt-gov-1",
      name: "Patuakhali Medical College Hospital",
      type: "Government",
      district: "Patuakhali",
      division: "Barisal",
      hasICU: false,
    },
    {
      id: "pr-gov-1",
      name: "Pirojpur Sadar Hospital",
      type: "Government",
      district: "Pirojpur",
      division: "Barisal",
      hasICU: false,
    },
  ],
  Rangpur: [
    {
      id: "rng-gov-1",
      name: "Rangpur Medical College Hospital",
      type: "Government",
      district: "Rangpur",
      division: "Rangpur",
      hasICU: true,
    },
    {
      id: "dn-gov-1",
      name: "Dinajpur M. Abdur Rahim Medical College Hospital",
      type: "Government",
      district: "Dinajpur",
      division: "Rangpur",
      hasICU: true,
    },
    {
      id: "gb-gov-1",
      name: "Gaibandha Sadar Hospital",
      type: "Government",
      district: "Gaibandha",
      division: "Rangpur",
      hasICU: false,
    },
    {
      id: "kr-gov-1",
      name: "Kurigram 250 Bed General Hospital",
      type: "Government",
      district: "Kurigram",
      division: "Rangpur",
      hasICU: false,
    },
    {
      id: "lm-gov-1",
      name: "Lalmonirhat Sadar Hospital",
      type: "Government",
      district: "Lalmonirhat",
      division: "Rangpur",
      hasICU: false,
    },
    {
      id: "nl-gov-1",
      name: "Nilphamari Sadar Hospital",
      type: "Government",
      district: "Nilphamari",
      division: "Rangpur",
      hasICU: false,
    },
    {
      id: "pn-gov-2",
      name: "Panchagarh Modern Sadar Hospital",
      type: "Government",
      district: "Panchagarh",
      division: "Rangpur",
      hasICU: false,
    },
    {
      id: "th-gov-1",
      name: "Thakurgaon Modern Sadar Hospital",
      type: "Government",
      district: "Thakurgaon",
      division: "Rangpur",
      hasICU: false,
    },
  ],
  Mymensingh: [
    {
      id: "mym-gov-1",
      name: "Mymensingh Medical College Hospital (MMCH)",
      type: "Government",
      district: "Mymensingh",
      division: "Mymensingh",
      hasICU: true,
    },
    {
      id: "jm-gov-1",
      name: "Jamalpur General Hospital",
      type: "Government",
      district: "Jamalpur",
      division: "Mymensingh",
      hasICU: false,
    },
    {
      id: "nt-gov-2",
      name: "Netrokona Modern Sadar Hospital",
      type: "Government",
      district: "Netrokona",
      division: "Mymensingh",
      hasICU: false,
    },
    {
      id: "sh-gov-2",
      name: "Sherpur District Hospital",
      type: "Government",
      district: "Sherpur",
      division: "Mymensingh",
      hasICU: false,
    },
  ],
};

// Complete listing mapping of all 64 districts grouped natively by division key
export const DIVISION_DISTRICTS_MAP: Record<string, string[]> = {
  Dhaka: [
    "Dhaka",
    "Gazipur",
    "Narayanganj",
    "Faridpur",
    "Gopalganj",
    "Kishoreganj",
    "Madaripur",
    "Manikganj",
    "Munshiganj",
    "Narsingdi",
    "Rajbari",
    "Shariatpur",
    "Tangail",
  ],
  Chittagong: [
    "Chittagong",
    "Cox's Bazar",
    "Comilla",
    "Bandarban",
    "Brahmanbaria",
    "Chandpur",
    "Feni",
    "Khagrachari",
    "Lakshmipur",
    "Noakhali",
    "Rangamati",
  ],
  Rajshahi: [
    "Rajshahi",
    "Bogura",
    "Sirajganj",
    "Joypurhat",
    "Naogaon",
    "Natore",
    "Chapai Nawabganj",
    "Pabna",
  ],
  Sylhet: ["Sylhet", "Habiganj", "Moulvibazar", "Sunamganj"],
  Khulna: [
    "Khulna",
    "Bagerhat",
    "Chuadanga",
    "Jessore",
    "Jhenaidah",
    "Kushtia",
    "Magura",
    "Meherpur",
    "Narail",
    "Satkhira",
  ],
  Barisal: [
    "Barisal",
    "Bhola",
    "Barguna",
    "Jhalokathi",
    "Patuakhali",
    "Pirojpur",
  ],
  Rangpur: [
    "Rangpur",
    "Dinajpur",
    "Gaibandha",
    "Kurigram",
    "Lalmonirhat",
    "Nilphamari",
    "Panchagarh",
    "Thakurgaon",
  ],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
};

export default function HospitalDirectoryMatrix() {
  // Filter States
  const [selectedDivision, setSelectedDivision] = useState("Dhaka");
  const [selectedType, setSelectedType] = useState<"Government" | "Private">(
    "Government",
  );
  const [searchQuery, setSearchQuery] = useState("");

  // Get unique divisions from your dataset keys
  const divisions = useMemo(() => Object.keys(BANGLADESH_HOSPITALS), []);

  // Filter dynamic list based on type, division, and search query
  const filteredHospitals = useMemo(() => {
    const divisionList = BANGLADESH_HOSPITALS[selectedDivision] || [];

    return divisionList.filter((hospital) => {
      const matchesType = hospital.type === selectedType;
      const matchesSearch =
        hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hospital.district.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [selectedDivision, selectedType, searchQuery]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header Banner */}
      <div className="mb-8 space-y-3">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Healthcare <span className="text-emerald-600">Facilities Matrix</span>
        </h1>
        <p className="text-slate-500 font-medium max-w-xl text-sm sm:text-base">
          Instantly lookup emergency response channels, ICU statuses, and bed
          capacities across municipal and private sectors.
        </p>
      </div>

      {/* Filter and Navigation Controls */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs mb-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Division Selector Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200/40">
            {divisions.map((div) => (
              <button
                key={div}
                onClick={() => setSelectedDivision(div)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  selectedDivision === div
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {div}
              </button>
            ))}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-72">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <input
              type="text"
              value={searchQuery}
              placeholder="Search facility or district..."
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 focus:bg-white transition-all font-medium"
            />
          </div>
        </div>

        {/* Sector Type Switcher Button Group */}
        <div className="flex border-b border-slate-100 pt-2">
          {(["Government", "Private"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider relative transition-all cursor-pointer ${
                selectedType === type
                  ? "text-emerald-600"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {type} Facilities
              {selectedType === type && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Hospital Output Grid */}
      {filteredHospitals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHospitals.map((hospital) => (
            <div
              key={hospital.id}
              className="bg-white border border-slate-200/70 rounded-xl p-5 hover:border-slate-300 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Meta Badge Tags */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <MapPin size={12} className="text-slate-400" />
                    {hospital.district}, {hospital.division}
                  </span>

                  {hospital.hasICU ? (
                    <span className="px-2 py-0.5 text-[9px] font-extrabold tracking-wide uppercase rounded-sm bg-emerald-50 text-emerald-700 border border-emerald-200/40 flex items-center gap-1">
                      <Activity size={10} className="animate-pulse" />
                      ICU Available
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 text-[9px] font-medium uppercase rounded-sm bg-slate-100 text-slate-500">
                      No ICU Units
                    </span>
                  )}
                </div>

                {/* Facility Name */}
                <h3 className="text-base font-bold text-slate-900 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                  {hospital.name}
                </h3>
              </div>

              {/* Action Buttons / Dynamic Details */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Building2 size={14} className="text-slate-400" />
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">
                    {hospital.type} Sector
                  </span>
                </div>

                {hospital.emergencyPhone ? (
                  <a
                    href={`tel:${hospital.emergencyPhone}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-emerald-600 transition-all shadow-xs"
                  >
                    <Phone size={12} />
                    <span>Call Hotline</span>
                  </a>
                ) : (
                  <span className="text-[11px] font-medium text-slate-400 italic">
                    Contact via Central Info
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="w-full text-center py-16 border border-dashed border-slate-200 rounded-2xl bg-white/50">
          <ShieldCheck size={32} className="mx-auto text-slate-300 mb-2" />
          <p className="text-sm font-semibold text-slate-500">
            No facilities discovered matching current metrics.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Try resetting your text search query inputs.
          </p>
        </div>
      )}
    </div>
  );
}
