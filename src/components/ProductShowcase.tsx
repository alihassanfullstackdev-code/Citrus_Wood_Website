"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Package,
  Scale,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { PRODUCT, calculateCratePricing, formatPKR } from "@/data/product";
import { useCart } from "@/context/CartContext";

interface ProductShowcaseProps {
  showDescription?: boolean;
}

export default function ProductShowcase({ showDescription = false }: ProductShowcaseProps) {
  const { addCrateFast } = useCart();

  const [activeSlide, setActiveSlide] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [isGalleryVisible, setIsGalleryVisible] = useState(false);
  const [tierMode, setTierMode] = useState<"single" | "double" | "bulk">("single");
  const [bulkCrates, setBulkCrates] = useState(3);
  const [justAdded, setJustAdded] = useState(false);

  const selectedCrates =
    tierMode === "single" ? 1 : tierMode === "double" ? 2 : bulkCrates;
  const pricing = calculateCratePricing(selectedCrates);
  const singlePricing = calculateCratePricing(1);
  const doublePricing = calculateCratePricing(2);
  const bulkPricing = calculateCratePricing(bulkCrates);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    if (!("IntersectionObserver" in window)) {
      setIsGalleryVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setIsGalleryVisible(entry.isIntersecting);
    }, { threshold: 0.1 });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isGalleryPaused || !isGalleryVisible) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PRODUCT.images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isGalleryPaused, isGalleryVisible]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? PRODUCT.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === PRODUCT.images.length - 1 ? 0 : prev + 1));
  };

  const handleAddToCart = () => {
    addCrateFast(selectedCrates);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section
      id="kinnow-crate"
      className="w-full bg-[#f8f3e8] pt-14 pb-20 lg:pt-[76px] lg:pb-[108px]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[44px] items-start">
          {/* Left Column: Auto-Sliding Gallery + Thumbnails */}
          <div
            ref={galleryRef}
            className="lg:col-span-5 flex flex-col gap-3.5"
            onMouseEnter={() => setIsGalleryPaused(true)}
            onMouseLeave={() => setIsGalleryPaused(false)}
          >
            <div className="relative w-full aspect-[4/4.2] sm:aspect-[4/3.8] lg:h-[540px] lg:aspect-auto rounded-[18px] overflow-hidden bg-[#ebe6da] shadow-md border border-[#d6d2c2]">
              <img
                src={PRODUCT.images[activeSlide].src}
                loading={showDescription ? "eager" : "lazy"}
                decoding="async"
                alt={PRODUCT.images[activeSlide].alt}
                className="w-full h-full object-cover transition-all duration-500"
              />

              {/* 10kg Only Badge */}
              <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#1d4935]/95 backdrop-blur-sm border border-[#c8dc83]/60 text-[#fffaf0] text-[11px] font-bold tracking-[0.14em] uppercase">
                Exclusively 10 KG Crate
              </div>

              {/* Prev / Next Arrows */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#183b2b]/65 hover:bg-[#f28a32] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#183b2b]/65 hover:bg-[#f28a32] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Slide Progress Dots */}
              <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#183b2b]/65 backdrop-blur-sm">
                {PRODUCT.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveSlide(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === i ? "w-6 bg-[#f28a32]" : "w-2 bg-white/60 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-5 gap-2.5">
              {PRODUCT.images.map((img, index) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`View slide ${index + 1}`}
                  className={`relative aspect-square rounded-[10px] overflow-hidden border-2 transition-all cursor-pointer bg-[#ebe6da] ${
                    activeSlide === index
                      ? "border-[#f28a32] ring-2 ring-[#f28a32]/30"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.src}
                    loading="lazy"
                    decoding="async"
                    alt={img.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: 10kg Crate Buy Box (Rs 4,200 / 2 Crates for Rs 8,000) */}
          <div className="lg:col-span-7 flex flex-col">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#758064] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#f28a32]" />
              NATURAL &amp; FRESH KINNOW &middot; 10 KG CRATE ONLY
            </p>

            <h2 className="font-display font-bold text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.06] tracking-[-0.03em] text-[#183b2b]">
              Farm-Fresh Sargodha
              <br />
              <em className="italic font-semibold text-[#b77b42]">10kg Kinnow Crate</em>
            </h2>

            {/* 5-Star Rating */}
            <div className="flex items-center gap-2 mt-3.5">
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#f28a32] text-[#f28a32]" />
                ))}
              </div>
              <span className="text-[14px] font-medium text-[#777b68]">
                ({PRODUCT.reviewCount} verified Kinnow lovers across Pakistan)
              </span>
            </div>

            {showDescription && (
              <p className="mt-4 text-[16px] leading-[1.7] text-[#555b4b]">
                {PRODUCT.description}
              </p>
            )}

            {/* 3 Spec Pills — 4/4/4 in one row on mobile (icons only on mobile, full on sm+) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-5">
              <div
                title="Packaging: 10 Kg Crate Only"
                className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 px-2 py-3 sm:px-4 sm:py-3 rounded-[12px] bg-[#fffaf0] border border-[#d6d2c2]"
              >
                <div className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-[#e9f0df] text-[#1d4935] flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5" />
                </div>
                <div className="hidden sm:block leading-tight">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#777b68]">
                    Packaging
                  </p>
                  <p className="text-[15px] font-bold text-[#183b2b]">
                    10 Kg Crate Only
                  </p>
                </div>
              </div>

              <div
                title="Grade & Size: 48 / 54 Kinnow"
                className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 px-2 py-3 sm:px-4 sm:py-3 rounded-[12px] bg-[#fffaf0] border border-[#d6d2c2]"
              >
                <div className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-[#e9f0df] text-[#1d4935] flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
                <div className="hidden sm:block leading-tight">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#777b68]">
                    Grade &amp; Size
                  </p>
                  <p className="text-[15px] font-bold text-[#183b2b]">
                    48 / 54 Kinnow
                  </p>
                </div>
              </div>

              <div
                title="Delivery: Across Pakistan"
                className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 px-2 py-3 sm:px-4 sm:py-3 rounded-[12px] bg-[#fffaf0] border border-[#d6d2c2]"
              >
                <div className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-[#e9f0df] text-[#1d4935] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div className="hidden sm:block leading-tight">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#777b68]">
                    Delivery
                  </p>
                  <p className="text-[15px] font-bold text-[#183b2b]">
                    Across Pakistan
                  </p>
                </div>
              </div>
            </div>

            {/* Official 10kg Crate Info Banner */}
            <div className="mt-5 rounded-[14px] bg-[#fffaf0] border border-[#d6d2c2] p-4 flex items-center gap-4">
              <div className="w-20 h-16 rounded-[10px] overflow-hidden bg-[#ebe6da] shrink-0 border border-[#d6d2c2]">
                <img
                  src="/images/product-box-1.jpg"
                  loading="lazy"
                  decoding="async"
                  alt="Citrus Wood 10kg Green Box"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1d4935] bg-[#c8dc83]/50 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Sirf 10kg Crate Hi Hota Hai
                </span>
                <p className="mt-1 text-[13.5px] text-[#555b4b]">
                  Premium Organic Harvest &bull; Weight: <strong>10 Kg per Crate</strong>. Buy 2 crates together and save <strong>Rs 400</strong>!
                </p>
              </div>
            </div>

            {/* 1 Crate (Rs 4,200) | 2 Crates (Rs 8,000) | 2+ Crates Bulk (Rs 4,000/crate) */}
            <div className="mt-5 rounded-[14px] bg-[#f0ecdf] p-4 sm:p-5 border border-[#d6d2c2]">
              <p className="text-[14px] font-bold text-[#183b2b] mb-3">
                Choose Your 10kg Crate Deal
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                {/* 1 Crate = Rs 4,200 */}
                <button
                  type="button"
                  onClick={() => setTierMode("single")}
                  className={`text-left rounded-[12px] p-3.5 sm:p-4 flex flex-col justify-between transition-all cursor-pointer ${
                    tierMode === "single"
                      ? "bg-[#fffaf0] border-2 border-[#f28a32] shadow-sm"
                      : "bg-[#fffaf0]/80 border border-[#d6d2c2] hover:border-[#f28a32]/60"
                  }`}
                >
                  <div>
                    <p className="text-[13px] sm:text-[15px] font-bold text-[#183b2b] leading-tight">
                      1 Crate (10 kg)
                    </p>
                    <p className="text-[11px] sm:text-[12px] text-[#777b68] mt-0.5">
                      Single 10kg Kinnow Box
                    </p>
                  </div>
                  <div className="mt-2.5">
                    <p className="text-[22px] sm:text-[28px] font-extrabold text-[#183b2b]">
                      {formatPKR(singlePricing.total)}
                    </p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#f0ecdf] text-[#555b4b] text-[10px] sm:text-[11px] font-bold uppercase">
                      Standard 10kg Rate
                    </span>
                  </div>
                </button>

                {/* 2 Crates = Rs 8,000 (Save Rs 400!) */}
                <button
                  type="button"
                  onClick={() => setTierMode("double")}
                  className={`text-left rounded-[12px] p-3.5 sm:p-4 flex flex-col justify-between transition-all cursor-pointer ${
                    tierMode === "double"
                      ? "bg-[#eef5e4] border-2 border-[#1d4935] shadow-sm"
                      : "bg-[#eef5e4]/80 border border-[#a5c589] hover:border-[#1d4935]"
                  }`}
                >
                  <div>
                    <p className="text-[13px] sm:text-[15px] font-bold text-[#1d4935] leading-tight">
                      2 Crates (2 &times; 10 kg)
                    </p>
                    <p className="text-[11px] sm:text-[12px] text-[#556b4d] mt-0.5">
                      Rs 4,000 / crate &bull; Family Pack
                    </p>
                  </div>
                  <div className="mt-2.5">
                    <div className="flex items-baseline gap-2">
                      <p className="text-[22px] sm:text-[28px] font-extrabold text-[#1d4935]">
                        {formatPKR(doublePricing.total)}
                      </p>
                      <span className="text-[12px] sm:text-[14px] line-through text-[#777b68]">
                        {formatPKR(doublePricing.regularTotal)}
                      </span>
                    </div>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#c8dc83] text-[#183b2b] text-[10px] sm:text-[11px] font-extrabold tracking-wide uppercase">
                      SAVE {formatPKR(doublePricing.bundleSavings)}!
                    </span>
                  </div>
                </button>

                {/* 2+ Crates Bulk Option — Rs 4,000 per crate for ANY quantity > 2 */}
                <div
                  onClick={() => setTierMode("bulk")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setTierMode("bulk");
                  }}
                  className={`col-span-2 rounded-[12px] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all cursor-pointer ${
                    tierMode === "bulk"
                      ? "bg-[#eef5e4] border-2 border-[#1d4935] shadow-sm"
                      : "bg-[#fffaf0]/90 border border-[#d6d2c2] hover:border-[#1d4935]/70"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[14px] sm:text-[16px] font-bold text-[#1d4935]">
                        More Than 2 Crates (3+ Crates Bulk Deal)
                      </p>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#c8dc83] text-[#183b2b] text-[10px] sm:text-[11px] font-extrabold uppercase">
                        Rs 4,000 / Crate
                      </span>
                    </div>
                    <p className="text-[12px] sm:text-[13px] text-[#556b4d] mt-1">
                      2 se zyada jitne bhi 10kg crates lein, har crate sirf{" "}
                      <strong>Rs 4,000</strong> ki paregi! ({bulkCrates} Crates ={" "}
                      <strong>{formatPKR(bulkPricing.total)}</strong> &middot; Save{" "}
                      <strong>{formatPKR(bulkPricing.bundleSavings)}</strong>)
                    </p>
                  </div>

                  {/* Bulk Quantity Stepper */}
                  <div
                    className="inline-flex items-center self-start sm:self-center h-[42px] rounded-full bg-white border border-[#1d4935]/35 overflow-hidden shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setTierMode("bulk");
                        setBulkCrates((c) => Math.max(3, c - 1));
                      }}
                      aria-label="Decrease bulk crates"
                      className="w-10 h-full font-bold text-[18px] text-[#183b2b] hover:bg-[#f0ecdf] cursor-pointer"
                    >
                      &minus;
                    </button>
                    <span className="min-w-[68px] px-2 text-center font-bold text-[14px] text-[#183b2b]">
                      {bulkCrates} Crates
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setTierMode("bulk");
                        setBulkCrates((c) => Math.min(100, c + 1));
                      }}
                      aria-label="Increase bulk crates"
                      className="w-10 h-full font-bold text-[18px] text-[#183b2b] hover:bg-[#f0ecdf] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[13px] font-semibold text-[#183b2b]/85 leading-snug">
                Same price for UBL Bank Transfer, JazzCash, Easypaisa &amp; Cash on Delivery. Free delivery across Pakistan!
              </p>
            </div>

            {/* Instant ADD TO CART Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className={`mt-5 w-full h-[58px] rounded-full font-bold text-[15px] sm:text-[16px] tracking-[0.08em] uppercase shadow-md hover:shadow-lg transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2.5 ${
                justAdded
                  ? "bg-[#2c6046] text-[#c8dc83]"
                  : "bg-[#1d4935] hover:bg-[#f28a32] text-[#fffaf0]"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-5 h-5" strokeWidth={2.8} />
                  ADDED TO CART!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  ADD {selectedCrates}{" "}
                  {selectedCrates === 1 ? "CRATE" : "CRATES"} ({selectedCrates * 10} KG) &mdash;{" "}
                  {formatPKR(pricing.total)}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
