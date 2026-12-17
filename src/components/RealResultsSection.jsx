"use client";
import React, { useState } from "react";

const STORIES = [
  {
    id: "beekman",
    image:
      "https://www.gstatic.com/marketing-cms/assets/images/ads/18/2b/9985c4184bf78b24e34f0c4daafc/media-2.webp=n-w1590-h938-fcrop64=1,00000000ffffffff-rw",
    alt: "Beekman 1802 goat milk soap bars",
    metric: "+287% Increase in ROI since 2019",
    quote:
      '"With a few clicks of a button, we are able to sync our entire catalogue from Shopify into Merchant Center...and feed that data into our smart shopping campaigns and get them live within a couple days."',
    author: "Adam Bahara, Co-owner, Beekman 1802",
    href: "#story-beekman",
  },
  {
    id: "rothy",
    image:
      "https://www.gstatic.com/marketing-cms/assets/images/ads/97/b4/7e74b5a7424488658196e91436e3/media-1.webp=n-w1590-h938-fcrop64=1,00000000ffffffff-rw",
    alt: "Red flats stepping over reflective water",
    metric: "+38% Increase in revenue",
    quote:
      '"Performance Max has allowed us to reach more customers in a way that we were never able to do before."',
    author: "Kate Barrows, VP of Growth, Rothy's",
    href: "#story-rothy",
  },
  {
    id: "bestbuy",
    image:
      "https://www.gstatic.com/marketing-cms/assets/images/ads/99/51/7e55ed09459fbf15838ddc2cbb79/media-3.webp=n-w1590-h938-fcrop64=1,00000000ffffffff-rw",
    alt: "Kitchen countertop appliance and fresh prep",
    metric: "+30% Increase in online ROAS",
    quote:
      '"Performance Max is a powerful tool that positively impacts the customer journey online or in-store."',
    author: "Seth Hagerty, Marketing Director, Best Buy",
    href: "#story-bestbuy",
  },
];

export default function RealResultsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + STORIES.length) % STORIES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STORIES.length);
  };

  const orderedStories = [
    STORIES[activeIndex],
    STORIES[(activeIndex + 1) % STORIES.length],
    STORIES[(activeIndex + 2) % STORIES.length],
  ];

  const currentStory = orderedStories[0];

  return (
    <section
      aria-label="Real results from real businesses"
      className="w-full max-w-full overflow-x-hidden bg-[#202124] px-4 py-14 font-sans text-white sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Heading */}
        <h2 className="m-0 text-center text-[32px] font-medium leading-[1.18] tracking-[-0.02em] text-white sm:text-[42px] md:text-[46px]">
          Real results from real businesses
        </h2>

        {/* Stable 3-Card Strip */}
        <div className="mt-10 flex w-full items-stretch gap-4 sm:gap-5">
          <div className="h-[240px] w-[70%] shrink-0 overflow-hidden rounded-[22px] bg-[#2c2d30] sm:h-[340px] sm:w-[60%] md:h-[390px] md:w-[58%]">
            <img
              src={orderedStories[0].image}
              alt={orderedStories[0].alt}
              className="block h-full w-full object-cover"
            />
          </div>

          <div className="h-[240px] w-[30%] shrink-0 overflow-hidden rounded-[22px] bg-[#2c2d30] sm:h-[340px] sm:w-[25%] md:h-[390px] md:w-[25%]">
            <img
              src={orderedStories[1].image}
              alt={orderedStories[1].alt}
              className="block h-full w-full object-cover"
            />
          </div>

          <div className="hidden h-[390px] w-[17%] shrink-0 overflow-hidden rounded-[22px] bg-[#2c2d30] md:block">
            <img
              src={orderedStories[2].image}
              alt={orderedStories[2].alt}
              className="block h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Right-Aligned Arrows Row Below Images (Matching Video) */}
        <div className="mt-4 flex w-full items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous result story"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#3c4043] text-[16px] text-white transition-colors hover:bg-[#5f6368]"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next result story"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#3c4043] text-[16px] text-white transition-colors hover:bg-[#5f6368]"
          >
            ›
          </button>
        </div>

        {/* Metric Badge, Quote, Author & CTA */}
        <div className="mt-3 max-w-[660px]">
          <div className="inline-flex items-center rounded-md bg-[#3c4043] px-2.5 py-1 text-[11px] font-medium text-[#e8eaed]">
            {currentStory.metric}
          </div>

          <blockquote className="m-0 mt-4 break-words text-[20px] font-normal leading-[1.35] tracking-[-0.015em] text-white sm:text-[26px] md:text-[28px]">
            {currentStory.quote}
          </blockquote>

          <p className="mt-3 text-[12px] text-[#9aa0a6]">
            {currentStory.author}
          </p>

          <div className="mt-5">
            <a
              href={currentStory.href}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1a73e8] px-4 py-2 text-[12px] font-medium text-white no-underline transition-colors hover:bg-[#1557b0]"
            >
              <span>Watch their story</span>
              <span aria-hidden="true">›</span>
            </a>
          </div>
        </div>

        {/* Disclaimer Footnote */}
        <p className="mt-10 text-[10px] leading-[1.4] text-[#9aa0a6]">
          Performance statistics are specific to this advertiser and individual
          results may vary.
        </p>
      </div>
    </section>
  );
}