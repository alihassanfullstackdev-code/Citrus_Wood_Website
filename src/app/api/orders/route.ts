import { NextResponse } from "next/server";
import { CONTACT_INFO, calculateCratePricing, formatPKR } from "@/data/product";

const ALLOWED_COUPONS: Record<string, number> = {
  CITRUS10: 5,
  KINNOW5: 5,
  SARGODHA: 5,
};

const PAYMENT_METHODS = {
  bank: { label: "Bank Transfer (Askari / Meezan)", isAdvance: true },
  easypaisa: { label: "Easypaisa", isAdvance: true },
  jazzcash: { label: "JazzCash", isAdvance: true },
  sadapay: { label: "SadaPay", isAdvance: true },
  cod: { label: "Cash on Delivery (COD)", isAdvance: false },
} as const;

type PaymentMethodKey = keyof typeof PAYMENT_METHODS;

interface OrderPayload {
  crates?: unknown;
  paymentMethod?: unknown;
  couponCode?: unknown;
  receiptName?: unknown;
  customer?: {
    firstName?: unknown;
    lastName?: unknown;
    street?: unknown;
    apartment?: unknown;
    city?: unknown;
    province?: unknown;
    postcode?: unknown;
    phone?: unknown;
    email?: unknown;
    notes?: unknown;
  };
}

const cleanStr = (v: unknown, max = 200): string =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderPayload;

    // 1. Validate crate count strictly on the server (ignore any client-sent prices/discounts)
    const rawCrates = Number(body.crates);
    const crates = Number.isInteger(rawCrates)
      ? Math.max(1, Math.min(100, rawCrates))
      : 1;

    // 2. Validate payment method on the server
    const methodKey: PaymentMethodKey =
      typeof body.paymentMethod === "string" &&
      body.paymentMethod in PAYMENT_METHODS
        ? (body.paymentMethod as PaymentMethodKey)
        : "bank";
    const paymentMeta = PAYMENT_METHODS[methodKey];

    // 3. Validate coupon code strictly against server-side coupon table
    const normalizedCoupon = cleanStr(body.couponCode, 32).toUpperCase();
    const couponDiscountPercent = ALLOWED_COUPONS[normalizedCoupon] ?? 0;
    const validCouponCode = couponDiscountPercent > 0 ? normalizedCoupon : null;

    // 4. Authoritative server-side price calculation
    const pricing = calculateCratePricing(crates);
    const baseTotal = paymentMeta.isAdvance
      ? pricing.advanceTotal
      : pricing.codTotal;
    const couponDiscount = Math.round((baseTotal * couponDiscountPercent) / 100);
    const finalTotal = baseTotal - couponDiscount;

    // 5. Sanitize customer delivery details
    const c = body.customer ?? {};
    const firstName = cleanStr(c.firstName, 80);
    const lastName = cleanStr(c.lastName, 80);
    const phone = cleanStr(c.phone, 40);
    const email = cleanStr(c.email, 120);
    const street = cleanStr(c.street, 180);
    const apartment = cleanStr(c.apartment, 120);
    const city = cleanStr(c.city, 80);
    const province = cleanStr(c.province, 80);
    const postcode = cleanStr(c.postcode, 24);
    const notes = cleanStr(c.notes, 300);
    const receiptName = cleanStr(body.receiptName, 140);

    if (!firstName || !street || !city || !phone || !email) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required billing & delivery fields." },
        { status: 400 }
      );
    }

    const customerName = `${firstName} ${lastName}`.trim();
    const fullAddress = [
      street,
      apartment,
      city,
      province,
      postcode ? `(${postcode})` : "",
    ]
      .filter(Boolean)
      .join(", ");

    // 6. Generate order reference & build verified WhatsApp message on the server
    const orderId = `CW-${Math.floor(100000 + Math.random() * 900000)}`;
    const lines = [
      `🍊 *NEW ORDER — CITRUS WOOD (10KG KINNOW CRATE)*`,
      `────────────────────`,
      `*Order ID:* ${orderId}`,
      `*Product:* Citrus Wood 10kg Sargodha Kinnow Crate`,
      `*Quantity:* ${crates} ${crates === 1 ? "Crate" : "Crates"} (${pricing.weightKg} kg)`,
      `*Payment Method:* ${paymentMeta.label}`,
      validCouponCode
        ? `*Coupon Applied:* ${validCouponCode} (${couponDiscountPercent}% OFF)`
        : "",
      `*Verified Total:* ${formatPKR(finalTotal)}`,
      paymentMeta.isAdvance
        ? `*Payment Receipt:* ${
            receiptName
              ? `Attached (${receiptName}) — sharing screenshot below`
              : "Sharing payment screenshot below for confirmation"
          }`
        : `*Payment Status:* Cash on Delivery`,
      `────────────────────`,
      `*CUSTOMER DETAILS*`,
      `*Name:* ${customerName}`,
      `*Phone / WhatsApp:* ${phone}`,
      `*Email:* ${email}`,
      `*Address:* ${fullAddress}`,
      notes ? `*Notes:* ${notes}` : "",
      `────────────────────`,
      paymentMeta.isAdvance
        ? `Please verify my payment & confirm dispatch. JazakAllah!`
        : `Please confirm my COD order for dispatch. JazakAllah!`,
    ].filter(Boolean);

    const whatsappText = lines.join("\n");
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
      whatsappText
    )}`;

    return NextResponse.json({
      ok: true,
      order: {
        orderId,
        crates,
        weightKg: pricing.weightKg,
        method: paymentMeta.label,
        isAdvance: paymentMeta.isAdvance,
        total: finalTotal,
        customerName,
        phone,
        address: fullAddress,
        whatsappUrl,
        whatsappText,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process order. Please try again." },
      { status: 400 }
    );
  }
}
