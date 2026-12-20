<h1 align="center">Citrus Wood</h1>

<p align="center">A single-product storefront for 10 kg crates of Sargodha kinnow, from orchard photography to a WhatsApp order summary.</p>

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" alt="" width="19" height="19" align="absmiddle">&nbsp;Next.js 15 &nbsp;·&nbsp; <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="" width="19" height="19" align="absmiddle">&nbsp;React 19 &nbsp;·&nbsp; <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" alt="" width="19" height="19" align="absmiddle">&nbsp;TypeScript &nbsp;·&nbsp; <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="" width="19" height="19" align="absmiddle">&nbsp;Tailwind CSS 4
</p>

<p align="center"><a href="#local-setup">Local setup</a> &nbsp;·&nbsp; <a href="#source-guide">Source guide</a></p>

<p align="center">
  <img src="public/images/step-1-orchard.jpg" width="31%" alt="Kinnow orchard">
  <img src="public/images/step-4-packing.jpg" width="31%" alt="Packing fruit">
  <img src="public/images/step-7-dispatch.jpg" width="31%" alt="Dispatching crates">
</p>

## From crate to checkout

1. **Choose a quantity.** The product page and cart drawer share cart state. The browser retains the selection across reloads.
2. **Compare payment options.** The checkout distinguishes advance transfers from cash on delivery. The shared pricing function accounts for single crates and bulk quantities.
3. **Confirm the total.** `POST /api/orders` checks the quantity, payment method, coupon, and customer fields. It recalculates the total on the server.
4. **Hand off to WhatsApp.** The response contains an order reference, a formatted message, and a WhatsApp link. The customer completes the conversation there.

The route prepares a message. It does not charge a card, verify a bank transfer, or persist an order in a database.

## Local setup

Use Node.js 22 and npm from the repository root. The [manifest](package.json) and [lockfile](package-lock.json) currently pin different releases of Next.js, React, and React DOM. Use `npm install` for local setup and review the resulting lockfile changes before committing them.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a quick check, add one crate, increase the quantity to two, refresh the cart, and compare the advance and cash-on-delivery totals. You can inspect the pricing without sending an order.

Run `npm run lint` and `npm run build` before release. Use `npm start` to serve the built app. Checkout requires the Next.js server route.

## Source guide

| File | What to look for |
| --- | --- |
| [`src/data/product.ts`](src/data/product.ts) | Product details, crate pricing, and contact configuration. |
| [`src/context/CartContext.tsx`](src/context/CartContext.tsx) | Cart quantities, coupons, and browser storage. |
| [`src/components/DiagonalComparison.tsx`](src/components/DiagonalComparison.tsx) | Interactive product comparison. |
| [`src/app/checkout/page.tsx`](src/app/checkout/page.tsx) | Customer form, payment choices, and confirmation view. |
| [`src/app/api/orders/route.ts`](src/app/api/orders/route.ts) | Validation, discounts, order reference, and message assembly. |
| [`src/lib/metaPixel.ts`](src/lib/metaPixel.ts) | Analytics configuration and event tracking. |

Before reusing the storefront, replace the merchant details, payment instructions, WhatsApp destination, and analytics settings with your own.
