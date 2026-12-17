"use client";
import React from "react";

const ARTICLES = [
  {
    id: "get-started",
    title: "How to get started with Merchant Center",
    href: "#get-started-merchant-center",
  },
  {
    id: "where-products-show",
    title: "Learn where your products show on Google",
    href: "#where-products-show-on-google",
  },
  {
    id: "performance-insights",
    title: "Learn about performance and insights",
    href: "#performance-and-insights",
  },
];

export default function GetStartedSection() {
  return (
    <section
      aria-label="It only takes a few steps to reach millions of customers on Google"
      className="w-full max-w-full overflow-x-hidden bg-white px-4 py-12 font-sans text-[#202124] sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Soft Rounded CTA Banner */}
        <div className="flex items-center justify-center rounded-[44px] bg-[#f1f3f4] px-6 py-11 text-center sm:rounded-[96px] sm:px-12 sm:py-14">
          <div className="max-w-[680px]">
            <h2 className="m-0 break-words text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[#202124] sm:text-[36px] md:text-[40px]">
              It only takes a few steps to reach
              <br className="hidden sm:inline" /> millions of customers on Google
            </h2>

            <div className="mt-5">
              <a
                href="#create-account"
                className="inline-flex items-center justify-center rounded-full bg-[#1a73e8] px-4 py-2 text-[12px] font-medium text-white no-underline transition-colors hover:bg-[#1557b0]"
              >
                Create your account
              </a>
            </div>
          </div>
        </div>

        {/* 3-Column Resource Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {ARTICLES.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="group flex min-h-[126px] min-w-0 flex-col justify-between rounded-2xl border border-[#e8eaed] bg-white p-5 text-left no-underline transition-colors hover:border-[#dadce0] hover:bg-[#fafafa] sm:p-6"
            >
              <h3 className="m-0 break-words text-[16px] font-medium leading-[1.35] tracking-[-0.01em] text-[#202124] sm:text-[17px]">
                {item.title}
              </h3>

              <span className="mt-5 inline-flex items-center gap-1 text-[11px] font-medium text-[#1a73e8] group-hover:underline">
                <span>Read this article</span>
                <span aria-hidden="true" className="text-[12px]">
                  ↗
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}