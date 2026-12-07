import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import CitrusWoodLogo from "./CitrusWoodLogo";
import { CONTACT_INFO } from "@/data/product";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative w-full bg-[#1d4935] text-[#fffaf0] overflow-hidden border-t border-[#c8dc83]/25"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[75px] py-14 lg:py-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 z-10">
            <Link href="/" aria-label="Citrus Wood Home">
              <CitrusWoodLogo size="lg" />
            </Link>

            <p className="font-display italic text-[18px] text-[#c8dc83]">
              Sargodha&apos;s finest winter harvest &mdash; exclusively in 10kg crates.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3.5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Citrus Wood Facebook"
                className="w-10 h-10 rounded-full bg-[#fffaf0]/10 border border-[#c8dc83]/40 text-[#fffaf0] hover:bg-[#f28a32] hover:border-[#f28a32] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Citrus Wood Instagram"
                className="w-10 h-10 rounded-full bg-[#fffaf0]/10 border border-[#c8dc83]/40 text-[#fffaf0] hover:bg-[#f28a32] hover:border-[#f28a32] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 stroke-current" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Citrus Wood TikTok"
                className="w-10 h-10 rounded-full bg-[#fffaf0]/10 border border-[#c8dc83]/40 text-[#fffaf0] hover:bg-[#f28a32] hover:border-[#f28a32] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.81a4.85 4.85 0 0 1-1-.12z" />
                </svg>
              </a>
            </div>

            {/* Contact Row */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[16px] text-[#fffaf0]/90">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2.5 hover:text-[#c8dc83] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#f28a32] shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 hover:text-[#c8dc83] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#f28a32] shrink-0" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-[#c8dc83]/85">
              <Link href="/shop" className="hover:text-[#fffaf0] transition-colors">
                Shop 10kg Crate
              </Link>
              <Link
                href="/product/citrus-wood-10kg-kinnow-crate"
                className="hover:text-[#fffaf0] transition-colors"
              >
                Kinnow Details
              </Link>
              <Link href="/cart" className="hover:text-[#fffaf0] transition-colors">
                Cart
              </Link>
              <Link href="/checkout" className="hover:text-[#fffaf0] transition-colors">
                Checkout
              </Link>
            </div>

            <p className="text-[13px] tracking-[0.06em] uppercase text-[#fffaf0]/65 pt-1">
              &copy; 2026 Citrus Wood PK &middot; Exclusively 10kg Sargodha Kinnow Crates.
            </p>
          </div>

          {/* Right Column: Fine Editorial Botanical Kinnow Crest & Branch */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center pointer-events-none select-none">
            <svg
              viewBox="0 0 420 300"
              className="w-[260px] sm:w-[340px] lg:w-[400px] h-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Subtle editorial orbit rings inspired by orange-demo */}
              <circle
                cx="235"
                cy="155"
                r="118"
                stroke="#c8dc83"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <circle
                cx="235"
                cy="155"
                r="94"
                stroke="#c8dc83"
                strokeOpacity="0.18"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              {/* Delicate woody citrus twig */}
              <path
                d="M392 44C330 78 278 122 214 162C162 194 114 212 52 232"
                stroke="#c8dc83"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M312 96C282 82 252 74 220 76"
                stroke="#c8dc83"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M238 148C204 134 166 130 132 142"
                stroke="#c8dc83"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Fine engraved citrus leaves */}
              <g stroke="#c8dc83" strokeWidth="1.35" fill="#2c6046" fillOpacity="0.45">
                <path d="M298 68C322 36 364 34 382 48C362 76 324 86 298 68Z" />
                <path d="M226 78C242 42 280 34 306 46C288 76 254 90 226 78Z" />
                <path d="M162 122C182 88 220 80 246 96C226 126 190 136 162 122Z" />
                <path d="M92 174C116 142 156 136 182 154C160 184 122 194 92 174Z" />
                <path d="M46 232C70 202 108 196 134 212C112 242 74 250 46 232Z" />
                <path d="M318 124C348 114 382 126 396 150C368 164 334 154 318 124Z" />
              </g>

              {/* Leaf veins */}
              <g stroke="#c8dc83" strokeOpacity="0.65" strokeWidth="0.9">
                <path d="M304 65L372 48" />
                <path d="M232 74L296 48" />
                <path d="M168 119L236 98" />
                <path d="M98 171L172 155" />
                <path d="M54 228L124 214" />
                <path d="M324 127L386 146" />
              </g>

              {/* Main Sun-Kissed Kinnow */}
              <circle cx="294" cy="196" r="52" fill="url(#cwOrangeMain)" />
              <circle
                cx="294"
                cy="196"
                r="52"
                stroke="#fffaf0"
                strokeOpacity="0.45"
                strokeWidth="1.4"
              />
              {/* Subtle highlight & calyx */}
              <ellipse
                cx="276"
                cy="176"
                rx="14"
                ry="8"
                transform="rotate(-28 276 176)"
                fill="#fffaf0"
                opacity="0.22"
              />
              <circle cx="294" cy="147" r="4" fill="#c8dc83" />

              {/* Second Kinnow */}
              <circle cx="204" cy="222" r="40" fill="url(#cwOrangeSub)" />
              <circle
                cx="204"
                cy="222"
                r="40"
                stroke="#fffaf0"
                strokeOpacity="0.4"
                strokeWidth="1.2"
              />
              <ellipse
                cx="190"
                cy="206"
                rx="10"
                ry="6"
                transform="rotate(-28 190 206)"
                fill="#fffaf0"
                opacity="0.22"
              />
              <circle cx="204" cy="184" r="3.4" fill="#c8dc83" />

              {/* Delicate Citrus Blossoms */}
              {[
                { cx: 256, cy: 132, s: 0.9 },
                { cx: 224, cy: 162, s: 0.72 },
              ].map((flower, idx) => (
                <g
                  key={idx}
                  transform={`translate(${flower.cx}, ${flower.cy}) scale(${flower.s})`}
                >
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <ellipse
                      key={deg}
                      cx="0"
                      cy="-9"
                      rx="4.2"
                      ry="8"
                      transform={`rotate(${deg})`}
                      fill="#fffaf0"
                      fillOpacity="0.92"
                    />
                  ))}
                  <circle cx="0" cy="0" r="3.6" fill="#f28a32" />
                </g>
              ))}

              <defs>
                <radialGradient id="cwOrangeMain" cx="32%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#ffb973" />
                  <stop offset="50%" stopColor="#f28a32" />
                  <stop offset="100%" stopColor="#b85712" />
                </radialGradient>
                <radialGradient id="cwOrangeSub" cx="32%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#ffc182" />
                  <stop offset="52%" stopColor="#f28a32" />
                  <stop offset="100%" stopColor="#a84e0f" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
