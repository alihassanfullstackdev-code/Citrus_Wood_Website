"use client";

import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { PRODUCT, formatPKR } from "@/data/product";
import { useCart } from "@/context/CartContext";

export default function ShopPage() {
  const { addCrateFast } = useCart();

  const handleQuickAdd = () => {
    addCrateFast(1);
  };

  return (
    <div className="w-full bg-[#f8f3e8] py-10 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav className="text-[14px] text-[#777b68] mb-4">
          <Link href="/" className="hover:text-[#f28a32]">
            Home
          </Link>{" "}
          / <span className="text-[#183b2b] font-semibold">Shop</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#d6d2c2] pb-6">
          <div>
            <h1 className="font-display font-bold text-[38px] sm:text-[48px] text-[#183b2b] leading-tight">
              Citrus Wood <em className="italic font-semibold text-[#b77b42]">Shop</em>
            </h1>
            <p className="text-[16px] text-[#666b5b] mt-1">
              Showing our single signature product &mdash; Exclusively 10kg Sargodha Kinnow Crate
            </p>
          </div>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#fffaf0] border border-[#d6d2c2] text-[13px] font-semibold text-[#1d4935]">
            10 Kg Crate Only &middot; Direct from Sargodha
          </span>
        </div>

        {/* Single Signature Product Card */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="rounded-[16px] bg-[#fffaf0] border border-[#d6d2c2] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <Link
              href={`/product/${PRODUCT.slug}`}
              className="relative aspect-[4/3.5] bg-[#183b2b] overflow-hidden block group"
            >
              <img
                src={PRODUCT.images[0].src}
                alt={PRODUCT.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1d4935] text-[#c8dc83] text-[11px] font-bold uppercase tracking-wider">
                10 Kg Crate Only
              </span>
            </Link>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#777b68]">
                  Sargodha Kinnow
                </p>
                <Link href={`/product/${PRODUCT.slug}`}>
                  <h2 className="mt-1 font-display font-bold text-[24px] leading-snug text-[#183b2b] hover:text-[#f28a32] transition-colors">
                    {PRODUCT.name}
                  </h2>
                </Link>

                <div className="flex items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#f28a32] text-[#f28a32]" />
                  ))}
                  <span className="ml-1 text-[13px] text-[#777b68]">
                    (48 / 54 Size)
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-extrabold text-[24px] text-[#1d4935]">
                    {formatPKR(PRODUCT.singleCratePrice)}
                  </span>
                  <span className="text-[14px] text-[#777b68]">
                    1 Crate &middot; 2 Crates {formatPKR(PRODUCT.bundleTwoCratePrice)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="flex-1 h-[48px] rounded-full bg-[#1d4935] hover:bg-[#f28a32] text-[#fffaf0] font-bold text-[14px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Order 10kg Crate
                </button>
                <Link
                  href={`/product/${PRODUCT.slug}`}
                  className="px-5 h-[48px] rounded-full border border-[#1d4935] text-[#1d4935] hover:bg-[#1d4935] hover:text-[#fffaf0] font-bold text-[14px] flex items-center justify-center transition-colors"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
