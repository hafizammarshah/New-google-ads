"use client";
import React from "react";

const PLATFORMS = [
  {
    id: "shopify",
    name: "Shopify",
    icon: "shopify",
  },
  {
    id: "wix",
    name: "Wix",
    icon: "wix",
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    icon: "woo",
  },
];

function PlatformLogo({ type }) {
  if (type === "shopify") {
    return (
      <svg
        viewBox="0 0 64 64"
        className="h-10 w-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M24 18C24 12.5 27.5 8 32 8C36.5 8 40 12.5 40 18"
          stroke="#95BF47"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path d="M16 19L46 16L52 54L12 50L16 19Z" fill="#95BF47" />
        <path d="M46 16L52 54L41 52.8L46 16Z" fill="#5E8E3E" />
        <text
          x="29"
          y="42"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="24"
          fontWeight="800"
          fontStyle="italic"
          fontFamily="Arial, sans-serif"
        >
          S
        </text>
      </svg>
    );
  }

  if (type === "wix") {
    return (
      <span className="select-none text-[28px] font-extrabold leading-none tracking-[-0.04em] text-[#000000]">
        WiX
      </span>
    );
  }

  return (
    <div className="relative inline-flex items-center justify-center rounded-xl bg-[#96588A] px-3 py-1.5 shadow-2xs">
      <span className="select-none text-[20px] font-extrabold leading-none tracking-[-0.02em] text-white">
        Woo
      </span>
      <span className="absolute -bottom-2 right-3 h-0 w-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-[#96588A]" />
    </div>
  );
}

export default function EcommerceConnectSection() {
  return (
    <section
      aria-label="Connects seamlessly with your e-commerce store"
      className="w-full max-w-full overflow-x-hidden bg-white px-4 py-14 font-sans text-[#202124] sm:px-8 sm:py-20"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Heading & Copy */}
        <div className="min-w-0 lg:col-span-6">
          <h2 className="m-0 break-words text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#202124] sm:text-[40px] lg:text-[44px]">
            Connects seamlessly
            <br />
            with your e-commerce
            <br />
            store
          </h2>

          <p className="mt-4 max-w-[400px] break-words text-[13px] leading-[1.55] text-[#5f6368] sm:text-[14px]">
            Connect your Shopify, Wix, or WooCommerce storefront to
            automatically import your inventory and show your latest products to
            millions of shoppers across all of Google.
          </p>
        </div>

        {/* Right Column: Narrower Stacked Platform Cards */}
        <div className="flex min-w-0 w-full flex-col gap-3.5 lg:col-span-6 lg:ml-auto lg:max-w-[450px]">
          {PLATFORMS.map((platform) => (
            <div
              key={platform.id}
              className="flex min-h-[104px] w-full flex-col items-center justify-center rounded-2xl border border-[#e8eaed] bg-white px-5 py-4 transition hover:border-[#dadce0] hover:shadow-[0_4px_16px_rgba(32,33,36,0.06)]"
            >
              <div className="flex h-11 items-center justify-center">
                <PlatformLogo type={platform.icon} />
              </div>
              <span className="mt-2 text-[14px] font-medium text-[#202124]">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}