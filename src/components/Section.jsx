import React, { useState } from "react";
import background from "../assets/Bacround.png";

const slides = [
  {
    offer: "This Offer Valid Till 22 August",
    title: "Maldives island",
    description:
      "Discover pristine beaches and crystal-clear waters. Your perfect tropical escape awaits in paradise.",
    price: 299,
  },
  {
    offer: "Limited Time Summer Deal",
    title: "Dubai skyline",
    description:
      "Experience luxury, adventure, and unforgettable views in one of the world's most vibrant cities.",
    price: 399,
  },
  {
    offer: "Book Before 30 August",
    title: "Bali retreat",
    description:
      "Relax among lush rice terraces, sacred temples, and warm hospitality on the Island of Gods.",
    price: 249,
  },
];

function ArrowIcon({ direction }) {
  return (
    <svg
      className="h-4 w-4 text-[#7B2CBF]"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={direction === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WaveDecoration({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 80C40 60 80 100 120 70C160 40 180 90 200 60"
        stroke="white"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
      <path
        d="M0 95C50 75 90 110 140 80C170 60 185 100 200 85"
        stroke="white"
        strokeOpacity="0.15"
        strokeWidth="2"
      />
      <path
        d="M0 110C45 95 95 120 150 95C175 85 190 115 200 100"
        stroke="white"
        strokeOpacity="0.1"
        strokeWidth="2"
      />
    </svg>
  );
}

function Section() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  const goPrev = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      className="relative flex h-[800px] w-full items-center justify-center overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/30" />

      <button
        type="button"
        onClick={goPrev}
        className="absolute top-1/2 left-4 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-105 sm:left-8"
        aria-label="Previous slide"
      >
        <ArrowIcon direction="left" />
      </button>

      <button
        type="button"
        onClick={goNext}
        className="absolute top-1/2 right-4 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-105 sm:right-8"
        aria-label="Next slide"
      >
        <ArrowIcon direction="right" />
      </button>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
        <p className="mb-5 text-sm italic text-white/90">* {slide.offer}</p>

        <h1 className="mb-8 text-5xl leading-tight font-bold tracking-tight md:text-7xl">
          {slide.title}
          <span className="mx-auto mt-4 block h-1.5 w-48 max-w-[60%] rounded-full bg-white md:w-64" />
        </h1>

        <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
          {slide.description}
        </p>

        <p className="mb-10 text-lg text-white/90">
          Booking Start From{" "}
          <span className="text-4xl font-bold text-white md:text-5xl">
            ${slide.price}
          </span>
          /night
        </p>

        <button
          type="button"
          className="inline-flex items-center gap-3 rounded-full bg-[#7B2CBF] px-8 py-4 text-sm font-bold tracking-[0.15em] text-white uppercase transition hover:bg-[#6928a8]"
        >
          Take a tour
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <WaveDecoration className="pointer-events-none absolute bottom-0 left-0 h-28 w-48 opacity-80" />
      <WaveDecoration className="pointer-events-none absolute right-0 bottom-0 h-28 w-48 scale-x-[-1] opacity-80" />
    </section>
  );
}

export default Section;
