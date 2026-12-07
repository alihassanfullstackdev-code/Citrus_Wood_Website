"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShoppingCart, X } from "lucide-react";
import CitrusWoodLogo from "./CitrusWoodLogo";
import { useCart } from "@/context/CartContext";
import { CONTACT_INFO } from "@/data/product";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "10kg Crate", href: "/#kinnow-crate" },
  { label: "Our Story", href: "/#story-compare" },
  { label: "Farm To Door", href: "/#farm-to-door" },
  { label: "Gifting", href: "/#gifting" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { crates, isHydrated, openDrawer, addCrateFast } = useCart();

  return (
    <header className="relative z-40 w-full bg-[#1d4935] border-b border-[#c8dc83]/30">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 h-[84px] lg:h-[90px] flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <Link
          href="/"
          className="shrink-0 flex items-center focus:outline-none"
          aria-label="Citrus Wood Home"
        >
          <CitrusWoodLogo size="sm" />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[15px] xl:text-[16px] font-medium text-[#fffaf0]/90 hover:text-[#c8dc83] transition-colors leading-[1.2] whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Cart + Phone (Desktop) */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open Shopping Cart"
            className="relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-[#f28a32] hover:bg-[#dc7620] text-[#fffaf0] transition-all active:scale-95 shrink-0 shadow-sm cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" strokeWidth={2.1} />
            {isHydrated && crates > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[21px] h-[21px] px-1 rounded-full bg-[#183b2b] border-2 border-[#c8dc83] text-[#fffaf0] text-[11px] font-bold flex items-center justify-center">
                {crates}
              </span>
            )}
          </button>

          <a
            href={CONTACT_INFO.phoneHref}
            aria-label="Call Citrus Wood"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-[#2c6046] hover:bg-[#f28a32] text-[#fffaf0] border border-[#c8dc83]/35 transition-colors shrink-0"
          >
            <Phone className="w-4 h-4" strokeWidth={2.2} />
          </a>

          <a
            href={CONTACT_INFO.phoneHref}
            className="flex flex-col leading-tight text-[#fffaf0] hover:text-[#c8dc83] transition-colors pl-0.5 whitespace-nowrap shrink-0"
          >
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#c8dc83]">
              CALL US TODAY
            </span>
            <span className="text-[18px] xl:text-[20px] font-bold tracking-[-0.02em]">
              {CONTACT_INFO.phoneDisplay}
            </span>
          </a>
        </div>

        {/* Right: Mobile Cart + Hamburger */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open Shopping Cart"
            className="relative inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[#f28a32] hover:bg-[#dc7620] text-white transition-all active:scale-95 cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" strokeWidth={2.1} />
            {isHydrated && crates > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1 rounded-full bg-[#183b2b] border-2 border-[#c8dc83] text-white text-[10px] font-bold flex items-center justify-center">
                {crates}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center w-[42px] h-[42px] text-[#fffaf0] focus:outline-none"
          >
            {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="lg:hidden absolute left-0 right-0 top-full bg-[#fffaf0] shadow-xl border-b border-[#d6d2c2] z-50">
          <nav className="flex flex-col divide-y divide-[#ebe5d6]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-6 py-4 text-[17px] font-medium text-[#183b2b] hover:bg-[#f8f3e8] hover:text-[#f28a32] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="px-6 py-4 flex items-center justify-between bg-[#f8f3e8]">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-bold text-[#183b2b]"
              >
                <Phone className="w-4 h-4 text-[#f28a32]" />
                {CONTACT_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  addCrateFast(1);
                }}
                className="px-4 py-2 rounded-full bg-[#1d4935] hover:bg-[#f28a32] text-[#fffaf0] text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
              >
                Add 10kg Crate
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
