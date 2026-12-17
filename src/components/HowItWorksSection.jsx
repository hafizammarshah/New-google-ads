"use client";
import React from "react";

const STEPS = [
  {
    id: "create-account",
    title: "Create your Merchant Center account",
    description:
      "Create your free account and provide basic information like your business address, phone number, and website.",
    icon: "account",
  },
  {
    id: "add-products",
    title: "Add your products to Google",
    description:
      "Simply add product details like title, price, and more. Use a Google Sheets template, upload a file, or automatically import products from your online store.",
    icon: "products",
  },
  {
    id: "tailored-insights",
    title: "Grow your business with tailored insights",
    description:
      "Get tailored, actionable insights on price and promotions with clear recommendations to optimise and grow your business.",
    icon: "insights",
  },
  {
    id: "google-ads",
    title: "Scale your success with Google Ads",
    description:
      "When ready, promote your products with Google Ads and set your goals whether it's driving in store or online sales, new customer acquisition or retention.",
    icon: "ads",
  },
];

function StepIcon({ type }) {
  switch (type) {
    case "account":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-[#1967d2]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="9.5" r="2.5" />
          <path d="M7.5 17.5c1-2 2.7-3 4.5-3s3.5 1 4.5 3" />
        </svg>
      );
    case "products":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-[#1967d2]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 12.2l2.3 2.3 4.7-4.8" />
        </svg>
      );
    case "insights":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-[#1967d2]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 17l5.5-5.5 3.5 3.5L19.5 8.5" />
          <path d="M16.5 8.5h3v3" />
          <path d="M6.5 6.5v3M5 8h3" />
        </svg>
      );
    case "ads":
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-[#1967d2]"
          fill="currentColor"
        >
          <rect x="6" y="12" width="2.6" height="6" rx="1" />
          <rect x="10.7" y="7" width="2.6" height="11" rx="1" />
          <rect x="15.4" y="10" width="2.6" height="8" rx="1" />
        </svg>
      );
  }
}

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-label="Learn how Merchant Center works"
      className="w-full max-w-full overflow-x-hidden bg-white px-4 py-14 font-sans text-[#202124] sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Header & CTA */}
        <div className="text-center">
          <h2 className="m-0 break-words text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#202124] sm:text-[42px] md:text-[46px]">
            Learn how Merchant
            <br />
            Center works
          </h2>

          <div className="mt-5">
            <a
              href="#how-it-works-steps"
              className="inline-flex items-center justify-center rounded-full bg-[#1a73e8] px-4 py-2 text-[12px] font-medium text-white no-underline transition hover:bg-[#1557b0]"
            >
              View how it works
            </a>
          </div>
        </div>

        {/* 4-Column Cards Grid */}
        <div
          id="how-it-works-steps"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {STEPS.map((step) => (
            <div
              key={step.id}
              className="flex min-w-0 flex-col rounded-[24px] bg-[#f8f9fa] p-6 transition hover:bg-[#f1f3f4]/70 sm:p-7"
            >
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d2e3fc]">
                <StepIcon type={step.icon} />
              </div>

              <h3 className="mt-6 break-words text-[18px] font-medium leading-[1.3] tracking-[-0.01em] text-[#202124] sm:text-[19px]">
                {step.title}
              </h3>

              <p className="mt-3 break-words text-[12px] leading-[1.55] text-[#5f6368] sm:text-[13px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}