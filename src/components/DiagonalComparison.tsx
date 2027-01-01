"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export default function DiagonalComparison() {
  const [split, setSplit] = useState(50);
  const [isAutoSliding, setIsAutoSliding] = useState(true);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phaseRef = useRef(0);

  // Smooth continuous auto-slide animation (oscillates cleanly between 20% and 80%)
  useEffect(() => {
    if (!isAutoSliding) return;
    let rafId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      phaseRef.current += dt * 0.95; // smooth calm storytelling pace
      const nextSplit = 50 + Math.sin(phaseRef.current) * 30;
      setSplit(nextSplit);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isAutoSliding]);

  const pauseAndScheduleResume = () => {
    setIsAutoSliding(false);
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      // Sync sine phase to current slider position so resume has zero jump
      const clamped = Math.max(-1, Math.min(1, (split - 50) / 30));
      phaseRef.current = Math.asin(clamped);
      setIsAutoSliding(true);
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const slantOffset = 3.2;
  const topX = Math.min(100, Math.max(0, split + slantOffset));
  const bottomX = Math.min(100, Math.max(0, split - slantOffset));

  return (
    <section
      id="story-compare"
      className="w-full bg-[#f8f3e8] pt-16 pb-20 lg:pt-24 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Storytelling Header — generous breathing room from the top marquee banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 lg:mb-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#758064] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#f28a32]" />
              CHAPTER 01 &mdash; THE CITRUS WOOD STORY
            </p>
            <h2 className="font-display font-bold text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.04] tracking-[-0.03em] text-[#183b2b]">
              Why we left the
              <br />
              <em className="italic font-semibold text-[#b77b42]">local peti behind.</em>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.75] text-[#5c6252]">
              Ordinary mandi crates stack unwashed, mixed-grade fruit inside rough wooden
              slats &mdash; bruising the peel before it ever reaches your table. We set out
              to honor Sargodha&apos;s finest winter harvest in a single, spotless{" "}
              <strong className="text-[#183b2b]">10kg protective crate</strong>.
            </p>
          </div>
        </div>

        {/* Auto-Sliding Diagonal Comparison Showcase */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-[18px] overflow-hidden select-none shadow-xl border border-[#d6d2c2] bg-[#183b2b]">
          {/* Right / Base Layer: LOCAL PETI (unpolished raw harvest contrast) */}
          <img
            src="/images/step-1-orchard.jpg"
            loading="lazy"
            decoding="async"
            alt="Unwashed raw local mandi oranges"
            className="absolute inset-0 w-full h-full object-cover sepia-[0.38] saturate-[0.65] brightness-[0.82] contrast-[0.95]"
            draggable={false}
          />
          <div className="pointer-events-none absolute inset-0 bg-[#3d2e1a]/25" />

          {/* Left / Clipped Layer: CITRUS WOOD */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: `polygon(0 0, ${topX}% 0, ${bottomX}% 100%, 0 100%)`,
            }}
          >
            <img
              src="/images/product-box-2.jpg"
              loading="lazy"
              decoding="async"
              alt="Citrus Wood polished 10kg Sargodha Kinnow Crate"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>

          {/* Slanted White Divider Line */}
          <div
            className="pointer-events-none absolute top-[-6%] bottom-[-6%] w-[4px] bg-[#fffaf0] shadow-[0_0_16px_rgba(0,0,0,0.45)]"
            style={{
              left: `${split}%`,
              transform: "translateX(-50%) skewX(-6.1deg)",
            }}
          />

          {/* Circular Citrus Orange Drag Handle */}
          <div
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[52px] h-[52px] sm:w-[62px] sm:h-[62px] rounded-full bg-[#f28a32] border-[3px] border-[#fffaf0] shadow-xl flex items-center justify-center text-white"
            style={{ left: `${split}%` }}
          >
            <ChevronLeft className="w-4 h-4 -mr-0.5" strokeWidth={3} />
            <ChevronRight className="w-4 h-4 -ml-0.5" strokeWidth={3} />
          </div>

          {/* Top-Left Badge: CITRUS WOOD */}
          <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#1d4935] border border-[#c8dc83]/50 text-[#fffaf0] font-bold text-[11px] sm:text-[13px] tracking-[0.12em] uppercase shadow-md">
            CITRUS WOOD &middot; 10 KG
          </div>

          {/* Top-Right Badge: LOCAL PETI */}
          <div className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-6 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#f28a32] text-[#fffaf0] font-bold text-[11px] sm:text-[13px] tracking-[0.12em] uppercase shadow-md">
            LOCAL PETI
          </div>

          {/* Bottom Storytelling Status Pill */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#183b2b]/80 backdrop-blur-sm text-[#fffaf0] text-[11px] sm:text-[12px] font-semibold tracking-wider uppercase flex items-center gap-2 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-[#c8dc83]" />
            {isAutoSliding ? "Auto-Comparing • Drag to Inspect" : "Manual Compare Mode"}
          </div>

          {/* Interactive Range Control Overlay */}
          <input
            type="range"
            min={8}
            max={92}
            step={0.2}
            value={split}
            onPointerDown={pauseAndScheduleResume}
            onTouchStart={pauseAndScheduleResume}
            onChange={(e) => {
              pauseAndScheduleResume();
              setSplit(Number(e.target.value));
            }}
            aria-label="Compare Citrus Wood 10kg Kinnow Crate vs Local Peti"
            className="cw-diagonal-range absolute inset-0 w-full h-full opacity-0 z-20"
          />
        </div>

        {/* Storytelling Two-Column Comparison Notes — 6/6 side-by-side even on mobile */}
        <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-5">
          <div className="rounded-[14px] bg-[#fffaf0] border border-[#d6d2c2] p-3.5 sm:p-6 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#1d4935] text-[#c8dc83] font-bold text-[12px] sm:text-[13px] flex items-center justify-center shrink-0">
              01
            </span>
            <div>
              <h3 className="font-display font-bold text-[15px] sm:text-[21px] leading-snug text-[#183b2b]">
                Citrus Wood 10kg Crate
              </h3>
              <p className="mt-1 sm:mt-1.5 text-[12px] sm:text-[14.5px] leading-[1.55] sm:leading-[1.65] text-[#666b5b]">
                Hand-clipped in Sargodha, mist-washed, waxed for shine, graded to
                48/54 size, and cushioned inside our 10kg protective crate.
              </p>
            </div>
          </div>

          <div className="rounded-[14px] bg-[#f0ecdf] border border-[#d6d2c2] p-3.5 sm:p-6 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#f28a32]/20 text-[#b77b42] font-bold text-[12px] sm:text-[13px] flex items-center justify-center shrink-0">
              02
            </span>
            <div>
              <h3 className="font-display font-bold text-[15px] sm:text-[21px] leading-snug text-[#183b2b]">
                Local Mandi Peti
              </h3>
              <p className="mt-1 sm:mt-1.5 text-[12px] sm:text-[14.5px] leading-[1.55] sm:leading-[1.65] text-[#666b5b]">
                Rough splintered wooden slats, unwashed dusty skins, mixed small
                fruit hidden underneath, and heavy transit bruising.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
