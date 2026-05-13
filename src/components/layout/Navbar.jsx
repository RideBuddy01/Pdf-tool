"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import PageContainer from "@/components/layout/PageContainer";
import { NAV_LINKS, CONVERT_TOOLS } from "@/constants/navigation";
import DesktopAppsMenu from "@/components/layout/DesktopAppsMenu";

export default function Navbar() {
  const [showConvertMenu, setShowConvertMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/95 backdrop-blur-md">
        <PageContainer>
          <div className="grid h-[76px] grid-cols-[auto_1fr_auto] items-center gap-6 lg:gap-8">
            <div className="flex items-center">
              <Link href="/" className="shrink-0">
                <h1 className="text-[28px] lg:text-[30px] font-[700] tracking-[-0.5px] text-[var(--heading)]">
                  PDF<span className="text-[var(--primary)]">Tools</span>
                </h1>
              </Link>
            </div>

            <div className="flex items-center justify-center">
              <nav className="hidden lg:flex items-center gap-8">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="text-[15px] font-[500] text-[var(--text)] transition-colors duration-300 hover:text-[var(--primary)]"
                  >
                    {item.title}
                  </Link>
                ))}

                <div
                  className="relative"
                  onMouseEnter={() => setShowConvertMenu(true)}
                  onMouseLeave={() => setShowConvertMenu(false)}
                >
                  <button className="flex items-center gap-1.5 text-[15px] font-[500] text-[var(--text)] transition-colors duration-300 hover:text-[var(--primary)]">
                    Convert PDF
                    <FiChevronDown size={16} />
                  </button>

                  {showConvertMenu && (
                    <div className="absolute left-1/2 top-12 w-[260px] -translate-x-1/2 rounded-3xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-lg)]">
                      <div className="flex flex-col gap-1">
                        {CONVERT_TOOLS.map((tool) => (
                          <Link
                            key={tool.title}
                            href={tool.href}
                            className="rounded-xl px-4 py-3 text-[15px] text-[var(--text)] transition-all hover:bg-[var(--background)] hover:text-[var(--primary)]"
                          >
                            {tool.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button className="flex items-center gap-1.5 text-[15px] font-[500] text-[var(--text)] transition-colors duration-300 hover:text-[var(--primary)]">
                  All Tools
                  <FiChevronDown size={16} />
                </button>
              </nav>
            </div>

            <div className="flex items-center justify-end">
              <button
                onClick={() => setMobileOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-white text-[var(--heading)] transition-all duration-300 hover:bg-[var(--background)] lg:hidden"
                aria-label="Open mobile menu"
              >
                <FiMenu size={20} />
              </button>

              <div className="hidden lg:block">
                <DesktopAppsMenu />
              </div>
            </div>
          </div>
        </PageContainer>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-slate-900/40 transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      <aside
        className={`fixed right-0 top-0 z-[70] h-screen w-[320px] max-w-[85vw] border-l border-[var(--border)] bg-white shadow-[var(--shadow-lg)] transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-[var(--border)] px-5">
          <h2 className="text-[18px] font-[700] text-[var(--heading)]">Menu</h2>

          <button
            onClick={() => setMobileOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--heading)]"
            aria-label="Close mobile menu"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="flex flex-col p-5">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 text-[15px] font-[500] text-[var(--text)] transition-all hover:bg-[var(--background)] hover:text-[var(--primary)]"
            >
              {item.title}
            </Link>
          ))}

          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <p className="px-4 pb-2 text-[13px] font-[700] uppercase tracking-[0.08em] text-[var(--subtext)]">
              Convert PDF
            </p>

            {CONVERT_TOOLS.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-3 text-[15px] text-[var(--text)] transition-all hover:bg-[var(--background)] hover:text-[var(--primary)]"
              >
                {tool.title}
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
