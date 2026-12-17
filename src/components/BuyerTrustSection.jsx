"use client";
import React from "react";

export default function BuyerTrustSection() {
  return (
    <section
      aria-label="Build buyer trust before the very first click"
      className="w-full max-w-full overflow-x-hidden bg-white py-6 font-sans text-[#202124] sm:py-10"
    >
      <div className="w-full bg-[#1a73e8] px-4 py-12 sm:px-8 sm:py-14">
        <div className="mx-auto flex max-w-[1160px] items-center justify-center rounded-[60px] bg-white px-6 py-10 text-center shadow-2xs sm:rounded-[130px] sm:px-14 sm:py-12">
          <div className="max-w-[660px]">
            <h2 className="m-0 break-words text-[28px] font-medium leading-[1.16] tracking-[-0.02em] text-[#202124] sm:text-[40px] md:text-[44px]">
              Build buyer trust before the very
              <br className="hidden sm:inline" /> first click
            </h2>

            <p className="mx-auto mt-3.5 max-w-[540px] break-words text-[12px] leading-[1.55] text-[#5f6368] sm:text-[13px]">
              With Google Merchant Center, you can keep your product details
              accurate and up to date. Show your latest inventory, promotions,
              and shipping info to shoppers to find exactly what they need, the
              moment they need it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}