import React, { useState } from "react";
import TourCard from "./TourCard";
import tour1 from "../assets/tour-1.png";
import tour2 from "../assets/tour-2.png";
import tour3 from "../assets/tour-3.png";
import tour4 from "../assets/tour-4.png";
import tour5 from "../assets/tour-5.png";
import tour6 from "../assets/tour-6.png";
import tour7 from "../assets/tour-7.png";
import tour8 from "../assets/tour-8.png";

const categories = [
  { id: "all", label: "All", icon: "🏠" },
  { id: "car", label: "Car Rentals", icon: "🚗" },
  { id: "activities", label: "Activities", icon: "🥾" },
  { id: "rentals", label: "Rentals", icon: "🏠" },
  { id: "restaurants", label: "Restaurants", icon: "🍽️" },
  { id: "hotels", label: "Hotels", icon: "🏨" },
  { id: "tours", label: "Tours", icon: "📷" },
];

const tours = [
  {
    id: 1,
    image: tour1,
    title: "Two Hour Walking Tour Of Manhattan",
    location: "51 Dekor Land, Thailand",
    duration: "4 Days",
    price: 13,
    badge: "Featured",
    badgeType: "featured",
    reviews: 1,
    hasRating: true,
    category: "tours",
  },
  {
    id: 2,
    image: tour2,
    title: "American Parks Trail End Rapid City Express",
    location: "51 Dekor Land, Thailand",
    duration: "4 Days",
    price: 20,
    badge: "Featured",
    badgeType: "featured",
    reviews: 0,
    hasRating: false,
    category: "tours",
  },
  {
    id: 3,
    image: tour3,
    title: "Modern Multi Story Beach Resort Experience",
    location: "51 Dekor Land, Thailand",
    duration: "4 Days",
    price: 160,
    badge: "Featured",
    badgeType: "featured",
    reviews: 1,
    hasRating: true,
    category: "hotels",
  },
  {
    id: 4,
    image: tour4,
    title: "Two Hour Walking Tour Of Manhattan",
    location: "51 Dekor Land, Thailand",
    duration: "4 Days",
    price: 13,
    badge: "Featured",
    badgeType: "featured",
    reviews: 1,
    hasRating: true,
    category: "activities",
  },
  {
    id: 5,
    image: tour5,
    title: "Two Hour Walking Tour Of Manhattan",
    location: "51 Dekor Land, Thailand",
    duration: "4 Days",
    price: 150,
    originalPrice: 200,
    badge: "Sale Offer",
    badgeType: "sale",
    reviews: 1,
    hasRating: true,
    category: "tours",
  },
  {
    id: 6,
    image: tour6,
    title: "Two Hour Walking Tour Of Manhattan",
    location: "51 Dekor Land, Thailand",
    duration: "4 Days",
    price: 13,
    badge: "Featured",
    badgeType: "featured",
    reviews: 1,
    hasRating: true,
    category: "rentals",
  },
  {
    id: 7,
    image: tour7,
    title: "Two Hour Walking Tour Of Manhattan",
    location: "51 Dekor Land, Thailand",
    duration: "4 Days",
    price: 13,
    badge: "Featured",
    badgeType: "featured",
    reviews: 1,
    hasRating: true,
    category: "restaurants",
  },
  {
    id: 8,
    image: tour8,
    title: "Two Hour Walking Tour Of Manhattan",
    location: "51 Dekor Land, Thailand",
    duration: "4 Days",
    price: 13,
    badge: "Featured",
    badgeType: "featured",
    reviews: 1,
    hasRating: true,
    category: "car",
  },
];

function Section2() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTours =
    activeCategory === "all"
      ? tours
      : tours.filter((tour) => tour.category === activeCategory);

  return (
    <section className="relative overflow-hidden bg-[#f8f8fb] py-20">
      <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 opacity-20">
        <svg viewBox="0 0 200 200" fill="none">
          <path d="M20 160 L60 120 L100 140 L140 100 L180 120" stroke="#999" strokeWidth="2" />
          <circle cx="160" cy="60" r="20" stroke="#999" strokeWidth="2" />
        </svg>
      </div>
      <div className="pointer-events-none absolute top-10 right-0 h-48 w-48 opacity-20">
        <svg viewBox="0 0 200 200" fill="none">
          <path d="M20 40 L80 80 L120 60 L180 100" stroke="#999" strokeWidth="2" strokeDasharray="4 4" />
          <polygon points="150,120 170,100 190,120 170,140" stroke="#999" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <button
            type="button"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7B2CBF]/30 px-6 py-2.5 text-sm font-semibold text-[#7B2CBF] transition hover:bg-[#7B2CBF]/5"
          >
            TAKE A TOUR →
          </button>
          <p className="script-font mb-3 text-lg text-[#7B2CBF]">
            Most Popular Tour Packages
          </p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Something Amazing Waiting For you
          </h2>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 pb-2 text-sm font-medium transition ${
                activeCategory === cat.id
                  ? "border-b-2 border-[#7B2CBF] text-[#7B2CBF]"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredTours.map((tour) => (
            <TourCard
              key={tour.id}
              image={tour.image}
              title={tour.title}
              location={tour.location}
              duration={tour.duration}
              price={tour.price}
              originalPrice={tour.originalPrice}
              badge={tour.badge}
              badgeType={tour.badgeType}
              reviews={tour.reviews}
              hasRating={tour.hasRating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section2;
