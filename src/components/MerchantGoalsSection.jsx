"use client";
import React from "react";

const IMAGES = {
  swivelChair:
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700",
  redHeadphones:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  blueHeadphones:
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
  storeItemOne:
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
  storeItemTwo:
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
  storeItemThree:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
};

const GOALS = [
  {
    id: "online-presence",
    bgClass: "bg-[#eaf3eb]",
    title: "Build your online presence",
    description:
      "Increase online engagement and reach by listing your business and products on Google for free.",
    href: "#build-online-presence",
  },
  {
    id: "online-sales",
    bgClass: "bg-[#f8e9ec]",
    title: "Drive online sales",
    description:
      "Boost conversions with high-performing ad placements using campaigns like Performance Max.",
    href: "#drive-online-sales",
  },
  {
    id: "in-store-sales",
    bgClass: "bg-[#f1f2f4]",
    title: "Maximise in-store sales",
    description:
      "Turn 'near me' searches into foot traffic by showcasing your real-time, in-store inventory.",
    href: "#maximise-in-store-sales",
  },
];

export default function MerchantGoalsSection() {
  return (
    <section
      id="goals"
      aria-label="Reach your goals with Merchant Center"
      className="w-full max-w-full overflow-x-hidden bg-white px-4 py-14 font-sans text-[#202124] sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-[1140px]">
        {/* Section Title */}
        <h2 className="m-0 text-center text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#202124] sm:text-[42px] md:text-[46px]">
          Reach your goals with
          <br />
          Merchant Center
        </h2>

        {/* 3-Column Goal Cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
          {GOALS.map((goal) => (
            <div key={goal.id} className="flex min-w-0 flex-col">
              {/* Visual Preview Box */}
              <div
                className={`flex h-[240px] w-full items-center justify-center overflow-hidden rounded-[22px] px-5 pt-5 sm:h-[260px] ${goal.bgClass}`}
              >
                {goal.id === "online-presence" && (
                  <div className="h-full w-full max-w-[235px] rounded-t-[18px] bg-white p-3.5 shadow-[0_8px_24px_rgba(32,33,36,0.08)]">
                    <div className="inline-block rounded bg-[#f1f3f4] px-2 py-0.5 text-[9px] font-medium text-[#5f6368]">
                      Sponsored
                    </div>

                    <div className="mt-2 flex h-20 w-full items-center justify-center overflow-hidden rounded-xl bg-[#fafafa]">
                      <img
                        src={IMAGES.swivelChair}
                        alt="Swivel Chair"
                        className="h-20 w-full object-cover"
                      />
                    </div>

                    <div className="mt-2.5 truncate text-[12px] font-semibold text-[#202124]">
                      Swivel Chair
                    </div>
                    <div className="mt-0.5 text-[10px] text-[#f9ab00]">
                      ★★★★★ <span className="text-[#5f6368]">(128)</span>
                    </div>
                    <div className="mt-1 truncate text-[9px] text-[#5f6368]">
                      Modern Design · $249
                    </div>
                  </div>
                )}

                {goal.id === "online-sales" && (
                  <div className="h-full w-full max-w-[255px] rounded-t-[18px] bg-white p-3.5 shadow-[0_8px_24px_rgba(32,33,36,0.08)]">
                    <div className="flex items-center justify-between border-b border-[#f1f3f4] pb-2">
                      <span className="text-[10px] font-semibold text-[#202124]">
                        The Headphone Spot
                      </span>
                      <span className="rounded-full bg-[#fce8e6] px-2 py-0.5 text-[8px] font-medium text-[#c5221f]">
                        Ad
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-[#f1f3f4] bg-[#fafafa] p-2">
                        <img
                          src={IMAGES.redHeadphones}
                          alt="Crimson headphones"
                          className="h-16 w-full rounded-lg object-cover"
                        />
                        <div className="mt-1.5 truncate text-[9px] font-medium text-[#202124]">
                          Pulse Red
                        </div>
                        <div className="text-[9px] font-semibold text-[#1a73e8]">
                          $129.00
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#f1f3f4] bg-[#fafafa] p-2">
                        <img
                          src={IMAGES.blueHeadphones}
                          alt="Cobalt headphones"
                          className="h-16 w-full rounded-lg object-cover"
                        />
                        <div className="mt-1.5 truncate text-[9px] font-medium text-[#202124]">
                          Cobalt Studio
                        </div>
                        <div className="text-[9px] font-semibold text-[#1a73e8]">
                          $149.00
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {goal.id === "in-store-sales" && (
                  <div className="h-full w-full max-w-[235px] rounded-t-[18px] bg-white p-3.5 shadow-[0_8px_24px_rgba(32,33,36,0.08)]">
                    <div className="flex items-center justify-between rounded-full border border-[#dadce0] bg-[#f8f9fa] px-3 py-1.5">
                      <span className="text-[10px] font-medium text-[#3c4043]">
                        See what&apos;s in store
                      </span>
                      <span className="text-[10px] text-[#1a73e8]">🔍</span>
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      <div className="flex items-center gap-2.5 rounded-lg bg-[#fafafa] p-1.5">
                        <img
                          src={IMAGES.storeItemOne}
                          alt="Smart watch in store"
                          className="h-7 w-7 shrink-0 rounded-md object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[9px] font-medium text-[#202124]">
                            Chrono Watch
                          </div>
                          <div className="text-[8px] text-[#1e8e3e]">
                            In stock · 0.4 mi
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 rounded-lg bg-[#fafafa] p-1.5">
                        <img
                          src={IMAGES.storeItemTwo}
                          alt="Sunglasses in store"
                          className="h-7 w-7 shrink-0 rounded-md object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[9px] font-medium text-[#202124]">
                            Classic Frames
                          </div>
                          <div className="text-[8px] text-[#1e8e3e]">
                            In stock · 0.6 mi
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 rounded-lg bg-[#fafafa] p-1.5">
                        <img
                          src={IMAGES.storeItemThree}
                          alt="Sneakers in store"
                          className="h-7 w-7 shrink-0 rounded-md object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[9px] font-medium text-[#202124]">
                            Runner Sneakers
                          </div>
                          <div className="text-[8px] text-[#1e8e3e]">
                            In stock · 0.9 mi
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Text & Link Below Box */}
              <h3 className="mt-5 break-words text-[18px] font-medium leading-[1.3] tracking-[-0.01em] text-[#202124] sm:text-[19px]">
                {goal.title}
              </h3>

              <p className="mt-2 break-words text-[12px] leading-[1.55] text-[#5f6368] sm:text-[13px]">
                {goal.description}
              </p>

              <div className="mt-3">
                <a
                  href={goal.href}
                  className="text-[12px] font-medium text-[#1a73e8] no-underline hover:underline"
                >
                  Learn more
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}