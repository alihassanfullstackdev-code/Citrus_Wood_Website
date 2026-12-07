"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCT, formatPKR } from "@/data/product";

export default function CartPage() {
  const {
    crates,
    setCrates,
    addCrates,
    couponCode,
    couponDiscountPercent,
    applyCoupon,
    removeCoupon,
    pricing,
    isHydrated,
  } = useCart();

  const [couponOpen, setCouponOpen] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  if (!isHydrated) {
    return (
      <div className="w-full bg-[#F9F0E3] py-20 text-center font-urbanist text-[#58614E]">
        Loading your Citrus Wood cart...
      </div>
    );
  }

  const discountAmount = Math.round((pricing.advanceTotal * couponDiscountPercent) / 100);
  const finalAdvanceTotal = pricing.advanceTotal - discountAmount;

  return (
    <div className="w-full bg-[#F9F0E3] pt-10 pb-24 lg:pt-16 lg:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <nav className="font-urbanist text-[14px] text-[#58614E] mb-4">
          <Link href="/" className="hover:text-[#FB6801]">
            Home
          </Link>{" "}
          / <span className="text-black font-semibold">Cart</span>
        </nav>

        <h1 className="font-display font-black text-[38px] sm:text-[48px] text-black mb-8">
          Your <span className="text-[#FB6801]">Cart</span>
        </h1>

        {crates === 0 ? (
          <div className="rounded-[16px] bg-[#FDF9F1] border border-[#E2D6C5] p-10 sm:p-14 text-center max-w-[680px] mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#FFF0DA] text-[#FB6801] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display font-bold text-[28px] text-black">
              Your cart is currently empty
            </h2>
            <p className="mt-2 font-urbanist text-[16px] text-[#525252]">
              Add our signature farm-fresh 10kg Sargodha Kinnow Crate to get started.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => addCrates(1)}
                className="w-full sm:w-auto px-7 py-3.5 rounded-[8px] bg-[#FF6900] hover:bg-[#E95F00] text-white font-urbanist font-bold text-[16px] uppercase tracking-wider cursor-pointer transition-colors"
              >
                Add 1 Crate (10 kg) &mdash; {formatPKR(PRODUCT.singleCratePrice)}
              </button>
              <Link
                href="/"
                className="w-full sm:w-auto px-7 py-3.5 rounded-[8px] border border-[#323A17] text-[#323A17] hover:bg-[#323A17] hover:text-white font-urbanist font-bold text-[16px] transition-colors"
              >
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Line Item Table */}
            <div className="lg:col-span-8 rounded-[14px] bg-[#FDF9F1] border border-[#E2D6C5] overflow-hidden shadow-sm">
              <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-4 bg-[#F4E8D6] border-b border-[#E2D6C5] font-urbanist font-bold text-[13px] uppercase tracking-wider text-[#323A17]">
                <div className="col-span-7">Product</div>
                <div className="col-span-3 text-center">Quantity (10kg Crates)</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* Product Info */}
                <div className="sm:col-span-7 flex items-start gap-4">
                  <Link
                    href={`/product/${PRODUCT.slug}`}
                    className="w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] rounded-[10px] overflow-hidden bg-[#232810] shrink-0"
                  >
                    <img
                      src={PRODUCT.images[0].src}
                      alt={PRODUCT.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/product/${PRODUCT.slug}`}
                      className="font-display font-bold text-[20px] leading-snug text-black hover:text-[#FB6801] transition-colors"
                    >
                      {PRODUCT.name}
                    </Link>
                    <p className="mt-1 font-urbanist text-[14px] font-semibold text-[#286322]">
                      {formatPKR(pricing.advancePerCrate)} / 10kg crate (Advance) &middot;{" "}
                      <span className="text-[#58614E] font-medium">
                        COD {formatPKR(pricing.codPerCrate)}
                      </span>
                    </p>
                    <p className="mt-1 font-urbanist text-[13px] text-[#525252]">
                      Gross Weight: <strong>{pricing.weightKg} kg</strong> ({crates} &times; 10kg
                      crate) &middot; Sizes 48/54
                    </p>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="sm:col-span-3 flex items-center sm:justify-center gap-3">
                  <div className="inline-flex items-center h-[44px] rounded-[8px] bg-white border border-[#D7D0C5] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setCrates(crates - 1)}
                      aria-label="Decrease crates"
                      className="w-10 h-full font-bold text-[18px] text-[#30401F] hover:bg-[#F5ECD9] cursor-pointer"
                    >
                      &minus;
                    </button>
                    <span className="w-10 text-center font-urbanist font-bold text-[16px]">
                      {crates}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCrates(crates + 1)}
                      aria-label="Increase crates"
                      className="w-10 h-full font-bold text-[18px] text-[#30401F] hover:bg-[#F5ECD9] cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCrates(0)}
                    aria-label="Remove item"
                    className="p-2.5 rounded-[8px] text-[#7A3528] hover:bg-[#FCE9E6] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Line Total */}
                <div className="sm:col-span-2 flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 border-[#EAE0CF] pt-3 sm:pt-0">
                  <span className="sm:hidden font-urbanist text-[13px] font-semibold text-[#58614E]">
                    Advance Total:
                  </span>
                  <span className="font-urbanist font-extrabold text-[20px] text-black">
                    {formatPKR(pricing.advanceTotal)}
                  </span>
                  <span className="font-urbanist text-[12px] text-[#286322] font-semibold">
                    Save {formatPKR(pricing.advanceSavings)} vs COD
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Cart Totals */}
            <div className="lg:col-span-4 rounded-[14px] bg-[#FDF9F1] border border-[#E2D6C5] p-6 shadow-sm">
              <h2 className="font-display font-bold text-[24px] text-black pb-4 border-b border-[#E5DAC8]">
                Cart Totals
              </h2>

              {/* Coupon Accordion */}
              <div className="py-4 border-b border-[#E5DAC8]">
                <button
                  type="button"
                  onClick={() => setCouponOpen((v) => !v)}
                  className="w-full flex items-center justify-between font-urbanist font-bold text-[15px] text-[#30401F] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#FB6801]" />
                    Add a coupon
                  </span>
                  {couponOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {couponOpen && (
                  <form onSubmit={handleApplyCoupon} className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Try CITRUS10"
                      className="flex-1 h-[42px] px-3 rounded-[8px] bg-white border border-[#D4C7B4] font-urbanist text-[14px] focus:outline-none focus:border-[#FF6900]"
                    />
                    <button
                      type="submit"
                      className="px-4 h-[42px] rounded-[8px] bg-[#323A17] hover:bg-[#23290F] text-white font-urbanist font-bold text-[13px] uppercase cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponFeedback && (
                  <p
                    className={`mt-2 font-urbanist text-[13px] font-semibold ${
                      couponFeedback.ok ? "text-[#286322]" : "text-red-700"
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}

                {couponCode && (
                  <div className="mt-2.5 flex items-center justify-between px-3 py-1.5 rounded-[6px] bg-[#E8F3DC] text-[#275D22] font-urbanist text-[13px] font-bold">
                    <span>
                      {couponCode} ({couponDiscountPercent}% OFF)
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="underline text-xs cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Totals Summary */}
              <div className="py-4 space-y-2.5 font-urbanist text-[15px]">
                <div className="flex justify-between text-[#434343]">
                  <span>Total Weight</span>
                  <span className="font-bold text-black">{pricing.weightKg} kg</span>
                </div>
                <div className="flex justify-between text-[#434343]">
                  <span>Advance Subtotal</span>
                  <span className="font-bold text-black">{formatPKR(pricing.advanceTotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#286322] font-semibold">
                    <span>Coupon ({couponCode})</span>
                    <span>&minus;{formatPKR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#434343]">
                  <span>Nationwide Delivery</span>
                  <span className="font-bold text-[#286322]">Free</span>
                </div>
                <div className="pt-3 border-t border-[#E5DAC8] flex justify-between items-baseline">
                  <span className="font-bold text-[18px] text-black">Estimated Total</span>
                  <span className="font-extrabold text-[24px] text-[#286322]">
                    {formatPKR(finalAdvanceTotal)}
                  </span>
                </div>
                <p className="text-[12.5px] text-[#58614E]">
                  *COD total at checkout: <strong>{formatPKR(pricing.codTotal)}</strong>. Save{" "}
                  <strong>{formatPKR(pricing.advanceSavings)}</strong> with Advance Payment.
                </p>
              </div>

              <Link
                href="/checkout"
                className="mt-2 w-full h-[54px] rounded-full bg-[#1d4935] hover:bg-[#f28a32] text-[#fffaf0] font-extrabold text-[16px] uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
