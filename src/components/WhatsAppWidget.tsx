"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { CONTACT_INFO } from "@/data/product";

export default function WhatsAppWidget() {
  const pathname = usePathname();
  const isCompactPage = pathname === "/cart" || pathname === "/checkout";

  return (
    <a
      href={CONTACT_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Citrus Wood on WhatsApp"
      className="fixed right-4 bottom-[106px] md:bottom-6 z-40 flex items-center gap-2.5 group"
    >
      {!isCompactPage && (
        <span className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-[8px] bg-white text-[#222222] text-[13px] font-urbanist shadow-lg border border-black/5 group-hover:bg-[#FDF9F1] transition-colors">
          Need Help?&nbsp;<strong className="font-bold">Chat with us</strong>
        </span>
      )}
      <span className="w-[54px] h-[54px] rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-xl flex items-center justify-center transition-transform group-hover:scale-105">
        <svg
          className="w-7 h-7 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.47-4.44 9.9-9.9 9.9zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
        </svg>
      </span>
    </a>
  );
}
