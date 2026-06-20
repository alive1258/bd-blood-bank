"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Activity,
  Home,
  UserCheck,
  Heart,
  PhoneCall,
} from "lucide-react";
import Link from "next/link";

export const HEALTH_NAV_MENUS = [
  { name: "Home", icon: Home, href: "/" },
  { name: "Doctor", icon: UserCheck, href: "/doctors" },
  { name: "Hospital", icon: Activity, href: "/hospitals" },
  { name: "Blood Donor", icon: Heart, href: "/blood-network" },
  { name: "Emergency Ambulance", icon: PhoneCall, href: "/ambulances" },
];

export default function HealthNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="w-full bg-[#111827] text-white border-b border-slate-800 sticky top-0 z-50">
        <div className="container  h-16 flex items-center justify-between">
          {/* LOGO AREA */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-black tracking-tight text-white group focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1"
            aria-label="Central Health Network Home"
          >
            <div className="p-1.5 rounded-lg bg-red-600 text-white group-hover:scale-105 transition-transform">
              <Activity size={20} aria-hidden="true" />
            </div>
            <span>
              BD<span className="text-red-500">Central</span>Health
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Desktop Navigation"
          >
            {HEALTH_NAV_MENUS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "text-red-500 bg-slate-800/80 font-bold"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                    }
                  `}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* EMERGENCY CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="tel:999"
              className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-md shadow-lg transition-all focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Emergency: 999
            </a>
          </div>

          {/* MOBILE TRIGGER */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(true)}
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition focus:outline-none"
              aria-label="Open Navigation Menu"
              aria-expanded={isOpen}
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER SIDEBAR LAYER */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      >
        {/* BACKDROP CLOSER */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />

        {/* SIDEBAR CONTAINER (Sliding Left to Right) */}
        <div
          className={`absolute inset-y-0 left-0 w-4/5 max-w-sm bg-[#111827] border-r border-slate-800 flex flex-col justify-between p-6 transition-transform duration-300 ease-in-out shadow-2xl
            ${isOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <div>
            {/* BRAND HEADER & CLOSE KEY */}
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-black tracking-tight text-white">
                BD<span className="text-red-500">Central</span>Health
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition focus:outline-none"
                aria-label="Close Navigation Menu"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* LINKS LAYER */}
            <nav className="space-y-1.5" aria-label="Mobile Navigation">
              {HEALTH_NAV_MENUS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-base font-medium transition-all
                      ${
                        isActive
                          ? "text-white bg-red-600 font-bold shadow-md shadow-red-600/10"
                          : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                      }
                    `}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon size={20} aria-hidden="true" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* BOTTOM EMERGENCY DRAWER BLOCK */}
          <div className="mt-auto pt-6 border-t border-slate-800/80">
            <a
              href="tel:999"
              className="w-full flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl text-center shadow-lg shadow-red-600/20 active:scale-[0.98] transition-all"
            >
              <PhoneCall size={18} />
              <span>Emergency Call: 999</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
