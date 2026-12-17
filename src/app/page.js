"use client";
import React, { useState, useEffect, useRef } from "react";

import EverywhereShopSection from "@/components/EverywhereShopSection";


import BuyerTrustSection from "@/components/BuyerTrustSection";


import HowItWorksSection from "@/components/HowItWorksSection";


import EcommerceConnectSection from "@/components/EcommerceConnectSection";


import MerchantGoalsSection from "@/components/MerchantGoalsSection";


import RealResultsSection from "@/components/RealResultsSection";


import GetStartedSection from "@/components/GetStartedSection";


import FaqSection from "@/components/FaqSection";


import FooterSection from "@/components/FooterSection";


const MEDIA_LINKS = {
  heroVideo:
    "https://www.gstatic.com/marketing-cms/ads/92/dd/b8521e1d4052925a35baaa9a6fb7/bgc-merchantcenter-landing-hero.mp4",
  googleLogo:
    "https://www.gstatic.com/marketing-cms/assets/images/ads/ea/91/8b79515441068a3e0018d56c19cd/logo-googleg-gradient-color-2x-web-64dp.webp=s48-fcrop64=1,00000000ffffffff-rw",
  serumOne:
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600",
  serumTwo:
    "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600",
  headphoneOne:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  headphoneTwo:
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
  boardOne:
    "https://images.unsplash.com/photo-1518607666066-1ab67101f442?w=600",
  boardTwo:
    "https://images.unsplash.com/photo-1520052205864-92d242b3a76b?w=600",
  sunglassesOne:
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
  sunglassesTwo:
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
  plantOne:
    "https://images.unsplash.com/photo-1545241047-6083a3684587?w=600",
  plantTwo:
    "https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600",
};

const TOP_LINKS = [
  { label: "Where to start?", href: "#where-to-start" },
  { label: "Solutions", href: "#solutions" },
  { label: "Learning & Insights", href: "#learning-insights" },
  { label: "Get support", href: "#get-support" },
];

const SUB_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Goals", href: "#goals" },
];

const SHOWCASE_SCENES = [
  {
    id: "face-serum",
    query: "Face serum",
    mode: "shopping",
    items: [
      {
        title: "Serum One",
        price: "$34.00",
        rating: "★★★★★",
        image: MEDIA_LINKS.serumOne,
      },
      {
        title: "Dune Serum",
        price: "$52.00",
        rating: "★★★★☆",
        image: MEDIA_LINKS.serumTwo,
      },
    ],
  },
  {
    id: "headphones-near-me",
    query: "Headphones near me",
    mode: "local",
    items: [
      {
        title: "Mire Headphones",
        price: "$120.00",
        rating: "★★★★★",
        image: MEDIA_LINKS.headphoneOne,
      },
      {
        title: "Merlot Headphones",
        price: "$109.00",
        rating: "★★★★☆",
        image: MEDIA_LINKS.headphoneTwo,
      },
    ],
  },
  {
    id: "snowboards",
    query: "Snowboards",
    mode: "video",
    videoTitle: "Top 5 mountain snowboards",
    channel: "Ski All",
    items: [
      {
        title: "Mape Board",
        price: "$289.00",
        rating: "★★★★★",
        image: MEDIA_LINKS.boardOne,
      },
      {
        title: "Stealth Board",
        price: "$349.00",
        rating: "★★★★☆",
        image: MEDIA_LINKS.boardTwo,
      },
    ],
  },
  {
    id: "sunglasses",
    query: "Sunglasses",
    mode: "sponsored-ad",
    adDomain: "Ad · bornreadyshades.com",
    adTitle: "Born Ready Shades",
    adDesc: "Check out the latest arrivals.",
    items: [
      {
        title: "Sky Shades",
        price: "$98.00",
        rating: "★★★★★",
        image: MEDIA_LINKS.sunglassesOne,
      },
      {
        title: "Debut Shades",
        price: "$115.00",
        rating: "★★★★☆",
        image: MEDIA_LINKS.sunglassesTwo,
      },
    ],
  },
  {
    id: "indoor-plants",
    query: "Indoor plants",
    mode: "shopping",
    items: [
      {
        title: "Sansevieria",
        price: "$28.00",
        rating: "★★★★★",
        image: MEDIA_LINKS.plantOne,
      },
      {
        title: "Baby Monstera",
        price: "$42.00",
        rating: "★★★★☆",
        image: MEDIA_LINKS.plantTwo,
      },
    ],
  },
];

function ProfileAvatarBadge() {
  return (
    <span
      aria-label="Account profile"
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#aecbfa]"
    >
      <svg
        viewBox="0 0 36 36"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="18" cy="18" r="18" fill="#aecbfa" />
        <circle cx="18" cy="13.5" r="5.5" fill="#4285f4" />
        <path
          d="M7.5 31C9.2 25.4 13.3 22.5 18 22.5C22.7 22.5 26.8 25.4 28.5 31"
          fill="#4285f4"
        />
      </svg>
    </span>
  );
}

export default function Page() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [typedQuery, setTypedQuery] = useState(SHOWCASE_SCENES[0].query);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !MEDIA_LINKS.heroVideo) return;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !MEDIA_LINKS.heroVideo) return;
    if (isPlaying) {
      vid.muted = true;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    } else {
      vid.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (MEDIA_LINKS.heroVideo && videoReady) return;
    if (!isPlaying) return;

    const currentScene = SHOWCASE_SCENES[sceneIndex];
    let charPos = 0;
    setTypedQuery("");

    const typingInterval = setInterval(() => {
      charPos += 1;
      setTypedQuery(currentScene.query.slice(0, charPos));
      if (charPos >= currentScene.query.length) {
        clearInterval(typingInterval);
      }
    }, 65);

    const nextSceneTimer = setTimeout(() => {
      setSceneIndex((prev) => (prev + 1) % SHOWCASE_SCENES.length);
    }, 3100);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(nextSceneTimer);
    };
  }, [sceneIndex, isPlaying, videoReady]);

  const scene = SHOWCASE_SCENES[sceneIndex];

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white font-sans text-[#202124]">
      {/* Top Utility Links Bar with Profile Avatar */}
      <div className="w-full border-b border-[#ecedee] bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-1.5 sm:px-8">
          <div className="hidden items-center gap-5 md:flex">
            {TOP_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11px] text-[#5f6368] no-underline hover:text-[#202124]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="ml-auto flex items-center">
            <ProfileAvatarBadge />
          </div>
        </div>
      </div>

      {/* Merchant Center Header */}
      <header className="sticky top-0 z-30 w-full border-b border-[#e8eaed] bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-7">
            <a
              href="#"
              className="inline-flex shrink-0 items-center gap-1.5 text-[#5f6368] no-underline"
            >
              <img
                src={MEDIA_LINKS.googleLogo}
                alt="Google"
                className="block h-[20px] w-[20px] object-contain"
              />
              <span className="text-[17px] font-medium tracking-[-0.02em] text-[#5f6368]">
                Google
              </span>
              <span className="text-[16px] font-normal text-[#5f6368]">
                Merchant Center
              </span>
            </a>

            <nav className="hidden items-center gap-5 sm:flex">
              {SUB_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[12px] text-[#3c4043] no-underline hover:text-[#1a73e8]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#sign-in"
              className="inline-flex items-center justify-center rounded-full border border-[#dadce0] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#1a73e8] no-underline transition hover:border-[#c6dafc] hover:bg-[#f8fbff]"
            >
              Sign in
            </a>
            <a
              href="#create-account"
              className="inline-flex items-center justify-center rounded-full bg-[#1a73e8] px-3.5 py-1.5 text-[11px] font-medium text-white no-underline transition hover:bg-[#1557b0]"
            >
              Start now
            </a>
          </div>
        </div>
      </header>

      {/* Main Hero + EverywhereShopSection */}
      <main className="w-full max-w-full overflow-x-hidden">
        <section
          aria-label="Put your products in front of millions with Google"
          className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20"
        >
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-5">
            <h1 className="m-0 break-words text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-[#202124] sm:text-[50px] lg:text-[54px]">
              Put your products
              <br />
              in front of millions
              <br />
              with Google
            </h1>

            <p className="mt-4 max-w-[430px] break-words text-[13px] leading-[1.55] text-[#5f6368] sm:text-[14px]">
              Get your products on Google and grow your business with Google AI.
              Reach millions of customers with Merchant Center as they search,
              shop, stream, and scroll.
            </p>

            <div className="mt-6">
              <a
                href="#create-account"
                className="inline-flex items-center justify-center rounded-full bg-[#1a73e8] px-4 py-2 text-[12px] font-medium text-white no-underline shadow-[0_4px_12px_rgba(26,115,232,0.25)] transition hover:bg-[#1557b0]"
              >
                Create your account
              </a>
            </div>
          </div>

          {/* Right Column Compact Video / Showcase */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative mx-auto flex h-[290px] w-full max-w-[640px] items-center justify-center overflow-hidden rounded-[22px] bg-[#8cb3f5] sm:h-[350px] lg:h-[380px]">
              {MEDIA_LINKS.heroVideo && (
                <video
                  ref={videoRef}
                  src={MEDIA_LINKS.heroVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onLoadedData={() => setVideoReady(true)}
                  onCanPlay={() => setVideoReady(true)}
                  className={`h-[290px] w-full object-cover sm:h-[350px] lg:h-[380px] ${
                    videoReady ? "block" : "hidden"
                  }`}
                />
              )}

              {!videoReady && (
                <div className="flex w-full max-w-[310px] flex-col rounded-t-[24px] border-x-[5px] border-t-[5px] border-[#d2e3fc] bg-white px-3.5 pt-3 pb-4 shadow-[0_18px_40px_rgba(24,58,125,0.18)]">
                  <div className="flex items-center gap-2 rounded-full border border-[#dadce0] bg-white px-3 py-1.5 shadow-2xs">
                    <img
                      src={MEDIA_LINKS.googleLogo}
                      alt="Google"
                      className="h-3.5 w-3.5 shrink-0 object-contain"
                    />
                    <span className="min-h-[16px] truncate text-[11px] text-[#202124]">
                      {typedQuery}
                      <span className="ml-0.5 inline-block animate-pulse text-[#1a73e8]">
                        |
                      </span>
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2.5 overflow-hidden border-b border-[#f1f3f4] pb-1.5 text-[9px] text-[#5f6368]">
                    <span className="font-semibold text-[#1a73e8]">All</span>
                    <span>Shopping</span>
                    <span>Images</span>
                    <span>Maps</span>
                    <span>Videos</span>
                    <span className="truncate">Sho</span>
                  </div>

                  {scene.mode === "local" && (
                    <div className="mt-2 overflow-hidden rounded-xl border border-[#e8eaed] bg-[#e8f0fe]">
                      <div className="relative h-20 w-full bg-[#e3f2fd] p-2">
                        <div className="flex items-center justify-between text-[9px] font-medium text-[#202124]">
                          <span>In-store near me</span>
                          <span className="text-[#5f6368]">1 mile</span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-around">
                          <span className="rounded-full bg-[#1a73e8] px-2 py-0.5 text-[8px] font-medium text-white">
                            ● Store A
                          </span>
                          <span className="rounded-full bg-[#ea4335] px-2 py-0.5 text-[8px] font-medium text-white">
                            ● Store B
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {scene.mode === "video" && (
                    <div className="mt-2 overflow-hidden rounded-xl border border-[#e8eaed] bg-[#202124] text-white">
                      <div className="relative h-20 w-full bg-gradient-to-r from-[#2c3e50] to-[#4ca1af] p-2">
                        <span className="inline-block rounded bg-[#ff0000] px-1.5 py-0.5 text-[8px] font-bold">
                          ▶
                        </span>
                        <div className="mt-4 flex items-center justify-between">
                          <span className="text-[10px] font-medium">
                            {scene.videoTitle}
                          </span>
                          <span className="rounded bg-white/20 px-1.5 py-0.5 text-[8px]">
                            {scene.channel}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-1.5 text-[8px] font-medium text-[#5f6368]">
                    Sponsored
                  </div>

                  <div className="mt-1 grid grid-cols-2 gap-2">
                    {scene.items.map((prod) => (
                      <div
                        key={prod.title}
                        className="rounded-xl border border-[#f1f3f4] bg-[#fafafa] p-1.5"
                      >
                        <div className="overflow-hidden rounded-lg bg-white">
                          <img
                            src={prod.image}
                            alt={prod.title}
                            className="h-16 w-full object-cover"
                          />
                        </div>
                        <div className="mt-1 truncate text-[9px] font-medium text-[#202124]">
                          {prod.title}
                        </div>
                        <div className="text-[8px] font-semibold text-[#202124]">
                          {prod.price}
                        </div>
                        <div className="text-[8px] text-[#f9ab00]">
                          {prod.rating}
                        </div>
                      </div>
                    ))}
                  </div>

                  {scene.mode === "sponsored-ad" && (
                    <div className="mt-2 rounded-xl border border-[#e8eaed] bg-[#f8f9fa] p-2">
                      <div className="text-[8px] text-[#5f6368]">
                        {scene.adDomain}
                      </div>
                      <div className="mt-0.5 text-[10px] font-semibold text-[#1a0dab]">
                        {scene.adTitle}
                      </div>
                      <div className="text-[8px] text-[#4d5156]">
                        {scene.adDesc}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Right Pause / Play Button */}
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="absolute bottom-3 right-3 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#dadce0] bg-white/95 text-[10px] font-bold text-[#202124] shadow-sm transition hover:bg-white"
              >
                {isPlaying ? "❚❚" : "▶"}
              </button>
            </div>
          </div>
        </section>

        <EverywhereShopSection />

<BuyerTrustSection/>

<HowItWorksSection/>

<EcommerceConnectSection/>

<MerchantGoalsSection/>

<RealResultsSection/>

<GetStartedSection/>

<FaqSection/>

<FooterSection/>
      </main>
    </div>
  );
}