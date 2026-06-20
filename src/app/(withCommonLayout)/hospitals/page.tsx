import HospitalDirectoryMatrix from "@/src/components/HospitalPage/HospitalDirectoryMatrix/HospitalDirectoryMatrix";
import React from "react";

export const metadata = {
  title: "Hospitals Directory | 64 Districts Bangladesh",
  description:
    "Browse and filter Government and Private hospitals across all 64 districts in Bangladesh with verified emergency contacts and ICU availability.",
};

export default function HospitalsPage() {
  return (
    <main className="min-h-screen bg-slate-50/50">
      <div className="w-full">
        {/* The interactive dashboard component handling the data */}
        <HospitalDirectoryMatrix />
      </div>
    </main>
  );
}
