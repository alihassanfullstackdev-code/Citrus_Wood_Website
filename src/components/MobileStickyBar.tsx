"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCT, formatPKR } from "@/data/product";

export default function MobileStickyBar() {
  const { crates, addCrateFast, openDrawer } = useCart();

  const handleCheckout = () => {
    if (crates === 0) {
      addCrateFast(1);
    } else {
      openDrawer();
    }
  };

  return (
    <div className="md:hidden fixed bottom-2.5 left-3 right-3 z-50">
      <div className="rounded-[20px] bg-[#fffaf0] border border-[#d6d2c2] shadow-[0_8px_28px_rgba(24,59,43,0.18)] px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display font-bold text-[15px] text-[#183b2b] leading-tight truncate">
            Citrus Wood 10kg Crate
          </p>
          <p className="text-[12px] font-semibold text-[#777b68]">
            1 Crate {formatPKR(PRODUCT.singleCratePrice)} &middot;{" "}
            <strong className="text-[#1d4935]">2 for {formatPKR(PRODUCT.bundleTwoCratePrice)}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={handleCheckout}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1d4935] hover:bg-[#f28a32] active:scale-95 text-[#fffaf0] font-bold text-[13px] transition-all cursor-pointer"
        >
          {crates > 0 ? `Cart (${crates})` : "Add to Cart"}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
