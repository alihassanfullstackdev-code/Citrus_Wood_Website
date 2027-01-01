import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Gift,
  Home,
  Leaf,
  PackageCheck,
  Sprout,
  Star,
  Truck,
  Users,
} from "lucide-react";
import ProductShowcase from "@/components/ProductShowcase";
import DiagonalComparison from "@/components/DiagonalComparison";
import KinnowCountdown from "@/components/KinnowCountdown";
import MobileStickyBar from "@/components/MobileStickyBar";
import FastAddButton from "@/components/FastAddButton";
import { CUSTOMER_REVIEWS, PROCESS_STEPS } from "@/data/product";

export default function HomePage() {
  return (
    <div className="w-full pb-[98px] md:pb-0">
      {/* 1. HERO SECTION — Editorial Orange-Demo meets Luxury Orchard */}
      <section className="relative w-full min-h-[580px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#183b2b]">
        <img
          src="/images/hero-bg.jpg"
          fetchPriority="high"
          alt="Citrus Wood Signature 10kg Sargodha Kinnow Crates"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Deep botanical forest green gradient overlay matching orange-demo ink */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(249deg, rgba(24,59,43,0.12) 34%, rgba(24,59,43,0.94) 94%)",
          }}
        />
        <div className="absolute inset-0 bg-[#183b2b]/30 lg:hidden" />

        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-10 py-14 lg:py-[76px]">
          <div className="max-w-[660px]">
            <p className="inline-flex items-center gap-2.5 text-[12px] sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#c8dc83] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#f28a32]" />
              SARGODHA ORCHARDS &middot; EXCLUSIVELY 10KG CRATES
            </p>

            <h1 className="font-display font-bold text-[46px] sm:text-[66px] lg:text-[84px] leading-[1.02] tracking-[-0.03em] text-[#fffaf0]">
              Nature&apos;s Finest
              <br />
              Kinnow <em className="italic font-semibold text-[#c8dc83]">10kg Crates.</em>
            </h1>

            <p className="mt-5 font-medium text-[17px] sm:text-[20px] lg:text-[22px] leading-[1.55] text-[#fffaf0]/90 max-w-[560px]">
              One winter fruit. One signature 10kg crate. Hand-selected Sargodha
              Kinnows, washed, polished, and packed straight from our orchard to
              your doorstep.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <FastAddButton
                label="Add 10kg Crate to Cart"
                variant="orange"
                className="px-8 py-4 text-[15px] sm:text-[17px] hover:-translate-y-0.5"
              />
              <Link
                href="/#story-compare"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#c8dc83]/60 text-[#fffaf0] hover:bg-[#fffaf0]/10 font-semibold text-[15px] transition-colors"
              >
                Read Our Story
              </Link>
            </div>

            {/* 3 Hero USP Badges */}
            <div className="mt-10 lg:mt-12 grid grid-cols-3 max-w-[520px] divide-x divide-[#c8dc83]/35">
              <div className="flex flex-col items-center text-center px-2 sm:px-4">
                <div className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#fffaf0] text-[#1d4935] flex items-center justify-center shadow-md mb-2.5">
                  <Leaf className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <span className="font-semibold text-[13px] sm:text-[15px] leading-tight text-[#fffaf0]">
                  10kg Crate
                  <br />
                  Only
                </span>
              </div>

              <div className="flex flex-col items-center text-center px-2 sm:px-4">
                <div className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#fffaf0] text-[#1d4935] flex items-center justify-center shadow-md mb-2.5">
                  <Gift className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <span className="font-semibold text-[13px] sm:text-[15px] leading-tight text-[#fffaf0]">
                  Perfect
                  <br />
                  For Gifting
                </span>
              </div>

              <div className="flex flex-col items-center text-center px-2 sm:px-4">
                <div className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#fffaf0] text-[#1d4935] flex items-center justify-center shadow-md mb-2.5">
                  <Truck className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <span className="font-semibold text-[13px] sm:text-[15px] leading-tight text-[#fffaf0]">
                  Nationwide
                  <br />
                  Delivery
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT SHOWCASE & SINGLE 10KG CRATE CONFIGURATOR */}
      <ProductShowcase />

      {/* 3. ORANGE-DEMO RUNNING BOTANICAL GREEN MARQUEE TICKER */}
      <section
        aria-label="Citrus Wood Brand Promise"
        className="w-full overflow-hidden bg-[#1d4935] text-[#fffaf0] py-5 border-y border-[#c8dc83]/25"
      >
        <div className="cw-ticker-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="text-[12px] sm:text-[13px] font-semibold tracking-[0.2em] uppercase pr-8 whitespace-nowrap"
            >
              REAL SARGODHA KINNOW <b className="text-[#c8dc83] px-5">✳</b>{" "}
              EXCLUSIVELY 10KG CRATES <b className="text-[#c8dc83] px-5">✳</b>{" "}
              HAND-PICKED &amp; POLISHED <b className="text-[#c8dc83] px-5">✳</b>{" "}
              NOTHING TO HIDE <b className="text-[#c8dc83] px-5">✳</b>
            </span>
          ))}
        </div>
      </section>

      {/* 4. AUTO-SLIDING STORYTELLING DIAGONAL COMPARISON (with generous padding from banner!) */}
      <DiagonalComparison />

      {/* 5. FROM OUR FARMS TO YOUR DOOR — 8-STEP STORYTELLING JOURNEY */}
      <section id="farm-to-door" className="w-full bg-[#f0ecdf] py-16 lg:py-24 border-y border-[#d6d2c2]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[720px] mx-auto">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#758064] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#f28a32]" />
              CHAPTER 02 &mdash; ORCHARD TO DOORSTEP
            </p>
            <h2 className="font-display font-bold text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.06] tracking-[-0.03em] text-[#183b2b]">
              From Our Farms To{" "}
              <em className="italic font-semibold text-[#b77b42]">Your Door.</em>
            </h2>
            <p className="mt-4 text-[16px] text-[#666b5b] leading-relaxed">
              Every single 10kg Citrus Wood crate follows an 8-stage artisanal journey
              so the Kinnow you peel at home tastes just like standing in our Sargodha orchard.
            </p>
          </div>

          <div className="mt-14 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-16 lg:gap-y-20">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col items-center pt-10"
              >
                {/* Overlapping Step Number Circle */}
                <div className="absolute -top-2 z-20 w-[54px] h-[54px] rounded-full bg-[#1d4935] border-4 border-[#f0ecdf] text-[#c8dc83] font-bold text-[20px] flex items-center justify-center shadow-md">
                  0{item.step}
                </div>

                {/* Deep Forest Green Card */}
                <div className="w-full h-full rounded-[16px] bg-[#1d4935] border border-[#c8dc83]/20 shadow-md px-5 pb-6 pt-3 flex flex-col items-center">
                  <div className="-mt-6 w-full max-w-[230px] aspect-[3/4] rounded-[12px] overflow-hidden shadow-lg bg-[#183b2b]">
                    <img
                      src={item.image}
                      loading="lazy"
                      decoding="async"
                      alt={`Step ${item.step}: ${item.title}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="mt-5 font-display font-bold text-[22px] text-[#fffaf0] text-center leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#fffaf0]/80 text-center leading-relaxed">
                    {item.story}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MORE THAN FRUIT. A GIFT WORTH SHARING — 2x2 CROSS-DIVIDED GRID */}
      <section id="gifting" className="w-full bg-[#f8f3e8] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="rounded-[28px] lg:rounded-[40px] bg-[#1d4935] px-6 py-12 sm:px-12 lg:px-[96px] lg:py-[68px] text-[#fffaf0] shadow-lg relative overflow-hidden">
            <div className="text-center max-w-[760px] mx-auto relative z-10">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#c8dc83] mb-3">
                THE CITRUS WOOD WAY
              </p>
              <h2 className="font-display font-bold text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.06] text-[#fffaf0]">
                More Than Fruit.
                <br />
                <em className="italic font-semibold text-[#c8dc83]">A Gift Worth Sharing.</em>
              </h2>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.6] text-[#fffaf0]/85">
                Our signature 10kg Sargodha Kinnow crate is crafted to impress —
                whether sent home to family or gifted to executive clients.
              </p>
            </div>

            {/* 2x2 Grid Table (6/6 on every screen including mobile) with crisp cross-dividers */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 relative z-10">
              <div className="flex flex-col items-center text-center p-4 sm:p-8 lg:p-10 border-b border-r border-[#c8dc83]/35">
                <div className="w-[54px] h-[54px] sm:w-[80px] sm:h-[80px] rounded-full border-2 border-[#f28a32] text-[#f28a32] flex items-center justify-center mb-3 sm:mb-5 bg-[#fffaf0]/5">
                  <Users className="w-6 h-6 sm:w-9 sm:h-9" strokeWidth={1.9} />
                </div>
                <h3 className="font-display font-bold text-[15px] sm:text-[22px] leading-snug text-[#fffaf0]">
                  Family &amp; Loved Ones
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-[16px] text-[#fffaf0]/80 max-w-[340px] leading-snug sm:leading-relaxed">
                  Share fresh 10kg Sargodha Kinnow crates with family and friends.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-4 sm:p-8 lg:p-10 border-b border-[#c8dc83]/35">
                <div className="w-[54px] h-[54px] sm:w-[80px] sm:h-[80px] rounded-full border-2 border-[#f28a32] text-[#f28a32] flex items-center justify-center mb-3 sm:mb-5 bg-[#fffaf0]/5">
                  <Briefcase className="w-6 h-6 sm:w-9 sm:h-9" strokeWidth={1.9} />
                </div>
                <h3 className="font-display font-bold text-[15px] sm:text-[22px] leading-snug text-[#fffaf0]">
                  Corporate Gifting
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-[16px] text-[#fffaf0]/80 max-w-[340px] leading-snug sm:leading-relaxed">
                  A refined, healthy 10kg crate gift for clients and partners.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-4 sm:p-8 lg:p-10 border-r border-[#c8dc83]/35">
                <div className="w-[54px] h-[54px] sm:w-[80px] sm:h-[80px] rounded-full border-2 border-[#f28a32] text-[#f28a32] flex items-center justify-center mb-3 sm:mb-5 bg-[#fffaf0]/5">
                  <Gift className="w-6 h-6 sm:w-9 sm:h-9" strokeWidth={1.9} />
                </div>
                <h3 className="font-display font-bold text-[15px] sm:text-[22px] leading-snug text-[#fffaf0]">
                  Special Occasions
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-[16px] text-[#fffaf0]/80 max-w-[340px] leading-snug sm:leading-relaxed">
                  Perfect for winter gatherings, weddings, and celebrations.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-4 sm:p-8 lg:p-10">
                <div className="w-[54px] h-[54px] sm:w-[80px] sm:h-[80px] rounded-full border-2 border-[#f28a32] text-[#f28a32] flex items-center justify-center mb-3 sm:mb-5 bg-[#fffaf0]/5">
                  <Home className="w-6 h-6 sm:w-9 sm:h-9" strokeWidth={1.9} />
                </div>
                <h3 className="font-display font-bold text-[15px] sm:text-[22px] leading-snug text-[#fffaf0]">
                  Send To Loved Ones
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-[16px] text-[#fffaf0]/80 max-w-[340px] leading-snug sm:leading-relaxed">
                  Send a fresh 10kg Kinnow crate directly to their doorstep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. KINNOW HARVEST DISPATCH COUNTDOWN BANNER */}
      <KinnowCountdown />

      {/* 8. CUSTOMER REVIEWS GRID */}
      <section className="w-full bg-[#f8f3e8] py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[740px] mx-auto">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#758064] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#f28a32]" />
              LOVED ACROSS PAKISTAN
            </p>
            <h2 className="font-display font-bold text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.08] text-[#183b2b]">
              What Our Customers Say
              <br />
              About <em className="italic font-semibold text-[#b77b42]">Our 10kg Crate.</em>
            </h2>
          </div>

          <div className="mt-10 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.name}
                className="rounded-[14px] bg-[#fffaf0] border border-[#d6d2c2] p-6 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="w-[52px] h-[52px] rounded-full bg-[#1d4935] text-[#c8dc83] font-display font-bold text-[17px] flex items-center justify-center shrink-0">
                      {review.initials}
                    </div>
                    <div>
                      <h3 className="font-bold text-[19px] leading-[1.2] text-[#183b2b]">
                        {review.name}
                      </h3>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#f28a32] text-[#f28a32]"
                          />
                        ))}
                        <span className="ml-1.5 text-[12px] font-semibold text-[#777b68]">
                          {review.city}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-[15px] leading-[1.6] text-[#5c6252]">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. 3-CARD ASYMMETRIC BENTO PROMO GRID (100% KINNOW) */}
      <section className="w-full bg-[#f8f3e8] py-8 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
            {/* Left Large Vertical Card */}
            <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-[560px] rounded-[20px] overflow-hidden shadow-lg group">
              <img
                src="/images/hero-bg.jpg"
                loading="lazy"
                decoding="async"
                alt="Signature 10kg Kinnow Crate"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#183b2b]/90 via-[#183b2b]/35 to-transparent" />
              <div className="relative z-10 h-full p-7 sm:p-10 flex flex-col justify-end">
                <span className="inline-block w-fit mb-3 px-3.5 py-1 rounded-full bg-[#c8dc83] text-[#183b2b] text-[11px] font-extrabold uppercase tracking-wider">
                  Exclusively 10kg Petti
                </span>
                <h3 className="font-display font-bold text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.06] text-[#fffaf0]">
                  Signature 10kg
                  <br />
                  <em className="italic font-semibold text-[#c8dc83]">Kinnow Crate</em>
                </h3>
                <p className="mt-3 text-[17px] sm:text-[19px] text-[#fffaf0]/90 max-w-[430px]">
                  Hand-picked from Sargodha orchards, washed and packed exclusively
                  in our signature 10kg protective crate.
                </p>
                <div className="mt-6">
                  <FastAddButton
                    label="Add 10kg Crate to Cart"
                    variant="orange"
                    className="px-7 py-3.5 text-[15px]"
                  />
                </div>
              </div>
            </div>

            {/* Right 2 Stacked Cards */}
            <div className="lg:col-span-6 grid grid-rows-2 gap-5 lg:gap-6">
              <Link
                href="/#kinnow-crate"
                className="relative min-h-[250px] lg:min-h-[268px] rounded-[20px] overflow-hidden shadow-lg group block"
              >
                <img
                  src="/images/step-1-orchard.jpg"
                  loading="lazy"
                  decoding="async"
                  alt="Export-Grade Sargodha Kinnow"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#183b2b]/85 via-[#183b2b]/35 to-transparent" />
                <div className="relative z-10 h-full p-7 sm:p-9 flex flex-col justify-end">
                  <h3 className="font-display font-bold text-[30px] sm:text-[36px] leading-[1.1] text-[#fffaf0]">
                    Export-Grade
                    <br />
                    <em className="italic font-semibold text-[#c8dc83]">Sargodha Kinnow</em>
                  </h3>
                  <p className="mt-2 text-[15px] text-[#fffaf0]/85 max-w-[340px]">
                    Uniform 48/54 size, naturally sweet, spotless skin.
                  </p>
                </div>
              </Link>

              <Link
                href="/#gifting"
                className="relative min-h-[250px] lg:min-h-[268px] rounded-[20px] overflow-hidden shadow-lg group block"
              >
                <img
                  src="/images/product-box-3.jpg"
                  loading="lazy"
                  decoding="async"
                  alt="Kinnow Gift Crates Collection"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#183b2b]/85 via-[#183b2b]/35 to-transparent" />
                <div className="relative z-10 h-full p-7 sm:p-9 flex flex-col justify-end">
                  <h3 className="font-display font-bold text-[30px] sm:text-[36px] leading-[1.1] text-[#fffaf0]">
                    Luxury 10kg
                    <br />
                    <em className="italic font-semibold text-[#c8dc83]">Gift Presentation</em>
                  </h3>
                  <p className="mt-2 text-[15px] text-[#fffaf0]/85 max-w-[340px]">
                    Ready to gift straight out of the courier van.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. BOTTOM VALUE PROPOSITION & 4-ICON TRUST BANNER */}
      <section className="relative w-full overflow-hidden bg-[#f8f3e8] mt-6">
        <div className="relative mx-auto max-w-[1440px]">
          <div className="relative min-h-[520px] lg:min-h-[590px] flex items-center">
            <img
              src="/images/bottom-cta.jpg"
              loading="lazy"
              decoding="async"
              alt="Fresh From Citrus Wood Farms Straight To Your Door"
              className="absolute inset-0 w-full h-full object-cover object-left"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#f8f3e8] via-[#f8f3e8]/88 to-[#f8f3e8]/45 lg:bg-gradient-to-r lg:from-transparent lg:via-[#f8f3e8]/80 lg:to-[#f8f3e8]" />

            <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
              <div className="hidden lg:block lg:col-span-5" />

              <div className="lg:col-span-7 flex flex-col items-start">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#758064] mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#f28a32]" />
                  STRAIGHT FROM SARGODHA
                </p>
                <h2 className="font-display font-bold text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.08] text-[#183b2b]">
                  Fresh From Our Farms.
                  <br />
                  <em className="italic font-semibold text-[#b77b42]">
                    Straight To Your Door.
                  </em>
                </h2>

                <p className="mt-4 font-medium text-[16px] sm:text-[17px] leading-[1.65] text-[#525849] max-w-[540px]">
                  Enjoy the natural winter sweetness of our handpicked Sargodha
                  Kinnows, exclusively packed in our signature 10kg crate. Treat
                  your family or surprise someone special with orchard-fresh citrus.
                </p>

                <div className="mt-6">
                  <FastAddButton
                    label="Add 10kg Crate to Cart"
                    variant="green"
                    className="px-9 py-4 text-[15px]"
                  />
                </div>

                {/* 4 Circular Editorial Trust Icons */}
                <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 w-full max-w-[600px]">
                  {[
                    { icon: Sprout, label: "Freshly Picked" },
                    { icon: Award, label: "Export Grade" },
                    { icon: PackageCheck, label: "10kg Crate Only" },
                    { icon: Truck, label: "Doorstep Delivery" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex flex-col items-center text-center"
                      >
                        <div className="w-[70px] h-[70px] rounded-full bg-[#fffaf0] border border-[#d6d2c2] shadow-sm text-[#1d4935] flex items-center justify-center mb-3">
                          <Icon className="w-7 h-7" strokeWidth={1.8} />
                        </div>
                        <span className="font-display font-bold text-[16px] leading-tight text-[#183b2b]">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-Only Sticky Checkout Bar */}
      <MobileStickyBar />
    </div>
  );
}
