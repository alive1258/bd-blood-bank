import React from "react";
import DoctorDirectoryMatrix from "@/src/components/DoctorsPage/DoctorDirectoryMatrix/DoctorDirectoryMatrix";

export const metadata = {
  title: "Find Specialist Doctors | 64 District Health Directory",
  description:
    "Search and filter verified BMDC registered specialist doctors across all 64 districts in Bangladesh.",
};

export default function DoctorsPage() {
  return (
    <main className="min-h-screen bg-slate-50/50">
      {/* Structural layout wrapper for directory components */}
      <div className="w-full">
        <DoctorDirectoryMatrix />
      </div>

      {/* 
        You can cleanly drop downstream page sections here later, 
        such as:
        - <EmergencyBloodDonationBanner />
        - <HowItWorksSection />
        - <FaqSection />
      */}
    </main>
  );
}
