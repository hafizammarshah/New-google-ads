"use client";
import React, { useState, useEffect } from "react";

const IMAGES = {
  googleLogo:
    "https://www.gstatic.com/marketing-cms/assets/images/ads/ea/91/8b79515441068a3e0018d56c19cd/logo-googleg-gradient-color-2x-web-64dp.webp=s48-fcrop64=1,00000000ffffffff-rw",
  sunglassesHero:
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
  sunglassesOne:
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
  sunglassesTwo:
    "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600",
  snowboardHero:
    "https://images.unsplash.com/photo-1518607666066-1ab67101f442?w=900",
  snowboardThumb:
    "https://images.unsplash.com/photo-1520052205864-92d242b3a76b?w=600",
  boardOne:
    "https://images.unsplash.com/photo-1544197150-b99a54bb7bbc?w=600",
  boardTwo:
    "https://images.unsplash.com/photo-1518607666066-1ab67101f442?w=600",
  headphonesHero:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
  headphoneOne:
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
  headphoneTwo:
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600",
  eyecreamHero:
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=900",
  serumOne:
    "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600",
  serumTwo:
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600",
};

const TABS = [
  {
    id: "search",
    label: "Search",
    icon: "🔍",
    query: "Sunglasses",
    activeSubTab: "All",
    heroImage: IMAGES.sunglassesHero,
    heroAlt: "Person wearing sunglasses",
    rightTitle: "Reach customers from discovery to decision with Google Search",
    rightDesc:
      "Connect with customers whether they're starting their journey with broad and exploratory questions or looking for your exact product. Turn that search journey into measurable results for your store.",
    badge: "Ad · bornreadyshades.com",
    adHeadline: "Born Ready Shades",
    adBody: "Check out the latest arrivals.",
    products: [
      {
        title: "Sky Shades",
        price: "$98.00",
        rating: "★★★★★",
        badge: "New",
        image: IMAGES.sunglassesOne,
      },
      {
        title: "Debut Shades",
        price: "$115.00",
        rating: "★★★★☆",
        badge: "Sale",
        image: IMAGES.sunglassesTwo,
      },
    ],
  },
  {
    id: "youtube",
    label: "YouTube",
    icon: "▶",
    query: "Snowboard",
    activeSubTab: "Videos",
    heroImage: IMAGES.snowboardHero,
    heroAlt: "Snowboarder in snow",
    rightTitle: "Get discovered on YouTube",
    rightDesc:
      "Put your brand where millions of people research products. Reach viewers through the creators they trust and turn their interest into action.",
    videoTitle: "Top 5 mountain snowboards",
    videoChannel: "Ski All",
    videoThumb: IMAGES.snowboardThumb,
    products: [
      {
        title: "Apex Board",
        price: "$320.00",
        rating: "★★★★★",
        badge: "Top pick",
        image: IMAGES.boardOne,
      },
      {
        title: "Alpine Board",
        price: "$285.00",
        rating: "★★★★☆",
        badge: "Sale",
        image: IMAGES.boardTwo,
      },
    ],
  },
  {
    id: "maps",
    label: "Maps",
    icon: "📍",
    query: "Headphones near me",
    activeSubTab: "Maps",
    heroImage: IMAGES.headphonesHero,
    heroAlt: "Person wearing headphones",
    rightTitle: "Drive more foot traffic from Google Maps",
    rightDesc:
      "Show up when shoppers search for products nearby. Guide people from their screens straight to your physical store to grow your local sales.",
    localNote: "In-store near me · 1.2 mi",
    products: [
      {
        title: "Studio Pro",
        price: "$149.00",
        rating: "★★★★★",
        badge: "In stock",
        image: IMAGES.headphoneOne,
      },
      {
        title: "SoundWave X",
        price: "$119.00",
        rating: "★★★★☆",
        badge: "Nearby",
        image: IMAGES.headphoneTwo,
      },
    ],
  },
  {
    id: "images",
    label: "Images",
    icon: "🖼️",
    query: "Eye cream",
    activeSubTab: "Images",
    heroImage: IMAGES.eyecreamHero,
    heroAlt: "Skincare routine with eye cream",
    rightTitle: 'Go from "eye to buy" on Google Images',
    rightDesc:
      "Be there from the first spark of inspiration to visual searches. Use it to stand out and turn visual discovery into results for your store.",
    products: [
      {
        title: "Lift Cream Duo",
        price: "$46.00",
        rating: "★★★★★",
        badge: "SALE",
        image: IMAGES.serumOne,
      },
      {
        title: "Glow Eye Cream",
        price: "$38.00",
        rating: "★★★★☆",
        badge: "SALE",
        image: IMAGES.serumTwo,
      },
    ],
  },
];

export default function EverywhereShopSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [typedQuery, setTypedQuery] = useState(TABS[0].query);

  const currentTab = TABS[activeIndex];

  useEffect(() => {
    let idx = 0;
    setTypedQuery("");

    const typeTimer = setInterval(() => {
      idx += 1;
      setTypedQuery(currentTab.query.slice(0, idx));
      if (idx >= currentTab.query.length) {
        clearInterval(typeTimer);
      }
    }, 55);

    const cycleTimer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % TABS.length);
    }, 3600);

    return () => {
      clearInterval(typeTimer);
      clearTimeout(cycleTimer);
    };
  }, [activeIndex, currentTab.query]);

  return (
    <section
      aria-label="Be everywhere your customers shop on Google"
      className="w-full max-w-full overflow-x-hidden bg-white px-4 py-14 font-sans text-[#202124] sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-[1100px]">
        <h2 className="m-0 text-center text-[32px] font-medium leading-[1.18] tracking-[-0.02em] text-[#202124] sm:text-[42px] md:text-[46px]">
          Be everywhere your customers shop
          <br className="hidden sm:inline" /> on Google
        </h2>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {TABS.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium transition ${
                  isActive
                    ? "border-[#202124] bg-[#f1f3f4] text-[#202124] shadow-2xs"
                    : "border-[#e8eaed] bg-white text-[#5f6368] hover:border-[#dadce0] hover:bg-[#f8f9fa]"
                }`}
              >
                <span aria-hidden="true" className="text-[12px]">
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="relative flex min-w-0 items-center justify-center lg:col-span-7">
            <div className="relative flex w-full max-w-[540px] items-center justify-start">
              <div className="w-[62%] overflow-hidden rounded-[26px] bg-[#e8f0fe] shadow-sm sm:w-[58%]">
                <img
                  src={currentTab.heroImage}
                  alt={currentTab.heroAlt}
                  className="block h-[330px] w-full object-cover object-top sm:h-[380px]"
                />
              </div>

              <div className="relative z-10 -ml-10 w-[52%] rounded-[22px] border border-[#e8eaed] bg-white p-3 shadow-[0_14px_34px_rgba(32,33,36,0.14)] sm:-ml-12 sm:w-[48%] sm:p-3.5">
                <div className="flex items-center gap-1.5 rounded-full border border-[#dadce0] bg-white px-2.5 py-1.5">
                  <img
                    src={IMAGES.googleLogo}
                    alt="Google"
                    className="h-3.5 w-3.5 shrink-0 object-contain"
                  />
                  <span className="min-h-[16px] truncate text-[10px] font-medium text-[#202124] sm:text-[11px]">
                    {typedQuery}
                    <span className="ml-0.5 inline-block animate-pulse text-[#1a73e8]">
                      |
                    </span>
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2 overflow-hidden border-b border-[#f1f3f4] pb-1.5 text-[8px] text-[#5f6368] sm:text-[9px]">
                  {["All", "Shopping", "Images", "Maps", "Videos"].map(
                    (sub) => {
                      const isSubActive = sub === currentTab.activeSubTab;
                      return (
                        <span
                          key={sub}
                          className={
                            isSubActive
                              ? "border-b-2 border-[#1a73e8] pb-0.5 font-semibold text-[#1a73e8]"
                              : ""
                          }
                        >
                          {sub}
                        </span>
                      );
                    }
                  )}
                </div>

                {currentTab.id === "youtube" && currentTab.videoThumb && (
                  <div className="mt-2 overflow-hidden rounded-xl border border-[#e8eaed] bg-[#202124] text-white">
                    <div className="relative h-16 w-full">
                      <img
                        src={currentTab.videoThumb}
                        alt={currentTab.videoTitle}
                        className="h-full w-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 flex flex-col justify-between bg-black/35 p-2">
                        <span className="w-fit rounded bg-[#ff0000] px-1.5 py-0.5 text-[7px] font-bold">
                          ▶ YouTube
                        </span>
                        <div className="flex items-center justify-between text-[8px]">
                          <span className="truncate font-medium">
                            {currentTab.videoTitle}
                          </span>
                          <span className="ml-1 shrink-0 rounded bg-black/60 px-1 py-0.5 text-[7px]">
                            {currentTab.videoChannel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentTab.id === "maps" && (
                  <div className="mt-2 rounded-xl border border-[#d2e3fc] bg-[#e8f0fe] p-2">
                    <div className="flex items-center justify-between text-[8px] font-medium text-[#1967d2]">
                      <span>{currentTab.localNote}</span>
                      <span>● Open</span>
                    </div>
                  </div>
                )}

                <div className="mt-2 text-[8px] font-medium text-[#5f6368]">
                  Sponsored
                </div>

                <div className="mt-1 grid grid-cols-2 gap-2">
                  {currentTab.products.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#f1f3f4] bg-[#fafafa] p-1.5"
                    >
                      <div className="relative overflow-hidden rounded-lg bg-white">
                        <span className="absolute left-1 top-1 z-[1] rounded bg-[#202124]/80 px-1 py-0.5 text-[7px] font-semibold uppercase text-white">
                          {item.badge}
                        </span>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-14 w-full object-cover sm:h-16"
                        />
                      </div>
                      <div className="mt-1 truncate text-[9px] font-medium text-[#202124]">
                        {item.title}
                      </div>
                      <div className="text-[8px] font-semibold text-[#202124]">
                        {item.price}
                      </div>
                      <div className="text-[7px] text-[#f9ab00]">
                        {item.rating}
                      </div>
                      <div className="mt-1">
                        <span className="inline-block rounded-full bg-[#1a73e8] px-2 py-0.5 text-[7px] font-medium text-white">
                          Shop now
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {currentTab.id === "search" && currentTab.adHeadline && (
                  <div className="mt-2 rounded-xl border border-[#f1f3f4] bg-[#f8f9fa] p-2">
                    <div className="truncate text-[7px] text-[#5f6368]">
                      {currentTab.badge}
                    </div>
                    <div className="mt-0.5 truncate text-[9px] font-semibold text-[#1a0dab]">
                      {currentTab.adHeadline}
                    </div>
                    <div className="truncate text-[8px] text-[#4d5156]">
                      {currentTab.adBody}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <h3 className="m-0 break-words text-[26px] font-medium leading-[1.22] tracking-[-0.015em] text-[#202124] sm:text-[32px]">
              {currentTab.rightTitle}
            </h3>
            <p className="mt-3.5 max-w-[440px] break-words text-[13px] leading-[1.6] text-[#5f6368] sm:text-[14px]">
              {currentTab.rightDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}