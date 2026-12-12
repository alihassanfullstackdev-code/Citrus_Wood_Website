"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CONTACT_INFO, PRODUCT, calculateCratePricing, formatPKR } from "@/data/product";
import { trackMetaEvent } from "@/lib/metaPixel";

type PaymentMethodId = "bank" | "easypaisa" | "jazzcash" | "cod";

const PAKISTAN_PROVINCES = [
  "Punjab",
  "Islamabad Capital Territory",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Azad Jammu & Kashmir",
  "Gilgit-Baltistan",
];

const PAYMENT_OPTIONS: {
  id: PaymentMethodId;
  label: string;
  badge: string;
  isAdvance: boolean;
  accountTitle?: string;
  accountNumber?: string;
  bankLabel?: string;
  instructions: string;
}[] = [
  {
    id: "bank",
    label: "UBL Bank Transfer",
    badge: "Instant Confirm",
    isAdvance: true,
    bankLabel: "UBL (United Bank Limited)",
    accountTitle: "Ali Gohar",
    accountNumber: "0293417654845",
    instructions:
      "Transfer the total to our UBL account below and share your payment screenshot on WhatsApp (0304 6113923) for priority same-day Sargodha dispatch.",
  },
  {
    id: "easypaisa",
    label: "Easypaisa",
    badge: "Mobile Wallet",
    isAdvance: true,
    bankLabel: "Easypaisa Mobile Account",
    accountTitle: "Ali Gohar",
    accountNumber: "+92 318 6086765",
    instructions:
      "Send the total via Easypaisa to Ali Gohar (+92 318 6086765) and upload your transaction screenshot below.",
  },
  {
    id: "jazzcash",
    label: "JazzCash",
    badge: "Mobile Wallet",
    isAdvance: true,
    bankLabel: "JazzCash Mobile Account",
    accountTitle: "Ali Gohar",
    accountNumber: "+92 318 6086765",
    instructions:
      "Send the total via JazzCash to Ali Gohar (+92 318 6086765) and upload your transaction screenshot below.",
  },
  {
    id: "cod",
    label: "Cash on Delivery (COD)",
    badge: "Pay at Doorstep",
    isAdvance: false,
    instructions:
      "Pay in cash at your doorstep when your 10kg Citrus Wood Kinnow crate arrives. 1 Crate Rs 4,200 • 2 Crates Rs 8,000.",
  },
];

export default function CheckoutPage() {
  const { crates, couponCode, couponDiscountPercent, clearCart, isHydrated } = useCart();

  const activeCrates = crates > 0 ? crates : 1;
  const pricing = calculateCratePricing(activeCrates);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("bank");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [receiptName, setReceiptName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState<{
    orderId: string;
    total: number;
    crates: number;
    method: string;
    isAdvance: boolean;
    customerName: string;
    phone: string;
    address: string;
    whatsappUrl: string;
    whatsappText: string;
  } | null>(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    street: "",
    apartment: "",
    city: "",
    province: "Punjab",
    postcode: "",
    phone: "",
    email: "",
    notes: "",
  });

  const selectedPayment = PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)!;
  const baseTotal = selectedPayment.isAdvance ? pricing.advanceTotal : pricing.codTotal;
  const couponDiscount = Math.round((baseTotal * couponDiscountPercent) / 100);
  const finalTotal = baseTotal - couponDiscount;

  // Track InitiateCheckout once when checkout page loads
  const checkoutTrackedRef = useRef(false);
  useEffect(() => {
    if (!isHydrated || checkoutTrackedRef.current) return;
    checkoutTrackedRef.current = true;
    trackMetaEvent("InitiateCheckout", {
      content_name: PRODUCT.name,
      content_ids: ["CW-KINNOW-10KG"],
      content_type: "product",
      value: finalTotal,
      currency: "PKR",
      num_items: activeCrates,
    });
  }, [isHydrated, finalTotal, activeCrates]);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Recalculate totals, validate coupon & build WhatsApp message strictly on the server
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crates: activeCrates,
          paymentMethod,
          couponCode,
          receiptName,
          customer: form,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok || !data.order) {
        setSubmitError(data.error || "Could not verify order. Please try again.");
        setIsSubmitting(false);
        return;
      }

      const verified = data.order;
      trackMetaEvent("Purchase", {
        content_name: PRODUCT.name,
        content_ids: ["CW-KINNOW-10KG"],
        content_type: "product",
        value: verified.total,
        currency: "PKR",
        num_items: verified.crates,
        order_id: verified.orderId,
      });
      window.open(verified.whatsappUrl, "_blank", "noopener,noreferrer");

      setOrderPlaced({
        orderId: verified.orderId,
        total: verified.total,
        crates: verified.crates,
        method: verified.method,
        isAdvance: verified.isAdvance,
        customerName: verified.customerName,
        phone: verified.phone,
        address: verified.address,
        whatsappUrl: verified.whatsappUrl,
        whatsappText: verified.whatsappText,
      });
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError("Network error while verifying order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isHydrated) {
    return (
      <div className="w-full bg-[#F9F0E3] py-20 text-center font-urbanist text-[#58614E]">
        Preparing checkout...
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="w-full bg-[#F9F0E3] py-14 lg:py-20">
        <div className="mx-auto max-w-[720px] px-4">
          <div className="rounded-[20px] bg-[#FDF9F1] border border-[#A6C58D] p-8 sm:p-12 text-center shadow-md">
            <div className="w-16 h-16 rounded-full bg-[#D9ECC5] text-[#275D22] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <p className="font-urbanist text-[13px] font-bold uppercase tracking-widest text-[#286322]">
              Order Confirmed
            </p>
            <h1 className="mt-2 font-display font-black text-[34px] sm:text-[42px] text-black">
              Thank You, {orderPlaced.customerName}!
            </h1>
            <p className="mt-3 font-urbanist text-[16px] text-[#434343]">
              Your Citrus Wood 10kg Sargodha Kinnow Crate order has been received and
              queued for fresh orchard packing.
            </p>

            <div className="mt-7 rounded-[12px] bg-[#f8f3e8] border border-[#d6d2c2] p-5 text-left space-y-2 text-[15px]">
              <div className="flex justify-between">
                <span className="text-[#777b68]">Order Reference</span>
                <strong className="text-[#183b2b]">{orderPlaced.orderId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777b68]">Package</span>
                <strong className="text-[#183b2b]">
                  {orderPlaced.crates} &times; 10kg Kinnow Crate ({orderPlaced.crates * 10} kg)
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777b68]">Customer</span>
                <strong className="text-[#183b2b] text-right">
                  {orderPlaced.customerName} ({orderPlaced.phone})
                </strong>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#777b68] shrink-0">Delivery Address</span>
                <strong className="text-[#183b2b] text-right text-[13.5px]">
                  {orderPlaced.address}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777b68]">Payment Method</span>
                <strong className="text-[#183b2b]">{orderPlaced.method}</strong>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#d6d2c2]">
                <span className="font-bold text-[#183b2b]">Total Payable</span>
                <strong className="text-[20px] text-[#1d4935]">
                  {formatPKR(orderPlaced.total)}
                </strong>
              </div>
            </div>

            <p className="mt-4 text-[13.5px] font-semibold text-[#1d4935]">
              {orderPlaced.isAdvance
                ? "WhatsApp khul gaya hai — apna pre-filled order message send karein aur payment screenshot attach kar ke owner se confirmation lein."
                : "WhatsApp khul gaya hai — apna pre-filled order message owner ko send kar dein taake dispatch confirm ho sake."}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={orderPlaced.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white font-bold text-[15px] transition-colors shadow-md"
              >
                Send Order Details on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => handleCopy("whatsapp-msg", orderPlaced.whatsappText)}
                className="px-5 py-3.5 rounded-full border border-[#1d4935] text-[#1d4935] hover:bg-[#1d4935] hover:text-white font-bold text-[14px] transition-colors cursor-pointer"
              >
                {copiedField === "whatsapp-msg" ? "Order Message Copied ✓" : "Copy Order Message"}
              </button>
              <Link
                href="/"
                className="px-6 py-3.5 rounded-full bg-[#1d4935] hover:bg-[#f28a32] text-[#fffaf0] font-bold text-[15px] transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#F9F0E3] py-10 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Centered Weight Disclaimer (matching naimalfarms.pk) */}
        <div className="text-center max-w-[700px] mx-auto mb-8">
          <div className="inline-flex items-center gap-2 text-[#C82323] font-display font-black text-[26px] sm:text-[32px]">
            <AlertTriangle className="w-7 h-7" />
            <span>Disclaimer</span>
          </div>
          <p className="mt-1 font-urbanist font-bold text-[18px] text-black">
            Gross Weight Of Crate &mdash; 10kgs (Exclusively 10kg Kinnow Crates)
          </p>
        </div>

        {/* Info Banner */}
        <div className="mb-8 rounded-[10px] bg-[#FDF9F1] border-t-[3px] border-t-[#323A17] border border-[#E2D6C5] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-urbanist text-[14.5px]">
          <span className="text-[#30401F]">
            Ordering{" "}
            <strong>
              {activeCrates} &times; 10kg Citrus Wood Kinnow Crate ({activeCrates * 10} kg)
            </strong>
            . Choose Advance Payment below to save{" "}
            <strong className="text-[#286322]">{formatPKR(pricing.advanceSavings)}</strong>!
          </span>
          <Link
            href="/cart"
            className="font-bold text-[#FF6900] hover:underline shrink-0"
          >
            Edit Cart &rarr;
          </Link>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Billing Details */}
          <div className="lg:col-span-7 rounded-[14px] bg-[#FDF9F1] border border-[#E2D6C5] p-6 sm:p-8 shadow-sm">
            <h2 className="font-display font-bold text-[26px] text-black pb-4 border-b border-[#E5DAC8]">
              Billing Details
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 font-urbanist">
              <div>
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  First Name <span className="text-red-600">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  placeholder="e.g. Hamza"
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
              </div>

              <div>
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Last Name <span className="text-red-600">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  placeholder="e.g. Tariq"
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Country / Region
                </label>
                <input
                  type="text"
                  value="Pakistan"
                  disabled
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-[#F4ECE0] border border-[#D4C7B4] text-[15px] font-semibold text-[#30401F]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Street Address <span className="text-red-600">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.street}
                  onChange={(e) => setForm({ ...form, street: e.target.value })}
                  placeholder="House number and street name"
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
                <input
                  type="text"
                  value={form.apartment}
                  onChange={(e) => setForm({ ...form, apartment: e.target.value })}
                  placeholder="Apartment, suite, block, sector (optional)"
                  className="mt-2.5 w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
              </div>

              <div>
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Town / City <span className="text-red-600">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Lahore, Karachi, Islamabad..."
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
              </div>

              <div>
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Province / Region <span className="text-red-600">*</span>
                </label>
                <select
                  value={form.province}
                  onChange={(e) => setForm({ ...form, province: e.target.value })}
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                >
                  {PAKISTAN_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Postcode / ZIP <span className="text-red-600">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.postcode}
                  onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                  placeholder="e.g. 54000"
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
              </div>

              <div>
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Phone / WhatsApp <span className="text-red-600">*</span>
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="03XX-XXXXXXX"
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full h-[46px] px-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[14px] font-bold text-[#30401F] mb-1.5">
                  Order Notes / Gift Message (optional)
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Delivery timing preference or gift card note..."
                  className="w-full p-3.5 rounded-[8px] bg-white border border-[#D4C7B4] text-[15px] focus:outline-none focus:border-[#FF6900]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Your Order + Dynamic Payment Methods */}
          <div className="lg:col-span-5 rounded-[14px] bg-[#FDF9F1] border border-[#E2D6C5] p-6 sm:p-8 shadow-sm">
            <h2 className="font-display font-bold text-[26px] text-black pb-4 border-b border-[#E5DAC8]">
              Your Order
            </h2>

            {/* Order Line Summary */}
            <div className="mt-4 space-y-3 font-urbanist text-[15px] pb-5 border-b border-[#E5DAC8]">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-bold text-black">
                    {PRODUCT.shortName} &times; {activeCrates}
                  </p>
                  <p className="text-[13px] text-[#58614E]">
                    Gross Weight: {pricing.weightKg} kg &middot;{" "}
                    {selectedPayment.isAdvance
                      ? `${formatPKR(pricing.advancePerCrate)} / crate (Advance)`
                      : `${formatPKR(pricing.codPerCrate)} / crate (COD)`}
                  </p>
                </div>
                <span className="font-bold text-black shrink-0">
                  {formatPKR(baseTotal)}
                </span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#286322] font-semibold">
                  <span>Coupon ({couponCode})</span>
                  <span>&minus;{formatPKR(couponDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-[#434343]">
                <span>Shipping (Across Pakistan)</span>
                <span className="font-bold text-[#286322]">Free</span>
              </div>

              <div className="pt-3 border-t border-[#E5DAC8] flex justify-between items-baseline">
                <span className="font-bold text-[18px] text-black">Total</span>
                <span
                  className={`font-extrabold text-[26px] ${
                    selectedPayment.isAdvance ? "text-[#286322]" : "text-black"
                  }`}
                >
                  {formatPKR(finalTotal)}
                </span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="mt-5">
              <p className="font-urbanist font-bold text-[15px] text-[#30401F] mb-3 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#FB6801]" />
                Select Payment Method
              </p>

              <div className="space-y-2.5">
                {PAYMENT_OPTIONS.map((opt) => {
                  const isActive = paymentMethod === opt.id;
                  return (
                    <div
                      key={opt.id}
                      className={`rounded-[10px] border transition-colors ${
                        isActive
                          ? opt.isAdvance
                            ? "bg-[#F3F8E8] border-[#A6C58D]"
                            : "bg-[#FFF4E7] border-[#FF6900]"
                          : "bg-white border-[#DDD2C1]"
                      }`}
                    >
                      <label className="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer">
                        <span className="flex items-center gap-2.5 font-urbanist font-bold text-[15px] text-black">
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={isActive}
                            onChange={() => setPaymentMethod(opt.id)}
                            className="accent-[#FF6900] w-4 h-4"
                          />
                          {opt.label}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-[5px] font-urbanist text-[11px] font-extrabold uppercase ${
                            opt.isAdvance
                              ? "bg-[#D9ECC5] text-[#275D22]"
                              : "bg-[#F4E6D3] text-[#58432B]"
                          }`}
                        >
                          {opt.badge}
                        </span>
                      </label>

                      {isActive && (
                        <div className="px-4 pb-4 pt-1 font-urbanist text-[13.5px] text-[#434343] space-y-3">
                          <p>{opt.instructions}</p>

                          {opt.accountNumber && (
                            <div className="rounded-[8px] bg-white border border-[#DCE5D1] p-3 space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <div>
                                  <p className="text-[11px] uppercase text-[#58614E] font-bold">
                                    {opt.bankLabel} &middot; Account Title
                                  </p>
                                  <p className="font-bold text-black">{opt.accountTitle}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleCopy("title", opt.accountTitle!)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F3EFE6] hover:bg-[#E7DEC9] text-[12px] font-bold text-[#323A17] cursor-pointer"
                                >
                                  {copiedField === "title" ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-[#286322]" /> Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" /> Copy
                                    </>
                                  )}
                                </button>
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFEAE0]">
                                <div>
                                  <p className="text-[11px] uppercase text-[#58614E] font-bold">
                                    Account Number
                                  </p>
                                  <p className="font-bold text-black tracking-wide">
                                    {opt.accountNumber}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleCopy("number", opt.accountNumber!)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F3EFE6] hover:bg-[#E7DEC9] text-[12px] font-bold text-[#323A17] cursor-pointer"
                                >
                                  {copiedField === "number" ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-[#286322]" /> Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" /> Copy
                                    </>
                                  )}
                                </button>
                              </div>

                              {/* Optional Payment Receipt Upload */}
                              <div className="pt-2 border-t border-[#EFEAE0]">
                                <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-[7px] border border-dashed border-[#A6C58D] bg-[#F9FCF5] hover:bg-[#EFF7E6] text-[#275D22] font-bold text-[13px] cursor-pointer">
                                  <Upload className="w-4 h-4" />
                                  <span>
                                    {receiptName
                                      ? `Attached: ${receiptName}`
                                      : "Upload Payment Screenshot / PDF (Optional)"}
                                  </span>
                                  <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    className="hidden"
                                    onChange={(e) =>
                                      setReceiptName(e.target.files?.[0]?.name ?? null)
                                    }
                                  />
                                </label>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {submitError && (
              <p className="mt-4 text-[13.5px] font-semibold text-red-700 text-center">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full h-[56px] rounded-full bg-[#1d4935] hover:bg-[#f28a32] disabled:opacity-70 text-[#fffaf0] font-extrabold text-[17px] uppercase tracking-wider shadow-md transition-colors cursor-pointer"
            >
              {isSubmitting
                ? "Verifying Order..."
                : `Place Order — ${formatPKR(finalTotal)}`}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 font-urbanist text-[12.5px] text-[#58614E]">
              <ShieldCheck className="w-4 h-4 text-[#286322]" />
              100% Freshness Guaranteed &middot; Direct from Sargodha Orchards
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
