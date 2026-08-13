import React from "react";

const destinations = [
  {
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=280&fit=crop",
    tours: "1 Tour",
    country: "France",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&h=280&fit=crop",
    tours: "1 Tour",
    country: "Italy",
  },
  {
    image:
      "https://images.unsplash.com/photo-1496442226666-8d0d0e62e049?w=400&h=280&fit=crop",
    tours: "2 Tours",
    country: "United States",
  },
  {
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=280&fit=crop",
    tours: "2 Tours",
    country: "Japan",
  },
];

function Section4() {
  return (
    <section className="relative overflow-hidden bg-[#f8f8fb] py-24">
      <div className="pointer-events-none absolute top-0 left-0 h-96 w-48 opacity-[0.06]">
        <svg viewBox="0 0 100 200" className="h-full w-full">
          <path
            d="M50 10 L55 40 L50 50 L45 40 Z M50 50 L30 180 L50 160 L70 180 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
        <p className="script-font mb-3 text-lg text-[#7B2CBF]">
          Next Adventure Destination
        </p>
        <h2 className="mx-auto mb-4 max-w-3xl text-3xl font-bold text-gray-900 md:text-4xl">
          Popular Travel Destinations Available Worldwide
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-sm leading-relaxed text-gray-500">
          Are You Tired Of The Typical Tourist Destinations And Looking To Step
          Out Of Your Comfort Zone travel
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest) => (
            <article
              key={dest.country}
              className="overflow-hidden rounded-2xl bg-white p-3 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative mb-4">
                <img
                  src={dest.image}
                  alt={dest.country}
                  className="h-48 w-full rounded-xl object-cover"
                />
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#7B2CBF] px-4 py-1 text-xs font-semibold text-white">
                  {dest.tours}
                </span>
              </div>
              <h3 className="pt-2 text-lg font-bold text-gray-900">
                {dest.country}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section4;
