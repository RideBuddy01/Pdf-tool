"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FiGrid,
  FiMonitor,
  FiSmartphone,
  FiShield,
  FiHelpCircle,
  FiGlobe,
  FiTag,
  FiHeart,
  FiBriefcase,
  FiLayers,
} from "react-icons/fi";

const products = [
  {
    title: "Image Tools",
    description: "Fast image conversion and editing tools",
    icon: FiLayers,
    href: "#",
  },
  {
    title: "Sign Tools",
    description: "Simple e-sign and document approval flows",
    icon: FiHeart,
    href: "#",
  },
  {
    title: "Developer API",
    description: "Document automation for developers",
    icon: FiGrid,
    href: "#",
  },
];

const solutions = [
  {
    title: "Business",
    description: "Streamlined PDF editing and workflows for teams",
    icon: FiBriefcase,
    href: "#",
  },
];

const applications = [
  {
    title: "Desktop App",
    description: "Available for Mac and Windows",
    icon: FiMonitor,
    href: "#",
  },
  {
    title: "Mobile App",
    description: "Available for iOS and Android",
    icon: FiSmartphone,
    href: "#",
  },
];

const links = [
  { title: "Pricing", icon: FiTag, href: "#" },
  { title: "Security", icon: FiShield, href: "#" },
  { title: "Features", icon: FiGrid, href: "#" },
  { title: "About us", icon: FiHeart, href: "#" },
  { title: "Help", icon: FiHelpCircle, href: "#" },
  { title: "Language", icon: FiGlobe, href: "#" },
];

function MenuCard({ icon: Icon, title, description, href, compact = false }) {
  return (
    <Link
      href={href}
      className={`
        group flex items-start gap-4 rounded-2xl transition-all duration-300
        ${compact ? "p-0" : "p-3 hover:bg-[var(--background)]"}
      `}
    >
      <div
        className="
          flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl
          bg-[var(--background)] text-[var(--primary)]
          transition-all duration-300 group-hover:bg-blue-50
        "
      >
        <Icon size={22} />
      </div>

      <div>
        <h4 className="text-[18px] font-[700] leading-[1.2] text-[var(--heading)]">
          {title}
        </h4>
        <p className="mt-1 text-[15px] leading-[1.5] text-[var(--subtext)]">
          {description}
        </p>
      </div>
    </Link>
  );
}

export default function DesktopAppsMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative hidden lg:block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="
          flex h-11 w-11 items-center justify-center rounded-2xl
          border border-[var(--border)] bg-white text-[var(--heading)]
          transition-all duration-300 hover:bg-[var(--background)]
        "
        aria-label="Open apps menu"
      >
        <FiGrid size={20} />
      </button>

      <div
        className={`
          absolute right-0 top-[58px] z-[80]
          transition-all duration-200
          ${
            open
              ? "visible opacity-100 translate-y-0"
              : "invisible opacity-0 -translate-y-2"
          }
        `}
      >
        <div
          className="
            w-[1100px]
            rounded-[28px]
            border border-[var(--border)]
            bg-white
            p-8
            shadow-[var(--shadow-lg)]
          "
        >
          <div className="grid grid-cols-[1.2fr_1.2fr_0.7fr] gap-8">
            <div className="pr-8 border-r border-[var(--border)]">
              <p className="mb-5 text-[14px] font-[700] uppercase tracking-[0.08em] text-[var(--subtext)]">
                Other Products
              </p>

              <div className="space-y-3">
                {products.map((item) => (
                  <MenuCard key={item.title} {...item} />
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[var(--border)] p-4">
                <MenuCard
                  compact
                  icon={FiGrid}
                  title="Integrations"
                  description="Zapier, Make, WordPress and more"
                  href="#"
                />
              </div>
            </div>

            <div className="pr-8 border-r border-[var(--border)]">
              <p className="mb-5 text-[14px] font-[700] uppercase tracking-[0.08em] text-[var(--subtext)]">
                Solutions
              </p>

              <div className="space-y-4">
                {solutions.map((item) => (
                  <MenuCard key={item.title} {...item} />
                ))}
              </div>

              <p className="mt-8 mb-5 text-[14px] font-[700] uppercase tracking-[0.08em] text-[var(--subtext)]">
                Applications
              </p>

              <div className="space-y-4">
                {applications.map((item) => (
                  <MenuCard key={item.title} {...item} />
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div className="space-y-2">
                {links.slice(0, 4).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="
                        flex items-center gap-3 rounded-xl px-3 py-3
                        text-[17px] font-[600] text-[var(--heading)]
                        transition-all duration-300 hover:bg-[var(--background)]
                      "
                    >
                      <Icon size={18} className="text-[var(--subtext)]" />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-[var(--border)] pt-6 space-y-2">
                {links.slice(4).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="
                        flex items-center gap-3 rounded-xl px-3 py-3
                        text-[17px] font-[600] text-[var(--heading)]
                        transition-all duration-300 hover:bg-[var(--background)]
                      "
                    >
                      <Icon size={18} className="text-[var(--subtext)]" />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
