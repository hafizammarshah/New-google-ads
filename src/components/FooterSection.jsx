"use client";
import React, { useState } from "react";

const FOOTER_COLUMNS = [
  {
    title: "Products",
    links: [
      { label: "Google Ads", href: "#google-ads" },
      { label: "YouTube Ads", href: "#youtube-ads" },
      { label: "Merchant Center", href: "#merchant-center" },
      { label: "Business Profile", href: "#business-profile" },
      { label: "Google Analytics", href: "#google-analytics" },
      { label: "Manufacturer Center", href: "#manufacturer-center" },
    ],
  },
  {
    title: "Learning and support",
    links: [
      { label: "Accelerate with Google", href: "#accelerate-with-google" },
      { label: "Think with Google", href: "#think-with-google" },
      { label: "Google Ads Help Center", href: "#google-ads-help-center" },
      {
        label: "Your guide to Merchant Center",
        href: "#guide-to-merchant-center",
      },
      { label: "Your guide to Google Ads", href: "#guide-to-google-ads" },
      {
        label: "Google Advertiser Community",
        href: "#advertiser-community",
      },
    ],
  },
  {
    title: "Partners and developers",
    links: [
      { label: "Google Partners", href: "#google-partners" },
      { label: "Google Developers site", href: "#google-developers" },
      { label: "Google Ads Scripts", href: "#google-ads-scripts" },
      {
        label: "Google Ads Remarketing Tags",
        href: "#google-ads-remarketing-tags",
      },
      { label: "Google Ads API", href: "#google-ads-api" },
    ],
  },
  {
    title: "More solutions",
    links: [
      { label: "Workspace", href: "#workspace" },
      { label: "Chrome", href: "#chrome" },
      { label: "Google Cloud", href: "#google-cloud" },
      { label: "AdSense", href: "#adsense" },
      { label: "AdMob", href: "#admob" },
    ],
  },
];

const BOTTOM_LINKS = [
  { label: "About Google", href: "#about-google" },
  { label: "Google products", href: "#google-products" },
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
];

const LANGUAGES = [
  "English (Global)",
  "English (United States)",
  "English (United Kingdom)",
  "اردو",
  "Español",
  "Français",
  "Deutsch",
  "日本語",
];

function SocialIcon({ type }) {
  if (type === "blog") {
    return (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#202124] text-[10px] font-bold leading-none text-white">
        B
      </span>
    );
  }
  if (type === "x") {
    return (
      <span className="inline-flex h-4 w-4 items-center justify-center text-[13px] font-bold leading-none text-[#202124]">
        𝕏
      </span>
    );
  }
  if (type === "youtube") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 fill-[#202124]"
        aria-hidden="true"
      >
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
      </svg>
    );
  }
  return (
    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#202124] text-[10px] font-bold leading-none text-white">
      f
    </span>
  );
}

export default function FooterSection() {
  const [selectedLang, setSelectedLang] = useState("English (Global)");

  return (
    <footer
      aria-label="Site footer"
      className="w-full max-w-full overflow-x-hidden bg-[#f8f9fa] font-sans text-[#5f6368]"
    >
      {/* Follow Us Bar */}
      <div className="w-full border-b border-[#e8eaed]">
        <div className="mx-auto flex max-w-[1280px] items-center gap-6 px-4 py-4 sm:px-8">
          <span className="text-[12px] font-medium text-[#202124]">
            Follow us
          </span>
          <div className="flex items-center gap-5">
            <a
              href="#follow-blog"
              aria-label="Follow on Blog"
              className="inline-flex items-center no-underline transition-opacity hover:opacity-75"
            >
              <SocialIcon type="blog" />
            </a>
            <a
              href="#follow-x"
              aria-label="Follow on X"
              className="inline-flex items-center no-underline transition-opacity hover:opacity-75"
            >
              <SocialIcon type="x" />
            </a>
            <a
              href="#follow-youtube"
              aria-label="Follow on YouTube"
              className="inline-flex items-center no-underline transition-opacity hover:opacity-75"
            >
              <SocialIcon type="youtube" />
            </a>
            <a
              href="#follow-facebook"
              aria-label="Follow on Facebook"
              className="inline-flex items-center no-underline transition-opacity hover:opacity-75"
            >
              <SocialIcon type="facebook" />
            </a>
          </div>
        </div>
      </div>

      {/* Main 4-Column Links Grid */}
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="min-w-0">
              <h3 className="m-0 border-b border-[#e8eaed] pb-3 text-[13px] font-medium text-[#202124]">
                {col.title}
              </h3>
              <ul className="m-0 mt-4 list-none space-y-3 p-0">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[12px] text-[#5f6368] no-underline transition-colors hover:text-[#202124]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer Note */}
        <p className="mt-12 text-[11px] text-[#5f6368]">
          Actual results will vary by advertiser.
        </p>

        {/* Bottom Legal & Locale Row */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#e8eaed] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#"
              aria-label="Google"
              className="text-[18px] font-medium tracking-[-0.03em] text-[#5f6368] no-underline hover:text-[#202124]"
            >
              Google
            </a>
            {BOTTOM_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] text-[#5f6368] no-underline transition-colors hover:text-[#202124]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5 self-start sm:self-auto">
            <a
              href="#help"
              className="inline-flex items-center gap-1 text-[11px] text-[#5f6368] no-underline hover:text-[#202124]"
            >
              <span>Help</span>
              <span
                aria-hidden="true"
                className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#5f6368] text-[9px] leading-none"
              >
                ?
              </span>
            </a>

            <div className="relative">
              <select
                aria-label="Select language"
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="h-9 min-w-[180px] cursor-pointer appearance-none rounded border border-[#dadce0] bg-white px-3 pr-8 text-[11px] text-[#3c4043] outline-none focus:border-[#1a73e8]"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-[#5f6368]"
              >
                ▾
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}