import React, { useState } from "react";
import logo from "../assets/trafox.logo.png";

const tabs = [
  { id: "car", label: "Car Rentals", icon: "🚗" },
  { id: "activities", label: "Activities", icon: "🥾" },
  { id: "rentals", label: "Rentals", icon: "🏠" },
  { id: "restaurants", label: "Restaurants", icon: "🍽️" },
  { id: "hotels", label: "Hotels", icon: "🏨" },
  { id: "tours", label: "Tours", icon: "📷" },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
];

function Section1() {
  const [activeTab, setActiveTab] = useState("car");

  return (
    <section className="relative z-30 bg-white pb-24">
      <div className="mx-auto -mt-28 max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)] sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-4 border-b border-gray-100 pb-4 sm:gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-3 text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "border-b-2 border-[#7B2CBF] text-[#7B2CBF]"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr_1fr_auto] md:items-end">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Destinations:
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Where are you going..."
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-10 text-sm outline-none focus:border-[#7B2CBF]"
                />
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
                  📍
                </span>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Check In:
              </label>
              <div className="relative">
                <input
                  type="text"
                  defaultValue="12.08"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-10 text-sm outline-none focus:border-[#7B2CBF]"
                />
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
                  📅
                </span>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Check Out:
              </label>
              <div className="relative">
                <input
                  type="text"
                  defaultValue="12.10"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-10 text-sm outline-none focus:border-[#7B2CBF]"
                />
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
                  📅
                </span>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Guest:
              </label>
              <div className="relative">
                <input
                  type="text"
                  defaultValue="+ Add Guests"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-10 text-sm outline-none focus:border-[#7B2CBF]"
                />
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
                  👤
                </span>
              </div>
            </div>
            <button
              type="button"
              className="flex h-[46px] items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 text-sm font-bold text-white transition hover:bg-orange-600 md:mt-0 md:h-auto md:py-3"
            >
              Search 🔍
            </button>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <div className="grid min-h-[520px] grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.2fr_1fr]">
          <div className="flex flex-col gap-6">
            <img
              src={galleryImages[0]}
              alt="Dubai skyline"
              className="h-44 w-full rounded-2xl object-cover shadow-md lg:ml-8"
            />
            <img
              src={galleryImages[2]}
              alt="Coastal view"
              className="h-44 w-full rounded-2xl object-cover shadow-md"
            />
          </div>

          <div className="text-center">
            <img
              src={logo}
              alt="Travox"
              className="mx-auto mb-4 h-12 w-auto opacity-40 grayscale"
            />
            <p className="script-font mb-3 text-lg text-[#7B2CBF]">
              Most Popular Tour
            </p>
            <h2 className="mb-5 text-3xl leading-tight font-bold text-gray-900 md:text-4xl">
              Let&apos;s Discover The World With Our Excellent Eyes
            </h2>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-gray-500">
              Are you tired of the typical tourist destinations and looking to
              step out of your comfort zone? Adventure travel may be the perfect
              solution for you!
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <img
              src={galleryImages[1]}
              alt="Beach relaxation"
              className="h-44 w-full rounded-2xl object-cover shadow-md lg:mr-8"
            />
            <img
              src={galleryImages[3]}
              alt="Rocky coastline"
              className="h-44 w-full rounded-2xl object-cover shadow-md"
            />
          </div>
        </div>

        <button
          type="button"
          className="fixed right-6 bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#7B2CBF] text-white shadow-lg transition hover:bg-[#6928a8]"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </div>
    </section>
  );
}

export default Section1;
