"use client";
import React, { useState } from "react";

const FAQ_ITEMS = [
  {
    id: "what-is-merchant-center",
    question: "What is Google Merchant Center?",
    paragraphs: [
      "Merchant Center is a free tool that helps millions of shoppers on Google discover, explore, and buy your products. With a Merchant Center account, you can upload and manage your product data so that your products appear across Google Search, Maps, YouTube, and more.",
    ],
    customRender: "default",
  },
  {
    id: "cost-is-it-free",
    question: "How much does Merchant Center cost? Is it really free?",
    paragraphs: [
      "Creating a Merchant Center account and showing your products on Google is free of cost. You can add and manage your product listings directly from Merchant Center.",
      "When you're ready, you can supplement your organic listings with paid advertising. Paid product ads show up more prominently and can reach even more potential customers. With our Performance Max campaigns, you choose the goals you want to achieve, and you'll never pay more than your monthly budget cap.",
    ],
    customRender: "default",
  },
  {
    id: "what-do-i-need",
    question: "What do I need to create a Merchant Center account?",
    paragraphs: [],
    customRender: "account-need",
  },
  {
    id: "where-products-show",
    question: "Where will my products show up on Google?",
    paragraphs: [],
    customRender: "where-show",
  },
];

function renderAnswer(item) {
  if (item.customRender === "account-need") {
    return (
      <div className="space-y-3 pt-1 text-[12px] leading-[1.6] text-[#5f6368] sm:text-[13px]">
        <p className="m-0">
          You need to be a retailer selling products on a website, in a physical
          store, or both. To sign up, you&apos;ll need a Google account. If you
          don&apos;t have one yet, you can create one for free on the{" "}
          <a
            href="#create-account"
            className="text-[#1a73e8] underline hover:text-[#1557b0]"
          >
            Create an account page
          </a>
          . Then visit{" "}
          <a
            href="#merchant-center"
            className="text-[#1a73e8] underline hover:text-[#1557b0]"
          >
            Merchant Center
          </a>{" "}
          to tell us about your business, choose where your customers will
          check out (on your website or at your local stores), and add your
          products.
        </p>
        <p className="m-0">
          Learn more about getting started to manage how to manage products
          across Google&apos;s surfaces by viewing the{" "}
          <a
            href="#onboarding-guide"
            className="text-[#1a73e8] underline hover:text-[#1557b0]"
          >
            Google Merchant Center Onboarding Guide
          </a>
          .
        </p>
      </div>
    );
  }

  if (item.customRender === "where-show") {
    return (
      <div className="pt-1 text-[12px] leading-[1.6] text-[#5f6368] sm:text-[13px]">
        <p className="m-0">
          Once your products are added and confirmed as eligible, they can show
          up across different Google surfaces, such as Google Search, Google
          Maps, YouTube, Google Shopping tab and Google Images. Learn where your
          products will show up on the{" "}
          <a
            href="#free-listings-help"
            className="text-[#1a73e8] underline hover:text-[#1557b0]"
          >
            Where Google shows your free listings help page
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 pt-1 text-[12px] leading-[1.6] text-[#5f6368] sm:text-[13px]">
      {item.paragraphs.map((text, index) => (
        <p key={index} className="m-0">
          {text}
        </p>
      ))}
    </div>
  );
}

export default function FaqSection() {
  const [openIds, setOpenIds] = useState([
    "what-is-merchant-center",
    "cost-is-it-free",
    "what-do-i-need",
    "where-products-show",
  ]);

  const allExpanded = openIds.length === FAQ_ITEMS.length;

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(FAQ_ITEMS.map((item) => item.id));
    }
  };

  return (
    <section
      aria-label="Frequently asked questions"
      className="w-full max-w-full overflow-x-hidden bg-white px-4 py-14 font-sans text-[#202124] sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-[920px]">
        <h2 className="m-0 text-center text-[32px] font-medium leading-[1.18] tracking-[-0.02em] text-[#202124] sm:text-[42px] md:text-[44px]">
          Frequently asked questions
        </h2>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#e8f0fe] px-3.5 py-1.5 text-[11px] font-medium text-[#1a73e8] transition-colors hover:bg-[#d2e3fc]"
          >
            <span>{allExpanded ? "Collapse all" : "Expand all"}</span>
            <span aria-hidden="true" className="text-[13px] leading-none">
              {allExpanded ? "−" : "+"}
            </span>
          </button>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-[20px] bg-[#f8f9fa] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="break-words text-[14px] font-medium text-[#202124] sm:text-[15px]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-[18px] font-normal leading-none text-[#5f6368]"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                    {renderAnswer(item)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}