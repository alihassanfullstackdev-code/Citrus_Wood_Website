"use client";

import React, { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function KinnowCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 2,
    hours: 14,
    minutes: 38,
    seconds: 42,
  });

  useEffect(() => {
    const targetTime = Date.now() + (2 * 86400 + 14 * 3600 + 38 * 60 + 42) * 1000;
    const timer = setInterval(() => {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: String(timeLeft.days).padStart(2, "0") },
    { label: "Hours", value: String(timeLeft.hours).padStart(2, "0") },
    { label: "Minutes", value: String(timeLeft.minutes).padStart(2, "0") },
    { label: "Seconds", value: String(timeLeft.seconds).padStart(2, "0") },
  ];

  return (
    <section className="w-full bg-[#f8f3e8] py-12 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="relative rounded-[28px] lg:rounded-[44px] overflow-hidden bg-[#fffaf0] border border-[#d6d2c2] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Orchard Kinnow Visual */}
            <div className="lg:col-span-5 h-[220px] sm:h-[280px] lg:h-[340px] relative overflow-hidden">
              <img
                src="/images/product-box-3.jpg"
                loading="lazy"
                decoding="async"
                alt="Fresh Sargodha Kinnow Harvest Batch"
                className="w-full h-full object-cover"
              />
              <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#fffaf0] to-transparent" />
            </div>

            {/* Right Live Countdown */}
            <div className="lg:col-span-7 px-6 py-8 sm:px-10 lg:pr-16 lg:pl-6 text-center lg:text-left">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#758064] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#f28a32]" />
                PEAK WINTER SARGODHA HARVEST
              </p>
              <h2 className="font-display font-bold text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.08] tracking-[-0.02em] text-[#183b2b]">
                Next Fresh 10kg{" "}
                <em className="italic font-semibold text-[#b77b42]">Kinnow Dispatch</em>
              </h2>

              <div className="mt-6 grid grid-cols-4 gap-3 sm:gap-5 max-w-[540px] mx-auto lg:mx-0">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-[14px] bg-[#f8f3e8] border border-[#d6d2c2] py-3 sm:py-4 px-2"
                  >
                    <span className="font-bold text-[34px] sm:text-[50px] lg:text-[60px] leading-[1.05] text-[#183b2b] tabular-nums">
                      {unit.value}
                    </span>
                    <span className="font-display italic font-semibold text-[13px] sm:text-[17px] text-[#b77b42] mt-1">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
