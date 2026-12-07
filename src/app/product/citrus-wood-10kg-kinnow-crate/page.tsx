import React from "react";
import Link from "next/link";
import ProductShowcase from "@/components/ProductShowcase";
import MobileStickyBar from "@/components/MobileStickyBar";

export default function ProductDetailPage() {
  return (
    <div className="w-full bg-[#F9F0E3] pb-[98px] md:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-6">
        <nav className="font-urbanist text-[14px] text-[#58614E]">
          <Link href="/" className="hover:text-[#FB6801]">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/shop" className="hover:text-[#FB6801]">
            Shop
          </Link>{" "}
          /{" "}
          <span className="text-black font-semibold">
            Premium Quality Farm-Fresh 10kg Kinnow Crate
          </span>
        </nav>
      </div>

      <ProductShowcase showDescription />
      <MobileStickyBar />
    </div>
  );
}
