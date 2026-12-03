"use client";

import Image from "next/image";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "#home", external: false },
  {
    label: "About",
    href: "https://www.learningsaint.com/about-us",
    external: true,
  },
  {
    label: "Courses",
    href: "https://www.learningsaint.com/courses",
    featured: true,
    external: true,
  },
  {
    label: "Blog",
    href: "https://www.learningsaint.com/blog",
    external: true,
  },
  {
    label: "Contact Us",
    href: "https://www.learningsaint.com/contact-us",
    external: true,
  },
] as const;

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#home" className="inline-flex items-center">
      <Image
        src="/images/learning-saint-logo.png"
        alt="Learning Saint — Society of Artificial Intelligence & Neural Technologies"
        width={857}
        height={497}
        priority
        className={`${compact ? "h-12" : "h-14"} w-auto object-contain`}
      />
    </a>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs">
      {/* Top utility bar matching angled dark-to-amber banner */}
      <div className="relative overflow-hidden bg-[#ff9800] text-zinc-950">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[44%] bg-[#131824] sm:w-[38%]"
          style={{ clipPath: "polygon(0 0, 100% 0, 92% 100%, 0 100%)" }}
        />
        <div className="relative mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-xs font-semibold sm:px-6 sm:text-sm">
          <div className="inline-flex items-center gap-2 rounded bg-white/10 px-2.5 py-1 text-white">
            <span
              aria-hidden="true"
              className="inline-flex h-3.5 w-5 flex-col overflow-hidden rounded-[2px] border border-white/20"
            >
              <span className="h-1/3 w-full bg-[#ff9933]" />
              <span className="h-1/3 w-full bg-white" />
              <span className="h-1/3 w-full bg-[#138808]" />
            </span>
            <span>India</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="tel:+919695913043"
              className="hidden items-center gap-1.5 font-semibold text-zinc-950 hover:underline sm:inline-flex"
            >
              <span>+91-9695913043</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 font-bold text-zinc-950 hover:underline"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 4 14.5v-9Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M7.5 8h5M7.5 11.5h3.5" strokeLinecap="round" />
              </svg>
              <span>Enroll Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar with ONLY the 5 requested options */}
      <div className="border-b-2 border-[#f59e0b] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <BrandLogo />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-2 md:flex lg:gap-4"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={
                  "featured" in item && item.featured
                    ? "rounded-md bg-[#fdf3e3] px-4 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-[#fae6c7]"
                    : "rounded-md px-3.5 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-amber-50 hover:text-amber-700"
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-50 md:hidden"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Primary"
            className="border-t border-zinc-100 bg-white px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  onClick={() => setMobileOpen(false)}
                  className={
                    "featured" in item && item.featured
                      ? "rounded-lg bg-[#fdf3e3] px-3.5 py-2.5 text-sm font-semibold text-zinc-900"
                      : "rounded-lg px-3.5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-amber-50"
                  }
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
