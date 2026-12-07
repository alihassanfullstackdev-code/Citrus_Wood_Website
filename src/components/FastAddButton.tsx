"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface FastAddButtonProps {
  label?: string;
  variant?: "orange" | "green";
  className?: string;
}

export default function FastAddButton({
  label = "Order 10kg Crate",
  variant = "orange",
  className = "",
}: FastAddButtonProps) {
  const { addCrateFast } = useCart();

  const colors =
    variant === "orange"
      ? "bg-[#f28a32] hover:bg-[#dc7620] text-[#fffaf0]"
      : "bg-[#1d4935] hover:bg-[#f28a32] text-[#fffaf0]";

  return (
    <button
      type="button"
      onClick={() => addCrateFast(1)}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-bold uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer ${colors} ${className}`}
    >
      {label}
      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
    </button>
  );
}
