"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  User,
  Briefcase,
  Package,
  BookOpen,
  Library,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link"; // 1. Imported Next.js Link component

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menus = [
    { name: "Home", icon: Home, href: "/" },
    { name: "About", icon: User, href: "/about" },
    { name: "Projects", icon: Package, href: "/projects" },
    { name: "Blog", icon: Briefcase, href: "/blog" },
    {
      name: "System Design Playbook",
      icon: BookOpen,
      href: "/system-design-playbook",
    },
    {
      name: "Backend Engineering Playbook",
      icon: Library,
      href: "/backend-engineering-playbook",
    },
  ];

  return (
    <>
      {/* 1. Mobile Top Bar (Triggers open) */}
      <div className="md:hidden w-full bg-[#151c2c] text-white flex items-center justify-between p-4 border-b border-slate-800 sticky top-0 z-40">
        <h2 className="text-lg font-bold tracking-tight">Zamirul Kabir</h2>
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-lg hover:bg-slate-800 transition"
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* 2. Mobile Dark Overlay Backdrop (Clicking this will close the menu) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 3. The Sidebar Panel */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 w-75 h-screen bg-[#151c2c] 
          border-r border-slate-800 flex flex-col shrink-0 transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Sidebar Branding Header */}
        <div className="flex items-center justify-end md:justify-start m-2 md:mt-10">
          {/* Close button - Only visible inside the mobile slide-out container */}
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white"
            aria-label="Close Menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-6">
          <div>
            <Image
              src="/images/my-pic.png"
              alt="Sidebar Image"
              width={160} // Fixed mismatch to square resolution
              height={160}
              className="w-40 h-40 rounded-full border border-slate-400 pt-2 object-cover"
              priority // Kept LCP speed optimization
            />
            <h1 className="mt-5 text-2xl font-bold text-secoundary">
              Zamirul Kabir
            </h1>
            <h1 className="mt-1 text-base font-bold text-slate-400">
              Full Stack Developer
            </h1>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {menus.map((item) => {
            const Icon = item.icon;

            // Determine if the current menu item is active
            const isActive = pathname === item.href;

            return (
              /* 2. Replaced <a> tag with <Link> element */
              <Link
                key={item.name}
                href={item.href}
                onClick={() =>
                  setIsOpen(false)
                } /* Closes panel when link is clicked */
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${
                    isActive
                      ? "text-white bg-slate-800"
                      : "text-primary hover:text-white hover:bg-slate-800"
                  }
                `}
              >
                <Icon
                  size={18}
                  className={`shrink-0 transition-colors ${isActive ? "text-white" : "text-slate-400"}`}
                />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
